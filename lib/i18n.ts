import { cookies } from 'next/headers';
import { resolveLang, type Lang } from './i18n-shared';
import { en, type Dict } from './dict/en';
import { de } from './dict/de';
import { fr } from './dict/fr';
import { ms } from './dict/ms';
import { zh } from './dict/zh';
import { ko } from './dict/ko';
import { id } from './dict/id';
import { ECOSYSTEM_STATS, PUBLIC_LIVE_PRODUCT_NAMES } from './products';

export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends Array<infer U>
    ? Array<DeepPartial<U>>
    : T[K] extends object
      ? DeepPartial<T[K]>
      : T[K];
};

const partials: Record<Lang, DeepPartial<Dict>> = { en, de, fr, ms, zh, ko, id };

function merge<T>(base: T, over: unknown): T {
  if (over === undefined || over === null) return base;
  if (Array.isArray(base)) {
    const o = over as unknown[];
    return base.map((v, i) => merge(v, o?.[i])) as T;
  }
  if (typeof base === 'object' && base !== null) {
    const out: Record<string, unknown> = {};
    const b = base as Record<string, unknown>;
    const o = over as Record<string, unknown>;
    for (const k of Object.keys(b)) out[k] = merge(b[k], o?.[k]);
    return out as T;
  }
  return (over as T) ?? base;
}

export async function getLang(): Promise<Lang> {
  const store = await cookies();
  return resolveLang(store.get('dpf_lang')?.value);
}

function hydrateEcosystemNumbers<T>(value: T): T {
  if (typeof value === 'string') {
    return value
      .replaceAll('{totalProducts}', String(ECOSYSTEM_STATS.totalProducts))
      .replaceAll('{publicLive}', String(ECOSYSTEM_STATS.publicLive))
      .replaceAll('{categoryCount}', String(ECOSYSTEM_STATS.categories))
      .replaceAll('{liveProductNames}', PUBLIC_LIVE_PRODUCT_NAMES.join(', ')) as T;
  }
  if (Array.isArray(value)) return value.map((item) => hydrateEcosystemNumbers(item)) as T;
  if (typeof value === 'object' && value !== null) {
    const out: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value)) out[key] = hydrateEcosystemNumbers(item);
    return out as T;
  }
  return value;
}

export function getDict(lang: Lang): Dict {
  return hydrateEcosystemNumbers(merge(en, partials[lang]));
}

export async function getT(): Promise<{ lang: Lang; t: Dict }> {
  const lang = await getLang();
  return { lang, t: getDict(lang) };
}

export type { Dict };
export type { Lang };
