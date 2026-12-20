'use client';

import { useEffect, useRef, useState } from 'react';
import { LANGS, LANG_COOKIE, type Lang } from '../lib/i18n-shared';

function currentLang(): Lang {
  const m = document.cookie.match(new RegExp(`(?:^|; )${LANG_COOKIE}=([^;]+)`));
  const code = m ? decodeURIComponent(m[1]) : 'en';
  return (LANGS.find((l) => l.code === code)?.code ?? 'en') as Lang;
}

export default function LangSwitcher({ compact = false }: { compact?: boolean }) {
  const [lang, setLang] = useState<Lang>('en');
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => setLang(currentLang()), []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const pick = (code: Lang) => {
    document.cookie = `${LANG_COOKIE}=${code};path=/;max-age=31536000;SameSite=Lax`;
    setLang(code);
    setOpen(false);
    location.reload();
  };

  const active = LANGS.find((l) => l.code === lang)!;

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        aria-label="Change language"
        className="flex items-center gap-1.5 text-xs text-[#a1a4a5] hover:text-white transition-colors border border-[#292d30] rounded-lg px-2.5 py-1.5 bg-[#0a0a0c]"
      >
        <svg
          className="w-3.5 h-3.5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 21a9 9 0 100-18 9 9 0 000 18zm0 0c2.5 0 4.5-4 4.5-9S14.5 3 12 3 7.5 7 7.5 12s2 9 4.5 9zM3.6 9h16.8M3.6 15h16.8"
          />
        </svg>
        <span className="font-mono-label">{compact ? active.short : active.label}</span>
        <svg
          className={`w-3 h-3 transition-transform ${open ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-40 rounded-lg border border-[#292d30] bg-[#0a0a0c] shadow-xl shadow-black/60 py-1 z-50">
          {LANGS.map((l) => (
            <button
              key={l.code}
              onClick={() => pick(l.code)}
              className={`w-full flex items-center justify-between px-3 py-2 text-xs transition-colors ${
                l.code === lang
                  ? 'text-white bg-white/5'
                  : 'text-[#a1a4a5] hover:text-white hover:bg-white/5'
              }`}
            >
              <span>{l.label}</span>
              <span className="font-mono-label text-[#464a4d]">{l.short}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
