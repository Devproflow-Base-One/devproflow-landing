/**
 * lumina-cmp.js — lightweight white-label TCF v2.2 CMP for Lumina products.
 *
 * Installs:
 *   window.__luminaCmp = { state(), show(), onChange(fn) }
 *   window.__tcfapi    — TCF v2.2 API stub (ping / addEventListener /
 *                        getTCData / removeEventListener)
 *
 * Consent is stored first-party (cookie + localStorage mirror, key
 * `lumina_cmp_v1`, 6-month TTL). The banner is geo-gated to consent-required
 * regions — parity with adstack src/constants.js CONSENT_REQUIRED_REGIONS.
 *
 * Zero dependencies, no framework. Serve as a long-cached static asset.
 */

const LUMINA_CMP_STORAGE_KEY = 'lumina_cmp_v1';
const LUMINA_CMP_TTL_MS = 15_552_000_000; // ~180 days (6 months)
const LUMINA_CMP_COOKIE_AGE_S = 15_552_000;
const LUMINA_CMP_VERSION = 1;
const LUMINA_CMP_ID = 0; // unregistered white-label CMP
const LUMINA_CMP_TCF_POLICY_VERSION = 5; // TCF v2.2 policies v5
const LUMINA_CMP_PUBLISHER_CC = 'ID';

/** Parity with CORE/lumina-overmind-adstack/src/constants.js. */
export const LUMINA_CMP_CONSENT_REGIONS = new Set([
  'EU',
  'EEA',
  'GB',
  'CA',
  'US-CA',
  'US-VA',
  'US-CO',
  'US-CT',
  'US-UT',
  'ID',
]);

// ISO codes that map to the EEA consent token (EU27 + EEA-EFTA).
const LUMINA_CMP_EEA = new Set([
  'AT', 'BE', 'BG', 'CY', 'CZ', 'DE', 'DK', 'EE', 'ES', 'FI', 'FR', 'GR', 'HR',
  'HU', 'IE', 'IS', 'IT', 'LI', 'LT', 'LU', 'LV', 'MT', 'NL', 'NO', 'PL', 'PT',
  'RO', 'SE', 'SI', 'SK',
]);

const LUMINA_CMP_ALL_PURPOSES = { 1: true, 2: true, 3: true, 4: true };
const LUMINA_CMP_NO_PURPOSES = { 1: false, 2: false, 3: false, 4: false };

// ─── TC string encoder (TCF v2 core segment) ───────────────────────────────

const LUMINA_CMP_B64 =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';

class LuminaCmpBitWriter {
  constructor() {
    this.bits = 0; // current accumulator
    this.len = 0; // bits in accumulator
    this.out = '';
  }
  write(value, width) {
    for (let i = width - 1; i >= 0; i--) {
      this.bits = (this.bits << 1) | ((value >> i) & 1);
      this.len++;
      if (this.len === 6) {
        this.out += LUMINA_CMP_B64[this.bits];
        this.bits = 0;
        this.len = 0;
      }
    }
  }
  writeLang(code) {
    // Two 6-bit chars, A=0 … Z=25.
    const s = String(code || 'EN').toUpperCase().padEnd(2, 'A').slice(0, 2);
    this.write(s.charCodeAt(0) - 65, 6);
    this.write(s.charCodeAt(1) - 65, 6);
  }
  finish() {
    if (this.len) {
      this.bits <<= 6 - this.len;
      this.out += LUMINA_CMP_B64[this.bits];
      this.bits = 0;
      this.len = 0;
    }
    return this.out;
  }
}

/**
 * Encode a minimal TCF v2 core segment carrying purposes 1–24 consents.
 * No GVL vendors are declared (vendor range is empty) — the segment still
 * decodes as a structurally valid v2.2 core string.
 */
