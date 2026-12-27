'use client'

import { useEffect, useRef, useState } from 'react'
import style from './TurnstileCaptcha.module.css'
import { HONEYPOT_FIELD } from '@/lib/form-protection-fields'

const SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
const COMPACT_BREAKPOINT = 300
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || ''

let scriptPromise = null

function loadTurnstile() {
  if (window.turnstile) return Promise.resolve(window.turnstile)
  if (scriptPromise) return scriptPromise

  scriptPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector('script[data-turnstile-loader]')
    const script = existing || document.createElement('script')

    script.addEventListener(
      'load',
      () => (window.turnstile ? resolve(window.turnstile) : reject(new Error('unavailable'))),
      { once: true }
    )
    script.addEventListener(
      'error',
      () => {
        scriptPromise = null
        script.remove()
        reject(new Error('unavailable'))
      },
      { once: true }
    )

    if (!existing) {
      script.src = SCRIPT_SRC
      script.async = true
      script.defer = true
      script.dataset.turnstileLoader = 'true'
      document.head.appendChild(script)
    }
  })

  return scriptPromise
}

const MESSAGES = {
  loading: 'Loading security check…',
  ready: '',
  verified: 'Security check complete.',
  expired: 'Security check expired. Refreshing…',
  error: 'The security check could not be completed. Please retry.',
  unavailable: 'The security check is unavailable right now. Please try again later.',
}

export default function TurnstileCaptcha({
  action,
  active,
  awaiting = false,
  resetSignal = 0,
  honeypotRef,
  onToken,
  disabled = false,
  theme = 'light',
}) {
  const containerRef = useRef(null)
  const widgetIdRef = useRef(null)
  const onTokenRef = useRef(onToken)
  const lastResetRef = useRef(resetSignal)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    onTokenRef.current = onToken
  }, [onToken])

  useEffect(() => {
    if (!active || disabled || !SITE_KEY) return undefined

    let cancelled = false

    loadTurnstile()
      .then((turnstile) => {
        if (cancelled || !containerRef.current || widgetIdRef.current !== null) return
        const width = containerRef.current.offsetWidth
        widgetIdRef.current = turnstile.render(containerRef.current, {
          sitekey: SITE_KEY,
          action,
          theme,
          appearance: 'always',
          size: width && width < COMPACT_BREAKPOINT ? 'compact' : 'flexible',
          'refresh-expired': 'auto',
          'refresh-timeout': 'auto',
          retry: 'auto',
          'response-field': false,
          callback: (token) => {
            setStatus('verified')
            onTokenRef.current?.(token)
          },
          'expired-callback': () => {
            setStatus('expired')
            onTokenRef.current?.(null)
          },
          'timeout-callback': () => {
            setStatus('expired')
            onTokenRef.current?.(null)
          },
          'error-callback': () => {
            setStatus('error')
            onTokenRef.current?.(null)
            return true
          },
        })
        setStatus((current) => (current === 'loading' ? 'ready' : current))
      })
      .catch(() => {
        if (!cancelled) setStatus('unavailable')
      })

    return () => {
      cancelled = true
      if (widgetIdRef.current !== null && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current)
      }
      widgetIdRef.current = null
    }
  }, [active, disabled, action, theme])

  useEffect(() => {
    if (lastResetRef.current === resetSignal) return
    lastResetRef.current = resetSignal
    onTokenRef.current?.(null)
    if (widgetIdRef.current !== null && window.turnstile) {
      window.turnstile.reset(widgetIdRef.current)
      setStatus('ready')
    }
  }, [resetSignal])

  const handleRetry = () => {
    onTokenRef.current?.(null)
    if (widgetIdRef.current !== null && window.turnstile) {
      window.turnstile.reset(widgetIdRef.current)
      setStatus('ready')
    }
  }

  const currentStatus = SITE_KEY ? status : 'unavailable'
  const isProblem = currentStatus === 'error' || currentStatus === 'unavailable'
  const message =
    awaiting && currentStatus !== 'verified' && !isProblem ? 'Please complete the security check to continue.' : MESSAGES[currentStatus]

  return (
    <>
      <div className={style.honeypot} aria-hidden="true">
        <label>
          Leave this field empty
          <input ref={honeypotRef} type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      {active && !disabled && (
        <div className={style.captcha} data-status={currentStatus}>
          <div ref={containerRef} className={style.widget} />
          <p
            className={`${style.status} ${isProblem ? style.statusError : ''} ${currentStatus === 'verified' ? style.srOnly : ''}`}
            role={isProblem ? 'alert' : 'status'}
            aria-live={isProblem ? 'assertive' : 'polite'}
          >
            {message}
          </p>
          {currentStatus === 'error' && (
            <button type="button" className={style.retry} onClick={handleRetry}>
              Retry security check
            </button>
          )}
        </div>
      )}
    </>
  )
}
