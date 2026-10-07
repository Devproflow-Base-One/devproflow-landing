'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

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
 * requestFullscreen() + screen.orientation.lock('landscape'), then
 * exits fullscreen again so the page keeps native zoom/scroll/swipe —
 * the device is physically landscape at that point, so it stays
 * landscape on auto-rotate. If the device has auto-rotate OFF the
 * orientation snaps back to portrait on release; that snap-back is
 * detected and the lock is re-applied persistently (fullscreen stays,
 * the only mode where lock can hold). Either way, every later return
 * to portrait re-arms the prompt — the landscape forcing is kept
 * without turning the page into a prison.
 *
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
  // Snap-back handling: after we release fullscreen the device may flip
  // back to portrait (system auto-rotate off). One silent re-lock with
  // fullscreen kept solves it; the flag is cleared after the grace
  // window so later voluntary rotations see the normal prompt.
  const hardLockRef = useRef(false)
  const releaseTriedRef = useRef(false)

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
      if (hardLockRef.current) return
      releaseTriedRef.current = true
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {})
      }
      window.setTimeout(() => {
        releaseTriedRef.current = false
      }, 1500)
    } catch {
      // iOS Safari / unsupported — show manual-rotate hint instead
      setManual(true)
    }
  }, [])

  useEffect(() => {
    const evaluate = () => {
      const portrait = isMobilePortrait()
      const dismissed = sessionStorage.getItem(DISMISS_KEY) === '1'
      if (portrait && !dismissed && releaseTriedRef.current) {
        releaseTriedRef.current = false
        hardLockRef.current = true
        activate().catch(() => {})
        return
      }
      setShow(portrait && !dismissed)
    }
    evaluate()
    window.addEventListener('resize', evaluate)
    window.screen?.orientation?.addEventListener?.('change', evaluate)
    return () => {
      window.removeEventListener('resize', evaluate)
      window.screen?.orientation?.removeEventListener?.('change', evaluate)
    }
  }, [activate])

  const dismiss = () => {
    sessionStorage.setItem(DISMISS_KEY, '1')
    setShow(false)
    document.exitFullscreen?.().catch(() => {})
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
            margin: '0 0 4px',
            fontSize: 15,
            fontWeight: 700,
            color: '#e8f5ee',
            letterSpacing: '0.02em',
          }}
        >
          {title}
        </p>
        <p
          style={{
            margin: '0 0 20px',
            fontSize: 12,
            color: 'rgba(232, 245, 238, 0.55)',
          }}
        >
          {manual ? 'Putar perangkat kamu ke posisi landscape' : subtitle}
        </p>
        {!manual && (
          <button
            type="button"
            onClick={activate}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '12px 22px',
              borderRadius: 10,
              border: `1px solid ${accent}`,
              background: 'rgba(70, 255, 163, 0.12)',
              color: accent,
              fontSize: 14,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Aktifkan Landscape
          </button>
        )}
        <div>
          <button
            type="button"
            onClick={dismiss}
            style={{
              marginTop: 14,
              background: 'none',
              border: 'none',
              padding: 8,
              fontSize: 12,
              color: 'rgba(232, 245, 238, 0.45)',
              textDecoration: 'underline',
              cursor: 'pointer',
            }}
          >
            Lanjut portrait saja
          </button>
        </div>
      </div>
      <style>{`@keyframes lumina-rotate-hint{0%,100%{transform:rotate(0deg)}50%{transform:rotate(90deg)}}`}</style>
    </div>
  )
}