export function luminaCmpEncodeTcString({
  purposes = LUMINA_CMP_ALL_PURPOSES,
  lang = 'EN',
  publisherCC = LUMINA_CMP_PUBLISHER_CC,
  created,
  lastUpdated,
} = {}) {
  const w = new LuminaCmpBitWriter();
  const now = created || Date.now();
  const createdDs = Math.floor(now / 100);
  const updatedDs = Math.floor((lastUpdated || now) / 100);
  w.write(2, 6); // version
  w.write(createdDs % 2 ** 36, 36); // created (deciseconds)
  w.write(updatedDs % 2 ** 36, 36); // lastUpdated
  w.write(LUMINA_CMP_ID, 12);
  w.write(LUMINA_CMP_VERSION, 12);
  w.write(0, 6); // consentScreen
  w.writeLang(lang); // consentLanguage
  w.write(0, 12); // vendorListVersion (no GVL)
  w.write(LUMINA_CMP_TCF_POLICY_VERSION, 6);
  w.write(1, 1); // isServiceSpecific
  w.write(0, 1); // useNonStandardStacks
  w.write(0, 12); // specialFeatureOptins
  for (let p = 1; p <= 24; p++) w.write(purposes[p] ? 1 : 0, 1); // purposeConsents
  w.write(0, 24); // purposeLegitimateInterests
  w.write(0, 1); // purposeOneTreatment
  w.writeLang(publisherCC); // publisherCC
  // vendorConsents: empty range encoding
  w.write(0, 16); // maxVendorId
  w.write(1, 1); // isRangeEncoding
  w.write(0, 12); // numEntries
  return w.finish();
}

// ─── geo resolution ────────────────────────────────────────────────────────

/**
 * Resolve the consent region token. Priority:
 *   explicit override → window.LUMINA_CMP_REGION / __luminaCmpRegion →
 *   script[data-region] → <meta name="lumina-region|country"> → 'ID'
 * US sub-region comes from data-subregion / LUMINA_CMP_SUBREGION.
 */
export function luminaCmpResolveRegion({ win, doc, region, subregion } = {}) {
  win = win || (typeof window !== 'undefined' ? window : null);
  doc = doc || (typeof document !== 'undefined' ? document : null);
  let country = region || (win && (win.LUMINA_CMP_REGION || win.__luminaCmpRegion)) || '';
  let sub = subregion || (win && win.LUMINA_CMP_SUBREGION) || '';
  if (!country && doc) {
    const script =
      doc.currentScript ||
      (doc.querySelector && doc.querySelector('script[data-lumina-region],script[data-region]'));
    if (script && script.dataset) {
      country = script.dataset.luminaRegion || script.dataset.region || '';
      sub = sub || script.dataset.subregion || '';
    }
    if (!country && doc.querySelector) {
      const meta =
        doc.querySelector('meta[name="lumina-region"]') ||
        doc.querySelector('meta[name="country"]') ||
        doc.querySelector('meta[name="cf-ipcountry"]');
      if (meta) country = meta.getAttribute('content') || '';
      const metaSub = doc.querySelector('meta[name="lumina-subregion"]');
      if (!sub && metaSub) sub = metaSub.getAttribute('content') || '';
    }
  }
  country = String(country || 'ID').toUpperCase();
  sub = String(sub || '').toUpperCase();
  if (country === 'UK') country = 'GB';
  if (LUMINA_CMP_EEA.has(country)) return 'EEA';
  if (country === 'US' && sub) return `US-${sub}`;
  return country;
}

export function luminaCmpRequiresConsent(regionToken) {
  const t = String(regionToken || 'ID').toUpperCase();
  return LUMINA_CMP_CONSENT_REGIONS.has(t) || LUMINA_CMP_EEA.has(t) || t === 'EU';
}

// ─── storage (first-party cookie + localStorage mirror) ───────────────────

function luminaCmpB64UrlEncode(s) {
  const raw =
    typeof btoa === 'function' ? btoa(unescape(encodeURIComponent(s))) : s;
  return raw.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function luminaCmpB64UrlDecode(s) {
  try {
    const pad = s.replace(/-/g, '+').replace(/_/g, '/');
    const full = pad + '='.repeat((4 - (pad.length % 4)) % 4);
    return decodeURIComponent(escape(atob(full)));
  } catch {
    return null;
  }
}

function luminaCmpStorageRead(win, doc) {
  // localStorage first; cookie as the shared first-party mirror.
  try {
    const raw = win && win.localStorage && win.localStorage.getItem(LUMINA_CMP_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.ts && Date.now() - parsed.ts < LUMINA_CMP_TTL_MS)
        return parsed;
    }
  } catch {
    /* storage blocked */
  }
  try {
    const cookie = (doc && doc.cookie) || '';
    const m = cookie.match(new RegExp(`(?:^|;\\s*)${LUMINA_CMP_STORAGE_KEY}=([^;]+)`));
    if (m) {
      const decoded = luminaCmpB64UrlDecode(m[1]);
      if (decoded) {
        const parsed = JSON.parse(decoded);
        if (parsed && parsed.ts && Date.now() - parsed.ts < LUMINA_CMP_TTL_MS)
          return parsed;
      }
    }
  } catch {
    /* cookie read failed */
  }
  return null;
}

