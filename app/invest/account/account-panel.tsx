'use client';

import { useEffect, useState } from 'react';
import type { Dict } from '../../../lib/dict/en';

interface Participation {
  reference: string;
  product: string;
  productLabel: string;
  amountUsd: string;
  sharePct: number | null;
  status: string;
  createdAt: string;
  payoutPaypalEmail: string;
  hasDashboardPasscode: boolean;
}

const inputCls =
  'w-full rounded-lg border border-[#292d30] bg-[#0a0a0c] px-4 py-2.5 text-lg text-white placeholder:text-[#464a4d] focus:border-iris focus:outline-none';

export function AccountPanel({ t }: { t: Dict['accountPanel'] }) {
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [me, setMe] = useState<{ email: string; participations: Participation[] } | null>(null);

  useEffect(() => {
    fetch('/api/investor/me')
      .then((r) => r.json())
      .then((d) => {
        if (d?.authenticated) setMe({ email: d.email, participations: d.participations ?? [] });
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    setError('');
    try {
      const res = await fetch('/api/investor/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paypalEmail: email, passcode }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error ?? t.errorSignin);
        return;
      }
      const mine = await fetch('/api/investor/me').then((r) => r.json());
      setMe({ email: mine.email, participations: mine.participations ?? [] });
    } catch {
      setError(t.errorNetwork);
    } finally {
      setSending(false);
    }
  }

  async function logout() {
    await fetch('/api/investor/logout', { method: 'POST' });
    setMe(null);
    setEmail('');
    setPasscode('');
  }

  if (loading) {
    return <div className="text-center text-sm text-[#6e727a]">{t.checking}</div>;
  }

  if (!me) {
    return (
      <form
        onSubmit={login}
        className="rounded-lg border border-[#292d30] bg-[#0a0a0c] p-6 sm:p-8 space-y-5 max-w-md mx-auto"
      >
        <div>
          <label className="block text-sm font-mono-label uppercase tracking-[0.15em] text-[#6e727a] mb-2">
            {t.paypalLabel}
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputCls}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-mono-label uppercase tracking-[0.15em] text-[#6e727a] mb-2">
            {t.passcodeLabel}
          </label>
          <input
            type="password"
            value={passcode}
            onChange={(e) => setPasscode(e.target.value)}
            className={inputCls}
            required
          />
        </div>
        {error && (
          <div className="rounded-lg border border-[#5c1f1f] bg-[#120a0a] px-4 py-3 text-sm text-[#d38a8a]">
            {error}
          </div>
        )}
        <button
          type="submit"
          disabled={sending}
          className="btn-white-pill w-full justify-center disabled:opacity-50"
        >
          {sending ? t.signingIn : t.signIn}
        </button>
        <p className="text-sm text-[#6e727a] text-center leading-relaxed">
          {t.notRegistered}{' '}
          <a href="/invest/join" className="text-iris underline">
            {t.registerLink}
          </a>{' '}
          {t.passcodeNote}
        </p>
      </form>
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-[#292d30] bg-[#0a0a0c] p-5 flex flex-wrap items-center justify-between gap-3">
        <div className="text-base text-[#a1a4a5]">
          {t.signedInAs} <span className="text-white font-mono-label">{me.email}</span>
        </div>
        <button onClick={logout} className="text-sm font-mono-label text-[#6e727a] hover:text-white">
          {t.signOut}
        </button>
      </div>

      {me.participations.length === 0 ? (
        <div className="rounded-lg border border-[#292d30] bg-[#0a0a0c] p-6 text-base text-[#a1a4a5] text-center">
          {t.noEntries}
        </div>
      ) : (
        me.participations.map((p) => (
          <div key={p.reference} className="rounded-lg border border-[#292d30] bg-[#0a0a0c] p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
              <div className="text-base font-semibold text-white">{p.productLabel}</div>
              <span
                className={`text-sm font-mono-label rounded-full border px-2 py-0.5 ${
                  p.status === 'completed'
                    ? 'border-[#1f5c38] text-[#3ad389]'
                    : 'border-[#4c3a15] text-[#ffca16]'
                }`}
              >
                {p.status}
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
              <div>
                <div className="text-sm font-mono-label text-[#464a4d] mb-1">{t.amount}</div>
                <div className="text-white font-mono-label">${p.amountUsd}</div>
              </div>
              <div>
                <div className="text-sm font-mono-label text-[#464a4d] mb-1">{t.estShare}</div>
                <div className="text-iris font-mono-label">
                  {p.sharePct != null ? `${p.sharePct}%` : '—'}
                </div>
              </div>
              <div>
                <div className="text-sm font-mono-label text-[#464a4d] mb-1">{t.registered}</div>
                <div className="text-[#a1a4a5] font-mono-label">
                  {p.createdAt ? new Date(p.createdAt).toLocaleDateString() : '—'}
                </div>
              </div>
              <div>
                <div className="text-sm font-mono-label text-[#464a4d] mb-1">{t.reference}</div>
                <div className="text-[#a1a4a5] font-mono-label break-all">{p.reference}</div>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-[#1a1d20] text-sm text-[#6e727a]">
              {t.payoutTo}{' '}
              <span className="text-white font-mono-label">{p.payoutPaypalEmail}</span> {t.distNote}
            </div>
          </div>
        ))
      )}

      <p className="text-sm text-[#6e727a] text-center leading-relaxed">
        {t.historyNote} {t.questions}{' '}
        <a href="mailto:hello@devproflow.com" className="text-iris underline">
          hello@devproflow.com
        </a>
      </p>
    </div>
  );
}
