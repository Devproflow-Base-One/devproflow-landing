'use client';

import { useEffect, useState } from 'react';

type OwnerPayload = {
  note: string;
  snapshot: { label: string; value: string }[];
  tiers: {
    tier: string;
    items: { product: string; status: string; band: string; note: string }[];
  }[];
  open_share_checklist: string[];
  references: string[];
};

function statusColor(s: string) {
  if (s === 'live') return 'bg-[#3ad389]/10 text-[#3ad389] border-[#3ad389]/20';
  if (s === 'internal-live') return 'bg-[#3b9eff]/10 text-[#3b9eff] border-[#3b9eff]/20';
  return 'bg-[#ffca16]/10 text-[#ffca16] border-[#ffca16]/20';
}

type ParticipationRow = {
  reference: string;
  status: string;
  product: string;
  productLabel: string;
  amountUsd: string;
  sharePct: number | null;
  investorName: string;
  contactEmail: string;
  payoutPaypalEmail: string;
  createdAt: string;
};

function txStatusColor(s: string) {
  if (s === 'completed') return 'bg-[#3ad389]/10 text-[#3ad389] border-[#3ad389]/20';
  if (s === 'pending') return 'bg-[#ffca16]/10 text-[#ffca16] border-[#ffca16]/20';
  return 'bg-[#ff9592]/10 text-[#ff9592] border-[#ff9592]/20';
}