function luminaCmpStorageWrite(win, doc, record) {
  const raw = JSON.stringify(record);
  try {
    if (win && win.localStorage)
      win.localStorage.setItem(LUMINA_CMP_STORAGE_KEY, raw);
  } catch {
    /* storage blocked */
  }
  try {
    if (doc) {
      const secure =
        win && win.location && win.location.protocol === 'https:' ? ';Secure' : '';
      doc.cookie = `${LUMINA_CMP_STORAGE_KEY}=${luminaCmpB64UrlEncode(raw)};Path=/;Max-Age=${LUMINA_CMP_COOKIE_AGE_S};SameSite=Lax${secure}`;
    }
  } catch {
    /* cookie write failed */
  }
}

// ─── banner UI ─────────────────────────────────────────────────────────────

const LUMINA_CMP_I18N = {
  en: {
    title: 'Privacy preferences',
    body: 'We and our partners use cookies and similar technologies to store and access information on this device, and to personalise ads and content.',
    accept: 'Accept All',
    reject: 'Reject',
    manage: 'Manage',
    save: 'Save choices',
    purposes: {
      1: 'Store and/or access information on a device',
      2: 'Use limited data to select advertising',
      3: 'Create profiles for personalised advertising',
      4: 'Use profiles to select personalised advertising',
    },
  },
  id: {
    title: 'Preferensi privasi',
    body: 'Kami dan mitra kami menggunakan cookie dan teknologi serupa untuk menyimpan serta mengakses informasi di perangkat ini, dan untuk personalisasi iklan serta konten.',
    accept: 'Terima Semua',
    reject: 'Tolak',
    manage: 'Atur',
    save: 'Simpan pilihan',
    purposes: {
      1: 'Menyimpan dan/atau mengakses informasi di perangkat',
      2: 'Menggunakan data terbatas untuk memilih iklan',
      3: 'Membuat profil untuk iklan yang dipersonalisasi',
      4: 'Menggunakan profil untuk memilih iklan yang dipersonalisasi',
    },
  },
};

function luminaCmpLang({ win, doc, lang } = {}) {
  const l = (
    lang ||
    (doc && doc.documentElement && doc.documentElement.lang) ||
    (win && win.navigator && win.navigator.language) ||
    'en'
  )
    .toLowerCase()
    .slice(0, 2);
  return l === 'id' ? 'id' : 'en';
}

const LUMINA_CMP_CSS =
  'position:fixed;left:0;right:0;bottom:0;z-index:2147483000;' +
  'background:#111113;color:#e4e4e7;padding:16px 20px;' +
  'border-top:1px solid #27272a;font:14px/1.5 system-ui,-apple-system,sans-serif;' +
  'box-shadow:0 -8px 30px rgba(0,0,0,.5);display:block;';
const LUMINA_CMP_BTN =
  'border-radius:6px;padding:8px 16px;font:600 13px/1 system-ui,sans-serif;' +
  'cursor:pointer;border:1px solid #3f3f46;';
const LUMINA_CMP_ROW =
  'display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:12px;';

