---
Version: 1.0
Last Updated: ~~2026-11-11~~ → 2026-12-29
Status: Active
Scope: devproflow-landing (Next.js 16 standalone → VPS1 :3002 ← VPS2 edge nginx ← Cloudflare)
---

# HISTORY — devproflow-landing

## Perubahan Terkini

### 2026-12-29 (lanjutan) — Owner directive: hapus entity disclosure publik + copyright 2012

**Owner directive sesi ini:** (1) `Registered business — Uji Bramita · NIB 1110260001499`
**dihapus** dari copy publik; (2) copyright notice memakai tahun founding `2012`,
bukan `2026`.

**Implementasi (`13aeddd`):**
- Kartu legal-entity di `/about` contact section dihapus; `legalName`/`legalId`
  di-drop dari `profileBase`; assignment dead `legalAddress` ikut dihapus.
- Key dictionary dead `legalEntity`/`operatedBy`/`regEntity`/`remote` (section about)
  dihapus lintas 7 locale; `remote` section freelance tetap (masih dipakai).
- Semua copyright notice `© 2026` → `© 2012` lintas 7 locale (footer home,
  investorLegal, privacy/delete-data footers, about copyright) + hardcoded footer
  `app/freelance/page.tsx` dan `app/products/page.tsx` — total 31 insertion/68 deletion
  di 10 file.

**Ship + verifikasi:** artefak LF `devproflow-landing-13aeddd-lf.tar.gz` SHA256
`27df8b16a1d49cf7f82ac9a570226eb4069674b6fbc747fcf13a1c14dace47ce`; deploy lane
sama (extract → preserve `.env.local` → backup `devproflow-landing.bak-20261229-13aeddd`
→ swap → compose build/up). Container `running|healthy`, image
`sha256:838039c5b370eadf9037ebc738957912a9c848b3c8794daeb8c79adbc5399108`.
File dua arah hash-identik: `app/about/page.tsx` `d6886af0…` dan `lib/dict/en.ts`
`90c2d91d…` lokal=VPS. Live verification final: 18/18 page HTTP 200, 12/12 produk
publicly live pass, **464/464 assertion pass** (bertambah dari 393 karena stale
patterns baru: `Uji Bramita`, `NIB 1110260001499`, `Registered business`, `© 2026`
wajib absent di semua halaman; `Lumina Labs © 2012` wajib present di `/about`),
i18n 119/119 pass. Catatan: satu probe MosqueMu sempat status 0 di run paralel
pertama — transient cold-response (direct re-probe 3× semua HTTP 200), rerun
bersih 12/12.

### 2026-12-29 — Factual-content reconciliation + open-share recalculation + verified-status ship

**Scope owner:** audit total konten publik devproflow.com — koreksi tahun berdiri,
sinkronisasi angka produk, narasi sejarah Lumina Labs, status produk live/parked/
offline/restricted, copy invest/legal, dan verifikasi live semua halaman publik.

**Commit runtime:** `c228964` (`fix(copy): align ecosystem facts with verified
product status`) + `9e3cc4b` (`fix(products): label non-public catalog surfaces
explicitly`) + `ad09df3` (`fix(i18n): hydrate ecosystem placeholders before
serialization`). Ketiganya sudah push ke `origin/main`; runtime code final adalah
~~`9e3cc4b`~~ → `ad09df3` yang di-package dengan `git -c core.autocrlf=false
archive` supaya file Linux di VPS tetap LF.

**Source-of-truth produk:** `lib/products.ts` kini menjadi katalog tunggal untuk
nama produk, status publik, URL, deskripsi, feature, carousel homepage, halaman
`/products`, statistik home/about/invest, FAQ dinamis, dan JSON-LD. Hitungan
canonical saat ship: **25 catalog products · 12 publicly live · 1 pipeline ·
7 parked · 4 offline · 1 restricted · 20 categories**. Publicly live = MarktBit,
MosqueMu, AuroraToday, ASEAN Sportainment, PayBridge, Lumina Webmail, The Calastia
Terrace, Green Dalung Serang, Emerald Village, LuminaFlix, Goods & Books, Lumina
Caelum. Green Dalung + Emerald Village masuk carousel dan FAQ melalui sumber yang
sama; Siteplan Revenue tetap di catalog tetapi berlabel `Restricted` dan tidak
dilinkan sebagai public surface.

