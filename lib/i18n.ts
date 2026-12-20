import { cookies } from 'next/headers';
import { resolveLang, type Lang } from './i18n-shared';
import { en, type Dict } from './dict/en';
import { de } from './dict/de';
import { fr } from './dict/fr';
import { ms } from './dict/ms';
import { zh } from './dict/zh';
import { ko } from './dict/ko';
import { id } from './dict/id';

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

export function getDict(lang: Lang): Dict {
  return merge(en, partials[lang]);
}

export async function getT(): Promise<{ lang: Lang; t: Dict }> {
  const lang = await getLang();
  return { lang, t: getDict(lang) };
}

export type { Dict };
export type { Lang };