function luminaCmpShowBanner(doc, { lang, current, onDone }) {
  if (!doc || !doc.body) return null;
  const t = LUMINA_CMP_I18N[lang] || LUMINA_CMP_I18N.en;
  const root = doc.createElement('div');
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-label', t.title);
  root.setAttribute('class', 'lumina-cmp-banner');
  root.setAttribute('style', LUMINA_CMP_CSS);

  const title = doc.createElement('strong');
  title.textContent = t.title;
  const body = doc.createElement('p');
  body.setAttribute('style', 'margin:6px 0 0;max-width:64ch;color:#a1a1aa;');
  body.textContent = t.body;
  root.appendChild(title);
  root.appendChild(body);

  const purposesBox = doc.createElement('div');
  purposesBox.setAttribute('style', 'display:none;margin-top:10px;');
  const toggles = {};
  for (const p of [1, 2, 3, 4]) {
    const label = doc.createElement('label');
    label.setAttribute(
      'style',
      'display:flex;gap:8px;align-items:center;margin:6px 0;color:#d4d4d8;',
    );
    const cb = doc.createElement('input');
    cb.type = 'checkbox';
    cb.checked = !current || current[p] !== false;
    toggles[p] = cb;
    label.appendChild(cb);
    label.appendChild(doc.createTextNode(t.purposes[p]));
    purposesBox.appendChild(label);
  }
  root.appendChild(purposesBox);

  const row = doc.createElement('div');
  row.setAttribute('style', LUMINA_CMP_ROW);
  const mkBtn = (text, style) => {
    const b = doc.createElement('button');
    b.type = 'button';
    b.textContent = text;
    b.setAttribute('style', style);
    row.appendChild(b);
    return b;
  };
  const accept = mkBtn(
    t.accept,
    `${LUMINA_CMP_BTN}background:#22c55e;border-color:#22c55e;color:#052e16;`,
  );
  const reject = mkBtn(t.reject, `${LUMINA_CMP_BTN}background:transparent;color:#e4e4e7;`);
  const manage = mkBtn(t.manage, `${LUMINA_CMP_BTN}background:#27272a;color:#e4e4e7;`);
  const save = mkBtn(
    t.save,
    `${LUMINA_CMP_BTN}background:#3b82f6;border-color:#3b82f6;color:#fff;display:none;`,
  );
  root.appendChild(row);
  doc.body.appendChild(root);

  const done = (purposes) => {
    root.remove();
    onDone(purposes);
  };
  accept.onclick = () => done({ ...LUMINA_CMP_ALL_PURPOSES });
  reject.onclick = () => done({ ...LUMINA_CMP_NO_PURPOSES });
  manage.onclick = () => {
    purposesBox.style.display = 'block';
    save.style.display = 'inline-block';
    manage.style.display = 'none';
  };
  save.onclick = () =>
    done({ 1: toggles[1].checked, 2: toggles[2].checked, 3: toggles[3].checked, 4: toggles[4].checked });
  return root;
}

// ─── install ───────────────────────────────────────────────────────────────

/**
 * Install window.__luminaCmp + window.__tcfapi and show the banner when the
 * resolved region requires consent and no fresh record exists.
 * Returns the api surface {state, show, onChange}.
 */