**Koreksi copy utama:**
- `Years Experience 3` dihapus; statistik kini `Operating Since 2012` dan narasi
  `/about` menyebut POS intranet/self-hosted → CRM/website development → digital
  sales/automation/technology services → DevProFlow ecosystem.
- Seluruh completion percentage produk dihapus dari copy publik; status kini
  kualitatif (`Publicly live`, `Pipeline`, `Parked`, `Offline`, `Restricted`).
- Copy non-live lintas 7 locale diberi label eksplisit; klaim real-time MarktBit
  dikoreksi menjadi monitoring/education surface dan bukan trading platform.
- Open-share pool tetap 8 surface termasuk parked/offline sesuai owner decision,
  tetapi hanya 3 surface yang diberi label `verified public pricing` (MarktBit,
  AuroraToday, Goods & Books); 5 lainnya eksplisit `pipeline assumption` atau
  monetization reserved. Goods & Books recalculated dari pricing publik
  `$50/mo founding · $89/mo regular` yang diverifikasi live.
- Klaim absolut securities/cap-table/public-domain/verified-checkout dihapus;
  terms/offer sekarang menyatakan legal characterization depends on signed terms
  and jurisdiction. Privacy/Data Deletion tidak lagi menyebut situs static
  showcase dan kini mencakup investor-participation/account data.
- `/api/participate` + join form memakai `submissionId` untuk idempotency key
  `provider_ref`; dedupe aktual tetap ada di ledger lumina-treasury
  (`Ledger._find_by_provider_ref` + `add_transaction` mengembalikan row lama
  daripada double-credit).

**Build/deploy:**
- Local `npm run build` hijau pada Next.js `16.5.3` (compile + TypeScript +
  19 static generation steps; semua route publik/API ter-list tanpa error).
- VPS1 buildx diverifikasi/dipasang `v0.25.0` sesuai prerequisite canonical.
- Deploy lane existing: artefak `git archive` hash-verified lokal=VPS → extract
  bersih → preserve `.env.local` → backup tree lama → swap `/opt/lumina/lumina-project/devproflow-landing`
  → `docker compose -f VPS-deploy/docker-compose.devproflow-landing.yml build lumina-devproflow-landing`
  → `up -d --no-deps lumina-devproflow-landing`.
- Container final: `lumina-devproflow-landing` `running|healthy`, image
  ~~`sha256:342bcfcafa90352bd386e8e12fd9868e63ddccd80088fe6a44597f6dd4426bd5`~~ →
  `sha256:c265c4039f912bd7758260ffdbda739fc0e8e1ec9e6bb78ac0bb51aa9ce26045`.
- Verifikasi dua arah: file VPS hash-identik dengan blob git `HEAD`; contoh
  `lib/products.ts` lokal=remote `837491219ed916fd14d1b7360d606934e4ec96efc59c5d3680d15fbd02beb4f0`
  dan `lib/i18n.ts` lokal=remote `19975e9288d4ee08ca4347393aabca67a152f853e4f50e7cd74fb2e1a60b7019`.

**Live verification (sesi ini):**
- `E:\LuminaData\Outputs\reports\devproflow-public-page-live-verification-2026-12-29.json`:
  18/18 public pages HTTP 200; 12/12 produk publicly live probe pass;
  393/393 assertion pass; zero stale count/placeholder/completion/static-showcase
  failure.
- `E:\LuminaData\Outputs\reports\devproflow-i18n-live-verification-2026-12-29.json`:
  7 languages × 4 public paths; 119/119 assertion pass; zero unresolved
  placeholder/mojibake.

**Catatan integrity:** artefak pertama dari Git Windows sempat mengubah text ke
CRLF karena `core.autocrlf=true`; build tetap sukses tetapi lane dikoreksi dengan
artefak LF (`core.autocrlf=false`) sebelum live-verify final. Backup tree di VPS:
`devproflow-landing.bak-20261229-c228964`,
`devproflow-landing.bak-20261229-9e3cc4b`, dan
`devproflow-landing.bak-20261229-ad09df3` (plus backup CRLF intermediate).