function ParticipationsPanel({ code }: { code: string }) {
  const [rows, setRows] = useState<ParticipationRow[] | null>(null);
  const [loadError, setLoadError] = useState('');
  const [busyRef, setBusyRef] = useState('');
  const [result, setResult] = useState<{ ref: string; msg: string; ok: boolean } | null>(null);

  async function load() {
    setLoadError('');
    try {
      const res = await fetch('/api/owner/participations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
      });
      const json = await res.json();
      if (!res.ok) setLoadError(json.error || 'Could not load participations.');
      else setRows(json.data ?? []);
    } catch {
      setLoadError('Network error.');
    }
  }

  async function confirm(reference: string) {
    setBusyRef(reference);
    setResult(null);
    try {
      const res = await fetch('/api/owner/confirm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, reference }),
      });
      const json = await res.json();
      if (!res.ok) {
        setResult({ ref: reference, msg: json.error || 'Confirm failed.', ok: false });
      } else {
        setResult({
          ref: reference,
          msg: json.emailed
            ? 'Confirmed — contract emailed to the investor.'
            : `Confirmed in ledger — ${json.mailError || 'contract not emailed'}.`,
          ok: true,
        });
        load();
      }
    } catch {
      setResult({ ref: reference, msg: 'Network error.', ok: false });
    } finally {
      setBusyRef('');
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <div className="text-[10px] font-mono-label uppercase tracking-[0.2em] text-iris mb-4">
        open-share participations — payment confirmations
      </div>
      <div className="rounded-lg border border-[#292d30] bg-[#0a0a0c] divide-y divide-[#1a1d20] overflow-hidden">
        {loadError && <div className="px-5 py-4 text-xs text-[#ff9592]">{loadError}</div>}
        {rows !== null && rows.length === 0 && (
          <div className="px-5 py-4 text-xs text-[#6e727a]">No participations registered yet.</div>
        )}
        {(rows ?? []).map((r) => (
          <div key={r.reference} className="px-5 py-4 space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
              <span className="text-sm text-white sm:w-56 flex-shrink-0">{r.investorName}</span>
              <span
                className={`text-[10px] font-mono-label px-2 py-0.5 rounded-full border w-fit ${txStatusColor(r.status)}`}
              >
                {r.status}
              </span>
              <span className="text-xs font-mono-label text-iris sm:w-20 flex-shrink-0">
                ${r.amountUsd}
              </span>
              <span className="text-[11px] text-[#a1a4a5] flex-1">
                {r.productLabel}
                {r.sharePct != null && ` · ≈${r.sharePct}%`}
              </span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-[10px] font-mono-label text-[#6e727a]">
              <span className="truncate">ref {r.reference}</span>
              <span>→ {r.payoutPaypalEmail}</span>
              <span className="flex-1" />
              {r.status === 'pending' && (
                <button
                  onClick={() => confirm(r.reference)}
                  disabled={busyRef === r.reference}
                  className="btn-white-pill !px-4 !py-1.5 text-[10px] disabled:opacity-50 w-fit"
                >
                  {busyRef === r.reference ? 'Confirming…' : 'Confirm payment → issue contract'}
                </button>
              )}
            </div>
            {result?.ref === r.reference && (
              <div className={`text-[11px] ${result.ok ? 'text-[#3ad389]' : 'text-[#ff9592]'}`}>
                {result.msg}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function OwnerPage() {
  const [code, setCode] = useState('');
  const [data, setData] = useState<OwnerPayload | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function unlock(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/owner', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || 'Access denied.');
      } else {
        setData(json);
      }
    } catch {
      setError('Network error — could not reach the console.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="fixed inset-0 spotlight-halo opacity-20 pointer-events-none" />

      <nav className="z-10 border-b border-[#292d30] bg-black/80 backdrop-blur-xl sticky top-0">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <a
            href="/"
            className="flex items-center gap-2.5 text-sm font-semibold text-white hover:text-iris transition-colors"
          >
            <span className="w-7 h-7 rounded-lg border border-[#292d30] bg-[#0a0a0c] flex items-center justify-center text-xs font-bold">
              D
            </span>
            DevProFlow
            <span className="text-[10px] font-mono-label text-[#464a4d] border border-[#292d30] rounded-full px-2 py-0.5">
              owner.console
            </span>
          </a>
          <a href="/invest" className="text-xs text-[#a1a4a5] hover:text-white transition-colors">
            Investor pages →
          </a>
        </div>
      </nav>

      {!data ? (
        <section className="relative z-10 max-w-md mx-auto px-4 sm:px-6 pt-32 pb-24">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#292d30] bg-[#0a0a0c] text-xs text-[#a1a4a5] mb-6">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-iris" />
              <span className="font-mono-label">restricted</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-serif-display tracking-tight text-[#fcfdff] mb-3">
              Owner <span className="text-iris">Console</span>
            </h1>
            <p className="text-xs text-[#6e727a] leading-relaxed">
              Portfolio briefing for the owner — valuations, readiness and the open-share pipeline.
              Access is validated server-side; content is never shipped to the browser unlocked.
            </p>
          </div>
          <form
            onSubmit={unlock}
            className="rounded-lg border border-[#292d30] bg-[#0a0a0c] p-6 space-y-4"
          >
            <label className="block text-[10px] font-mono-label uppercase tracking-[0.2em] text-[#6e727a]">
              Access code
            </label>
            <input
              type="password"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              autoComplete="off"
              className="w-full rounded-md border border-[#292d30] bg-black px-3 py-2.5 text-sm text-white outline-none focus:border-[#9281f7]/50 transition-colors"
              placeholder="••••••••••••"
            />
            {error && <div className="text-xs text-[#ff9592]">{error}</div>}
            <button
              type="submit"
              disabled={loading || !code}
              className="btn-white-pill w-full !py-2.5 text-xs disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Verifying…' : 'Unlock console'}
            </button>
            <p className="text-[10px] font-mono-label text-[#464a4d] text-center">
              Set via DEVPROFLOW_LANDING_OWNER_ACCESS_CODE on the deployment env.
            </p>
          </form>
        </section>
      ) : (
        <section className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-16 space-y-14">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#1f4d38] bg-[#0a0f0c] text-xs text-[#3ad389] mb-6">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#3ad389] animate-pulse" />
              <span className="font-mono-label">unlocked · owner session</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-serif-display tracking-tight text-[#fcfdff] mb-3">
              Portfolio <span className="text-iris">Briefing</span>
            </h1>
            <p className="text-xs text-[#6e727a]">{data.note}</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {data.snapshot.map((s) => (
              <div
                key={s.label}
                className="rounded-lg border border-[#292d30] bg-[#0a0a0c] p-4 text-center"
              >
                <div className="text-lg sm:text-xl font-bold text-white">{s.value}</div>
                <div className="text-[10px] text-[#6e727a] mt-1 leading-snug">{s.label}</div>
              </div>
            ))}
          </div>

          <ParticipationsPanel code={code} />

          {data.tiers.map((tier) => (
            <div key={tier.tier}>
              <div className="text-[10px] font-mono-label uppercase tracking-[0.2em] text-iris mb-4">
                {tier.tier}
              </div>
              <div className="rounded-lg border border-[#292d30] bg-[#0a0a0c] divide-y divide-[#1a1d20] overflow-hidden">
                {tier.items.map((item) => (
                  <div
                    key={item.product}
                    className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 px-5 py-3.5"
                  >
                    <span className="text-sm text-white sm:w-64 flex-shrink-0">{item.product}</span>
                    <span
                      className={`text-[10px] font-mono-label px-2 py-0.5 rounded-full border w-fit ${statusColor(item.status)}`}
                    >
                      {item.status}
                    </span>
                    <span className="text-xs font-mono-label text-iris sm:w-24 flex-shrink-0">
                      {item.band}
                    </span>
                    <span className="text-[11px] text-[#6e727a] flex-1">{item.note}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div>
            <div className="text-[10px] font-mono-label uppercase tracking-[0.2em] text-iris mb-4">
              open-share pipeline — next actions
            </div>
            <div className="rounded-lg border border-[#292d30] bg-[#0a0a0c] p-6">
              <ul className="space-y-3">
                {data.open_share_checklist.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-xs text-[#a1a4a5]">
                    <span className="mt-0.5 text-[10px] font-mono-label text-[#464a4d]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <div className="text-[10px] font-mono-label uppercase tracking-[0.2em] text-iris mb-4">
              internal references
            </div>
            <div className="rounded-lg border border-[#292d30] bg-[#0a0a0c] p-6">
              <ul className="space-y-2">
                {data.references.map((r) => (
                  <li key={r} className="text-[11px] font-mono-label text-[#6e727a]">
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <button
            onClick={() => {
              setData(null);
              setCode('');
            }}
            className="btn-ghost text-xs"
          >
            Lock console
          </button>
        </section>
      )}
    </main>
  );
}