export function luminaCmpInstall(win, opts = {}) {
  win = win || (typeof window !== 'undefined' ? window : null);
  if (!win) return null;
  const doc = opts.doc || win.document || (typeof document !== 'undefined' ? document : null);
  const lang = luminaCmpLang({ win, doc, lang: opts.lang });
  const region = luminaCmpResolveRegion({
    win,
    doc,
    region: opts.region,
    subregion: opts.subregion,
  });
  const gdprApplies = opts.gdprApplies !== undefined
    ? !!opts.gdprApplies
    : luminaCmpRequiresConsent(region);

  let record = luminaCmpStorageRead(win, doc);
  // Region change invalidates a record written under different rules.
  if (record && record.gdprApplies !== gdprApplies) record = null;
  let purposes = record ? record.purposes : null;
  let tcString = record ? record.tcString : null;
  if (record && !gdprApplies) tcString = null;

  let banner = null;
  const listeners = new Set();
  let listenerSeq = 1;

  const state = () => ({
    gdprApplies,
    consent: {
      granted: purposes ? Object.values(purposes).some(Boolean) : !gdprApplies,
      purposes: purposes || (gdprApplies ? null : { ...LUMINA_CMP_ALL_PURPOSES }),
    },
    tcString,
    region,
  });

  const notify = (eventStatus) => {
    const s = state();
    for (const fn of [...listeners]) {
      try {
        fn(s);
      } catch {
        /* listener errors never break the CMP */
      }
    }
    for (const l of [...tcfListeners]) {
      try {
        l.cb(luminaCmpTcData(eventStatus), true);
      } catch {
        /* noop */
      }
    }
  };

  const apply = (p) => {
    purposes = { ...p };
    tcString = gdprApplies
      ? luminaCmpEncodeTcString({ purposes, lang: lang.toUpperCase() })
      : null;
    luminaCmpStorageWrite(win, doc, {
      v: 1,
      ts: Date.now(),
      region,
      gdprApplies,
      purposes,
      tcString,
    });
    notify('useractioncomplete');
  };

  const show = () => {
    if (!gdprApplies || !doc) return;
    if (banner) return;
    banner = luminaCmpShowBanner(doc, {
      lang,
      current: purposes,
      onDone: (p) => {
        banner = null;
        apply(p);
      },
    });
  };

  // ─── __luminaCmp public surface ───
  const api = {
    state,
    show,
    onChange(fn) {
      if (typeof fn !== 'function') return () => {};
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
  };
  win.__luminaCmp = api;

  // ─── __tcfapi stub (TCF v2.2) ───
  const tcfListeners = [];
  function luminaCmpTcData(eventStatus = 'tcloaded') {
    return {
      tcString: tcString || '',
      tcfPolicyVersion: LUMINA_CMP_TCF_POLICY_VERSION,
      gdprApplies,
      cmpLoaded: true,
      cmpStatus: 'loaded',
      displayStatus: banner ? 'visible' : 'hidden',
      apiVersion: '2.2',
      cmpVersion: LUMINA_CMP_VERSION,
      cmpId: LUMINA_CMP_ID,
      gvlVersion: 0,
      eventStatus,
      isServiceSpecific: true,
      useNonStandardStacks: false,
      purposeOneTreatment: false,
      publisherCC: LUMINA_CMP_PUBLISHER_CC,
      purpose: {
        consents: purposes || (gdprApplies ? {} : { ...LUMINA_CMP_ALL_PURPOSES }),
        legitimateInterests: {},
      },
      vendor: { consents: {}, legitimateInterests: {} },
      specialFeatureOptins: {},
      publisher: {
        consents: {},
        legitimateInterests: {},
        customPurpose: { consents: {}, legitimateInterests: {} },
        restrictions: {},
      },
      outOfBand: { allowedVendors: {}, disclosedVendors: {} },
    };
  }

  win.__tcfapi = function __luminaCmpTcfApi(cmd, version, cb, arg) {
    switch (cmd) {
      case 'ping':
        if (cb) cb(luminaCmpTcData());
        break;
      case 'addEventListener': {
        const id = listenerSeq++;
        const entry = { id, cb };
        tcfListeners.push(entry);
        if (cb) cb(luminaCmpTcData(banner ? 'cmpuishown' : 'tcloaded'), true);
        return id;
      }
      case 'getTCData':
        if (cb) cb(luminaCmpTcData(), true);
        break;
      case 'removeEventListener': {
        const i = tcfListeners.findIndex((l) => l.id === arg);
        if (i >= 0) tcfListeners.splice(i, 1);
        if (cb) cb(i >= 0);
        break;
      }
      default:
        if (cb) cb(null, false);
    }
    return undefined;
  };

  // __tcfapiLocator marker frame — required by spec for cross-frame callers.
  if (doc && doc.createElement && !doc.querySelector('iframe[name="__tcfapiLocator"]')) {
    try {
      const f = doc.createElement('iframe');
      f.setAttribute('name', '__tcfapiLocator');
      f.setAttribute('style', 'display:none');
      f.setAttribute('aria-hidden', 'true');
      (doc.body || doc.documentElement).appendChild(f);
    } catch {
      /* non-fatal */
    }
  }

  // Geo-gate: only consent-required regions see the banner, and only when no
  // fresh consent record exists.
  if (gdprApplies && !record) show();

  return api;
}

// Auto-install in browser contexts. `data-region`/`data-subregion` on the
// <script src="…/lumina-cmp.js"> tag (or window.LUMINA_CMP_REGION, or a
// <meta name="lumina-region" content="…">) override the default 'ID'.
if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  if (!window.__luminaCmp) luminaCmpInstall(window);
}