**Hardening serialization lanjutan (`ad09df3`):** live-verify pertama membuktikan
placeholder sudah tidak tampil di visible text, tetapi raw HTML/RSC masih membawa
template dictionary `{publicLive}`, `{totalProducts}`, `{categoryCount}`, dan
`{liveProductNames}`. `getDict()` kini melakukan hydration angka server-side
sebelum dictionary dikirim ke client component; raw probe final di `/` dan
`/coming-soon` menunjukkan count 0 untuk keempat placeholder. Artefak final LF
`devproflow-landing-ad09df3-lf.tar.gz` SHA256
`d73ef872d25fc999f73d51f01e09b6aae5aca71bc297850cca0b6b2df06ce03a`; strict raw
verification final tetap 18/18 page HTTP 200, 12/12 product probe pass,
393/393 assertion pass, dan i18n 119/119 pass.

### 2026-12-21 (lanjutan) — Race-fix maskot + CSP ezoic + CMP export-fix + audit keamanan

**Race condition maskot (`66acbb1`):** deploy pertama gagal render di production —
mount melempar `three.min.js belum dimuat` karena `lazyOnload` tidak menjamin
urutan eksekusi vs efek React, dan retry loop mati oleh exception pertama.
Fix: wrapper double-gate + retry survive-throw. Ter-verifikasi live: canvas
300x300 termount di https://devproflow.com.

**CSP edge VPS2 dibuka untuk ezoic (lumina-project `3385d8816`):** CSP apex
`script-src 'self' 'unsafe-inline'` memblokir SEMUA script ezoic — fitur
ads/consent tidak pernah berfungsi live. Di-whitelist berbasis bukti integrasi
intensional di layout.tsx: `www.ezojs.com`, `cmp./the./privacy.gatekeeperconsent.com`,
`highrevenueformat.com` (adsterra srcdoc iframe), `ezoicanalytics.com`, `g.ezoic.net`.
Dua iterasi deploy+reload nginx VPS2, live-verified. Catatan: error CORS pada
`g.ezoic.net/sacountry.go` = perilaku server-side ezoic, di luar kendali kita.

**CMP fatal-fix (`399ab0a`):** `public/lumina-cmp.js` memuat 5 keyword `export`
ESM padahal dimuat sebagai classic script — SELURUH CMP gagal parse dan tidak
pernah berjalan di production sejak ship. Fix: strip export (konsumen hanya
via window.__luminaCmp auto-install). Deploy ulang, verified live:
`window.__luminaCmp` terinstall, error parse hilang.

**Audit keamanan routes invest/owner (verdict: aman, tidak ada yang dinonaktifkan):**
- `/api/owner*` — POST-only, gate `DEVPROFLOW_LANDING_OWNER_ACCESS_CODE` dengan
  timingSafeEqual + delay 800ms anti-bruteforce + 503 bila env tidak diset;
  auth material (salt/hash) di-strip sebelum serialisasi
- `/api/investor/*` — cookie HMAC-signed 12 jam, passcode sha256+salt timing-safe,
  rate-limit per-IP + delay 600ms
