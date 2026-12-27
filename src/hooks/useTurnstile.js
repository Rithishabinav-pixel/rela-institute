'use client'

import { useCallback, useMemo, useRef, useState } from 'react'
import { HONEYPOT_FIELD, CAPTCHA_TOKEN_FIELD, SUBMISSION_KEY_FIELD } from '@/lib/form-protection-fields'

function createSubmissionKey() {
  const cryptoApi = typeof window !== 'undefined' ? window.crypto : null
  if (cryptoApi?.randomUUID) return cryptoApi.randomUUID()

  const bytes = new Uint8Array(16)
  cryptoApi.getRandomValues(bytes)
  bytes[6] = (bytes[6] & 0x0f) | 0x40
  bytes[8] = (bytes[8] & 0x3f) | 0x80
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('')
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`
}

function resumeSubmission(form) {
  if (!form || !form.isConnected) return
  if (typeof form.requestSubmit === 'function') form.requestSubmit()
  else form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))
}

export default function useTurnstile(action) {
  const [active, setActive] = useState(false)
  const [awaiting, setAwaiting] = useState(false)
  const [resetSignal, setResetSignal] = useState(0)
  const tokenRef = useRef(null)
  const pendingFormRef = useRef(null)
  const submissionKeyRef = useRef(null)
  const honeypotRef = useRef(null)

  const activate = useCallback(() => {
    setActive(true)
  }, [])

  const handleToken = useCallback((token) => {
    tokenRef.current = token || null
    if (!token) return
    setAwaiting(false)
    const pendingForm = pendingFormRef.current
    pendingFormRef.current = null
    if (pendingForm) resumeSubmission(pendingForm)
  }, [])

  const requireToken = useCallback((form) => {
    if (tokenRef.current) return tokenRef.current
    pendingFormRef.current = form || null
    setActive(true)
    setAwaiting(true)
    return null
  }, [])

  const protectionFields = useCallback((token) => {
    if (!submissionKeyRef.current) submissionKeyRef.current = createSubmissionKey()
    return {
      [CAPTCHA_TOKEN_FIELD]: token,
      [SUBMISSION_KEY_FIELD]: submissionKeyRef.current,
      [HONEYPOT_FIELD]: honeypotRef.current?.value || '',
    }
  }, [])

  const appendProtectionFields = useCallback(
    (formData, token) => {
      for (const [key, value] of Object.entries(protectionFields(token))) formData.set(key, value)
      return formData
    },
    [protectionFields]
  )

  const resetCaptcha = useCallback(() => {
    tokenRef.current = null
    pendingFormRef.current = null
    setResetSignal((value) => value + 1)
  }, [])

  const completeSubmission = useCallback(() => {
    tokenRef.current = null
    pendingFormRef.current = null
    submissionKeyRef.current = null
    setAwaiting(false)
    setResetSignal((value) => value + 1)
  }, [])

  const formProps = useMemo(
    () => ({ onFocusCapture: activate, onInputCapture: activate, onChangeCapture: activate }),
    [activate]
  )

  const captchaProps = useMemo(
    () => ({ action, active, awaiting, resetSignal, honeypotRef, onToken: handleToken }),
    [action, active, awaiting, resetSignal, handleToken]
  )

  return { formProps, captchaProps, requireToken, protectionFields, appendProtectionFields, resetCaptcha, completeSubmission }
}
