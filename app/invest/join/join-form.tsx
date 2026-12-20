'use client';

import { useMemo, useState } from 'react';
import type { Dict } from '../../../lib/dict/en';

const PRODUCTS = [
  { key: 'marktbit', label: 'MarktBit', entryVal: 54000 },
  { key: 'auroratoday', label: 'AuroraToday', entryVal: 49000 },
  { key: 'nutrigo', label: 'NutriGo (B2C + dapur)', entryVal: 30000 },

  { key: 'goodsbooks', label: 'Goods & Books', entryVal: 12600 },
  { key: 'paybridge', label: 'PayBridge', entryVal: 5400 },
  { key: 'extension-network', label: 'Extension network', entryVal: 3600 },
  { key: 'luminaflix', label: 'LuminaFlix', entryVal: 2200 },
  { key: 'pdf-studio', label: 'PDF Studio', entryVal: 1800 },
];

const inputCls =
  'w-full rounded-lg border border-[#292d30] bg-[#0a0a0c] px-4 py-2.5 text-lg text-white placeholder:text-[#464a4d] focus:border-iris focus:outline-none';

export function JoinForm({ t }: { t: Dict['joinForm'] }) {
  const [product, setProduct] = useState('marktbit');
  const [amount, setAmount] = useState('100');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [paypalEmail, setPaypalEmail] = useState('');
  const [terms, setTerms] = useState(false);
  const [website, setWebsite] = useState('');
  const [passcode, setPasscode] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [error, setError] = useState('');
  const [reference, setReference] = useState('');

  const sel = PRODUCTS.find((p) => p.key === product)!;
  const amt = Number(amount) || 0;
  const sharePct = useMemo(() => (amt > 0 ? (amt / sel.entryVal) * 100 : 0), [amt, sel]);
  const netMo = useMemo(() => amt * 0.042, [amt]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState('sending');
    setError('');
    try {
      const res = await fetch('/api/participate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          paypalEmail,
          product,
          amountUsd: amt,
          termsAccepted: terms,
          website,
          passcode,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error ?? t.errorGeneric);
        setState('error');
        return;
      }
      setReference(data.reference ?? '');
      setState('done');
    } catch {
      setError(t.errorNetwork);
      setState('error');
    }
  }

  if (state === 'done') {
    return (
      <div className="rounded-lg border border-[#1f5c38] bg-[#0a120c] p-6 sm:p-8">
        <div className="text-sm font-mono-label uppercase tracking-[0.2em] text-[#3ad389] mb-4">
          {t.doneBadge}
        </div>
        <div className="space-y-3 text-base text-[#a1a4a5] leading-relaxed">
          <p>
            {t.doneIntroA}
            {reference && (
              <>
                {' '}
                — {t.doneReference}{' '}
                <span className="font-mono-label text-white">{reference}</span>
              </>
            )}
            {t.doneNext}
          </p>
          <p>
            <span className="text-white font-semibold">{t.step1Title}</span> {t.step1Body}
          </p>
          <p>
            <span className="text-white font-semibold">{t.step2Title}</span> {t.step2Send}{' '}
            <span className="font-mono-label text-white">${amt.toFixed(2)}</span> {t.step2To}{' '}
            <span className="font-mono-label text-white">admin.devproflow@gmail.com</span>
            {reference && (
              <>
                {' '}
                {t.step2NoteA}{' '}
                <span className="font-mono-label text-white">{reference}</span> {t.step2NoteB}
              </>
            )}
            {t.step2Decline}
          </p>
          <p>
            <span className="text-white font-semibold">{t.step3Title}</span> {t.step3Body}
          </p>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      className="rounded-lg border border-[#292d30] bg-[#0a0a0c] p-6 sm:p-8 space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-mono-label uppercase tracking-[0.15em] text-[#6e727a] mb-2">
            {t.product}
          </label>
          <select value={product} onChange={(e) => setProduct(e.target.value)} className={inputCls}>
            {PRODUCTS.map((p) => (
              <option key={p.key} value={p.key}>
                {p.label} {t.entryPrefix}
                {(p.entryVal / 1000).toFixed(1)}k
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-mono-label uppercase tracking-[0.15em] text-[#6e727a] mb-2">
            {t.amount}
          </label>
          <input
            type="number"
            min={10}
            step="any"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className={inputCls}
            required
          />
        </div>
      </div>

      {amt >= 10 && (
        <div className="rounded-lg border border-iris/30 bg-[#0d0b14] px-4 py-3 text-base text-[#a1a4a5] flex flex-wrap gap-x-6 gap-y-1">
          <span>
            {t.convertsTo}{' '}
            <span className="text-iris font-mono-label">
              {sharePct < 0.001 ? '<0.001' : sharePct.toFixed(3)}%
            </span>{' '}
            {sel.label}
          </span>
          <span>
            ≈ <span className="text-[#3ad389] font-mono-label">${netMo.toFixed(2)}/mo</span>{' '}
            {t.netModeled}
          </span>
          <span className="text-[#6e727a]">{t.poolCap}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-mono-label uppercase tracking-[0.15em] text-[#6e727a] mb-2">
            {t.fullName}
          </label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputCls}
            placeholder={t.namePlaceholder}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-mono-label uppercase tracking-[0.15em] text-[#6e727a] mb-2">
            {t.contactEmail}
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputCls}
            placeholder={t.emailPlaceholder}
            required
          />
        </div>
      </div>

      <div>
        <div className="flex items-baseline justify-between mb-2">
          <label className="block text-sm font-mono-label uppercase tracking-[0.15em] text-[#6e727a]">
            {t.paypalEmail}
          </label>
          <a
            href="/go/paypal-signup"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-iris underline underline-offset-2"
          >
            {t.noPaypal}
          </a>
        </div>
        <input
          type="email"
          value={paypalEmail}
          onChange={(e) => setPaypalEmail(e.target.value)}
          className={inputCls}
          placeholder={t.paypalPlaceholder}
          required
        />
      </div>

      <div>
        <label className="block text-sm font-mono-label uppercase tracking-[0.15em] text-[#6e727a] mb-2">
          {t.passcode}{' '}
          <span className="normal-case tracking-normal">{t.passcodeReq}</span>
        </label>
        <input
          type="password"
          value={passcode}
          onChange={(e) => setPasscode(e.target.value)}
          className={inputCls}
          placeholder={t.passcodePlaceholder}
          autoComplete="new-password"
          minLength={6}
          maxLength={64}
          required
        />
        <p className="mt-1.5 text-sm text-[#5a5e66] leading-relaxed">{t.passcodeHint}</p>
      </div>

      <input
        type="text"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <label className="flex items-start gap-3 text-base text-[#a1a4a5] leading-relaxed cursor-pointer">
        <input
          type="checkbox"
          checked={terms}
          onChange={(e) => setTerms(e.target.checked)}
          className="mt-0.5 accent-[#9281f7]"
          required
        />
        <span>
          {t.termsAcceptA}{' '}
          <a href="/invest/terms" className="text-iris underline underline-offset-2">
            {t.termsLink}
          </a>{' '}
          {t.termsAcceptB}
        </span>
      </label>

      {state === 'error' && (
        <div className="rounded-lg border border-[#5c1f1f] bg-[#120a0a] px-4 py-3 text-sm text-[#d38a8a]">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={state === 'sending' || !terms}
        className="btn-white-pill w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {state === 'sending' ? t.submitting : t.submit}
      </button>
    </form>
  );
}