- `/api/participate` — rate-limit per-IP, validasi email/amount
- `/go/paypal-signup` — redirect target fixed/env, bukan open-redirect
- Probe live: semua endpoint owner -> 401 tanpa/dengan code salah (bukan 503 —
  env terkonfigurasi di production); halaman publik /invest/* + /owner 200 sesuai desain

### 2026-12-21 — Ship WIP lanes (i18n/ads/invest/consent) + Kunang mascot — owner verdict

Commit `cffb6f6`. Owner verdict "kerjakan saja" — pemicu: pemasangan maskot Kunang
terblokir karena HEAD broken-unbuildable sejak bulk-commit `16c18dc` (`app/products/page.tsx`
mengimpor `components/lang-switcher` + `lib/i18n` yang belum pernah ter-commit; file-nya
hanya ada di working tree). Satu-satunya jalan build = ikut men-ship WIP lane
i18n/ads/invest/consent yang sudah 1-2 bulan mengendap uncommitted.

**Yang ter-ship:**
- **i18n** — `lib/i18n*` + dict en + `components/lang-switcher` + rewrite `components/home-page.tsx`
  (page.tsx kini thin shell server → client i18n); stats copy 18/11 → 23/15
- **invest/treasury** — route `/invest/*` (join/model/offer/terms/account/projection),
  `/api/investor/*` (login/logout/me), `/api/participate`, `/api/owner*`, halaman `/owner`
- **ads/consent** — `lumina-cmp.js` + `lumina-ads-client.global.js` + `/api/lumina-ads/*`
  + `components/ads/LuminaAdSlot` + `/go/paypal-signup` + `/ads.txt` route
- **kunang mascot** — `public/kunang/` (bundle canonical 67KB + three.min.js) +
  `components/kunang-mascot.tsx` (client SSR-safe) + 2 Script lazyOnload di layout +
  mount di hero (desktop-only, absolute kanan, bloom) — embed kit canonical dari
  `packages/lumina-character-engine` (runbook kunang §14)

**Verifikasi pra-ship (laptop):** `npm ci` + `next build` rc 0 (32 route, TS pass —
turbopack cache harus di-clear sekali, error `@jridgewell/sourcemap-codec` palsu
dari cache keracunan); preview smoke semua route utama 200; maskot render live
di browser (canvas webgl aktif, tidak overlapping). Junk tidak ikut commit:
`_deploy.tgz`, `preview*.log`, `tsconfig.tsbuildinfo`.

**Deploy:** tarball `git archive` (bukan copy working tree — anti-campur) →
clean-replace `/opt/lumina/lumina-project/devproflow-landing` di VPS1
(backup `.bak-20261221` + `.env.local` dipreservasi) → docker compose build+up.

### 2026-11-11 — Adstack service token kosong → decide 401 (ads apex mati total)

- **Bug**: container `lumina-devproflow-landing` punya `LUMINA_ADSTACK_SERVICE_TOKEN`
  kosong (`${...:-}` fallback di compose) karena `.env` project tidak memuat
  variabel tsb — semua `/api/lumina-ads/decide` → `{"ok":false,"Unauthorized"}`
  → `<lumina-ad product="apex">` selalu fallback house/tak serve iklan network.
- **Fix (infra, tanpa rebuild)**: append `LUMINA_ADSTACK_SERVICE_TOKEN=<value>`
  (diambil dari `.env.vps`, md5-verified identik dengan `ADSTACK_API_TOKEN`
  adstack) ke `/opt/lumina/lumina-project/VPS-deploy/.env` → `docker compose
  -f docker-compose.devproflow-landing.yml up -d` recreate.
- **Verified live**: token_len=64; `POST https://devproflow.com/api/lumina-ads/decide`
  → `ok:true`, network=adsterra, iframe sandboxed domain-bound key; container healthy.
- Backup: `.env.bak-adstacktoken-20261113`.
- **GSC**: property domain `sc-domain:devproflow.com` ditambahkan + ownership
  auto-verified (DNS provider); homepage `https://devproflow.com/` sudah indexed —
  "Indexing requested" dikonfirmasi (priority crawl queue) untuk percepat
  re-crawl ads.txt pasca-fix `pub-6015174915535808` (status AdSense masih
  "Getting ready"/"Unauthorized" per 11 Nov — menunggu re-crawl Google).

### 2026-10-13 — Legal entity disclosure (Meta business verification requirement)

Meta menolak verifikasi bisnis dengan alasan *"your legal business name must be
present on the website"* (3 temuan: dokumen nama legal, dokumen alamat, nama
legal di website). Perubahan ini menutup temuan ke-3.

- `app/page.tsx` footer → `© 2026 Lumina Labs · Operated by Uji Bramita (NIB 1110260001499) · devproflow.com`
- `app/about/page.tsx` → field `profile.legalName`/`legalId`/`legalAddress` + blok **Legal entity** di section Contact (nama legal, NIB, alamat terdaftar persis seperti di NIB) + footer
- `app/delete-data/page.tsx` footer → tambah `Operated by Uji Bramita (NIB 1110260001499)`
- Alamat & nama diambil persis dari NIB `1110260001499` (`env-ssot/legal-docs/devproflow-nib-1110260001499.pdf`)
- Verified: `npx tsc --noEmit` bersih; VPS1 rebuild + force-recreate; live `https://devproflow.com/` & `/about` → 200 + `Uji Bramita` + `1110260001499` ada di HTML

### 2026-10-09 — Audit residuals verification pass (B140)

Sweep terhadap item audit lama — **semua sudah resolved, tanpa perubahan
kode** (verifikasi live):

- Security headers live di edge: CSP (`default-src 'self'` + allowlist ads/
  fonts), Permissions-Policy, X-Frame-Options, HSTS, Referrer-Policy.
- `www.devproflow.com` → apex `301` (split-brain hilang).
- Canonical link + `og:image` + JSON-LD ada di HTML.
- Webmail card = `Live` + `webmail.devproflow.com`.
- Fonts self-hosted via `next/font` (Inter/JetBrains/Playfair CSS vars) —
  zero `fonts.googleapis` request dari HTML.
- Dockerfile sudah multi-stage + `npm ci` + `USER node` + `.dockerignore`.
- Manifest `nginx.target` → `conf.d/vps2/lumina-apex-redirect.conf` (benar).
- `/privacy`+`/delete-data` contact = `hello@devproflow.com`.
- Open residual: analytics beacon (`/api/god-tier/track.js` = 404, no refs)
  — CF Web Analytics butuh token dashboard = keputusan owner.

### 2026-09-23 — FUN-13 / LANE-18: audit follow-through (commit `b46ead3`)

Sumber: `docs/05-audit/devproflow-landing-AUDIT.md` + `docs/LUMINA-EXECUTION-TASKLIST.md` FUN-13.

**App (repo ini):**
- `metadataBase` + `alternates.canonical` + `og:image` (`public/og.png` 1200×630) + twitter card + JSON-LD (`Organization`/`WebSite`/`ItemList`); sitemap/robots/about → apex `https://devproflow.com` canonical
- Fonts: `next/font/google` self-hosted (Inter, JetBrains Mono, Playfair Display) — Google Fonts `@import` di-strip saat build, sekarang 17 woff2 bundled
- Tech icons: 18 SVG self-hosted di `public/icons/` — 0 request ke `cdn.simpleicons.org` (was ~30 preload spam); Vercel icon dihapus (deploy path retired), Playwright dihapus (404 upstream)
- Webmail card `90%` → `Live` + `https://webmail.devproflow.com` (registry + domain verified live)
- privacy/delete-data: contact → `hello@devproflow.com`; Meta-OAuth copy di-scope ke produk ecosystem (landing sendiri static)
- `Dockerfile`: `package-lock.json` + `npm ci` + `USER node` (non-root); `.dockerignore` baru; `poweredByHeader: false`; `nul` artifact dihapus
- `lumina-product.yaml`: `nginx.target` → `/etc/nginx/conf.d/vps2/lumina-apex-redirect.conf`

**Edge (VPS2 `lumina-products-nginx`, conf.d/vps2 mount):**
- `lumina-apex-redirect.conf`: `www.devproflow.com:443` → 301 apex (duplicate-indexable fix); CSP + Permissions-Policy + `X-Request-ID` per rules 8.5/8.9; `ads.txt` re-include security snippet (location `add_header` suppress inheritance); `proxy_hide_header` `x-powered-by`/`x-nextjs-*`; `proxy_set_header X-Request-ID $request_id`
- `lumina-apex-index.html` orphan dihapus (host + repo)

**Verified already-done (no action needed):**
- Certs `artistforge.devproflow.com` (SAN `*.artistforge…` covers admin./api.) + `musicverse.devproflow.com` (covers api.) issued 2026-09-13, expire 12-12; `nutrigo.devproflow.com` issued 09-15 expire 12-14; `lumina-certbot-renew.timer` enabled, next 2026-10-01
- `nutrigo.devproflow.com` live (200, real app) — card URL kept
- `vercel.json` removed in `01f8ae9`; stale copy on VPS1 deploy dir purged

**Owner-blocked (token scope — documented):**
- `cf-cache-status: DYNAMIC` → needs Cache Rules write: create rule `(http.host eq "devproflow.com" or "www.devproflow.com")` → cache, edge TTL 3600
- `track.js` 401 (Overmind auth; route-open = FUN-8 repo) → alt: CF Web Analytics auto-inject (account `973908…`, zone `6e2063…`, `auto_install:true`) — needs token scope or dash toggle
- Port 3002 open-to-world (P1 audit) — bukan scope lane; DOCKER-USER rule needed on VPS1
