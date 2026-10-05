'use client'

import { useCallback, useEffect, useState } from 'react'

const DISMISS_KEY = 'lumina-landscape-dismissed'

function isMobilePortrait(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  return (
    window.matchMedia('(pointer: coarse)').matches &&
    window.matchMedia('(orientation: portrait)').matches &&
    window.innerWidth < 1024
  )
}

interface LandscapeLockProps {
  /** Brand accent color for icon + CTA. Default: lumina emerald. */
  accent?: string
  title?: string
  subtitle?: string
}

/**
 * LandscapeLock — CANONICAL (packages/lumina-landscape-lock).
 * Prompts phone users to switch to landscape.
 *
 * Android: one tap on "Aktifkan Landscape" = user gesture →
 * requestFullscreen() + screen.orientation.lock('landscape').
 * iOS Safari does not support orientation.lock — falls back to a
 * manual-rotate prompt that auto-hides once the device is landscape.
 * "Lanjut portrait saja" dismisses for the session.
 *
 * Mount once in the app's ROOT layout. Zero dependencies.
 */
export default function LandscapeLock({
  accent = '#46ffa3',
  title = 'Aplikasi ini paling nyaman dalam mode landscape',
  subtitle = 'Rotate your phone for the best experience',
}: LandscapeLockProps) {
  const [show, setShow] = useState(false)
  const [manual, setManual] = useState(false)

  useEffect(() => {
    const evaluate = () => {
      setShow(isMobilePortrait() && sessionStorage.getItem(DISMISS_KEY) !== '1')
    }
    evaluate()
    window.addEventListener('resize', evaluate)
    window.screen?.orientation?.addEventListener?.('change', evaluate)
    return () => {
      window.removeEventListener('resize', evaluate)
      window.screen?.orientation?.removeEventListener?.('change', evaluate)
    }
  }, [])

  const activate = useCallback(async () => {
    try {
      if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen()
      }
      const orientation = window.screen.orientation as ScreenOrientation & {
        lock?: (orientation: string) => Promise<void>
      }
      if (!orientation.lock) throw new Error('unsupported')
      await orientation.lock('landscape')
      setManual(false)
    } catch {
      // iOS Safari / unsupported — show manual-rotate hint instead
      setManual(true)
    }
  }, [])

  const dismiss = () => {
    sessionStorage.setItem(DISMISS_KEY, '1')
    setShow(false)
  }

  if (!show) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Rotate to landscape"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(4, 10, 8, 0.94)',
        backdropFilter: 'blur(6px)',
        padding: 24,
        textAlign: 'center',
        fontFamily: 'inherit',
      }}
    >
      <div style={{ maxWidth: 320 }}>
        <svg
          width="72"
          height="72"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            margin: '0 auto 16px',
            color: accent,
            animation: 'lumina-rotate-hint 2.4s ease-in-out infinite',
            transformOrigin: 'center',
          }}
        >
          <rect x="7" y="3" width="10" height="18" rx="2" />
          <path d="M2.5 12a9.5 9.5 0 0 1 4-7.8" />
        </svg>
        <p
          style={{
            margin: '0 0 6px',
            fontSize: 15,
            fontWeight: 600,
            color: '#f4f4f5',
            lineHeight: 1.4,
          }}
        >
          {manual ? 'Putar HP kamu ke posisi landscape' : title}
        </p>
        <p style={{ margin: '0 0 20px', fontSize: 12, color: '#a1a1aa', lineHeight: 1.5 }}>
          {manual ? 'Rotate your phone to landscape to continue' : subtitle}
        </p>
        {!manual && (
          <button
            type="button"
            onClick={activate}
            style={{
              width: '100%',
              padding: '12px 20px',
              borderRadius: 10,
              border: 'none',
              background: accent,
              color: '#111',
              fontSize: 14,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Aktifkan Landscape
          </button>
        )}
        <button
          type="button"
          onClick={dismiss}
          style={{
            marginTop: 12,
            padding: '8px 12px',
            background: 'transparent',
            border: 'none',
            color: '#71717a',
            fontSize: 12,
            textDecoration: 'underline',
            cursor: 'pointer',
          }}
        >
          Lanjut portrait saja · Continue in portrait
        </button>
      </div>
      <style>{`@keyframes lumina-rotate-hint{0%,20%{transform:rotate(0deg)}60%,100%{transform:rotate(90deg)}}`}</style>
    </div>
  )
}
