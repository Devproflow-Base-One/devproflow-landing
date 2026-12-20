// components/kunang-mascot.tsx — maskot Kunang untuk devproflow-landing
// INSTALL: copy file ini ke components/, copy kunang-embed-bundle.js + three.min.js ke public/kunang/
'use client';
import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    KunangEmbed?: any;
  }
}

export default function KunangMascot({
  size = 300,
  bloom = true,
  className,
}: {
  size?: number;
  bloom?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let handle: any = null;
    let tries = 0;
    let cancelled = false;
    const tryMount = () => {
      if (cancelled || !ref.current) return;
      // gate ganda: bundle DAN three.min.js harus sudah termuat — lazyOnload tidak
      // menjamin keduanya selesai sebelum efek React jalan (race terbukti live:
      // mount melempar 'three.min.js belum dimuat' dan retry mati). try/catch +
      // jadwal ulang berapapun hasilnya selama handle belum terbentuk.
      if (!handle && window.KunangEmbed && (window as any).THREE) {
        try {
          handle = window.KunangEmbed.mount({ el: ref.current, size, bloom, interactive: true });
        } catch {
          handle = null;
        }
      }
      if (!handle && tries++ < 75) {
        setTimeout(tryMount, 200);
      }
    };
    tryMount();
    return () => {
      cancelled = true;
      try {
        handle?.destroy?.();
      } catch {
        // destroy best-effort — canvas mungkin sudah dilepas React
      }
    };
  }, [size, bloom]);
  return (
    <div
      ref={ref}
      className={className}
      style={{ width: size, height: size }}
      aria-label="Kunang, maskot Lumina"
      role="img"
    />
  );
}
