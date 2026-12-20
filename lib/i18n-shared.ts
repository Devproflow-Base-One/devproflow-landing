export const LANG_COOKIE = 'dpf_lang';

export type Lang = 'en' | 'de' | 'fr' | 'ms' | 'zh' | 'ko' | 'id';

export const LANGS: { code: Lang; label: string; short: string }[] = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'de', label: 'Deutsch', short: 'DE' },
  { code: 'fr', label: 'Français', short: 'FR' },
  { code: 'ms', label: 'Melayu', short: 'MS' },
  { code: 'zh', label: '中文', short: 'ZH' },
  { code: 'ko', label: '한국어', short: 'KO' },
  { code: 'id', label: 'Indonesia', short: 'ID' },
];

export function resolveLang(raw: string | undefined | null): Lang {
  const hit = LANGS.find((l) => l.code === raw);
  return hit ? hit.code : 'en';
}
