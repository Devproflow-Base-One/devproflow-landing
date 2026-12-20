'use client';

import { useState } from 'react';

export type TermSummary = {
  lang: string;
  rtl: boolean;
  paras: string[];
};

export function LangPicker({ summaries }: { summaries: TermSummary[] }) {
  const [idx, setIdx] = useState(0);
  const sel = summaries[idx] ?? summaries[0];

  return (
    <div>
      <div className="flex justify-center mb-6">
        <label className="flex items-center gap-3 text-sm text-[#a1a4a5]">
          <span className="font-mono-label uppercase tracking-[0.15em] text-[#6e727a]">
            Language
          </span>
          <select
            value={idx}
            onChange={(e) => setIdx(Number(e.target.value))}
            className="rounded-lg border border-[#292d30] bg-[#0a0a0c] text-white text-base px-3 py-2 focus:border-iris focus:outline-none"
          >
            {summaries.map((s, i) => (
              <option key={s.lang} value={i} className="bg-[#0a0a0c]">
                {s.lang}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="max-w-2xl mx-auto">
        <div
          dir={sel.rtl ? 'rtl' : 'ltr'}
          className="rounded-lg border border-[#4c3a15] bg-[#14110a] p-6"
        >
          <div className="text-sm font-mono-label uppercase tracking-[0.2em] text-[#ffca16] mb-4">
            {sel.lang}
          </div>
          <div className="space-y-3 text-base text-[#a1a4a5] leading-relaxed">
            {sel.paras.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
