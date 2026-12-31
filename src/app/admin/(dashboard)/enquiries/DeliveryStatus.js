'use client'

import { useState } from 'react'
import { getDeliveryState } from './deliveryState'
import adminStyle from '../../content/content-admin.module.css'
import style from './enquiries.module.css'

const CHANNEL_LABELS = { email: 'Email', zoho: 'Zoho CRM' }

function formatDate(date) {
  return date ? date.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }) : '—'
}

export function DeliveryBadge({ enquiry, channel, applicable }) {
  const state = getDeliveryState(enquiry, channel, applicable)
  return <span className={`${style.badge} ${style[`badge_${state.key}`] || ''}`}>{state.label}</span>
}

export function DeliveryDetail({ typeKey, enquiry, channel, applicable, onUpdated, readOnly }) {
  const [retrying, setRetrying] = useState(false)
  const [message, setMessage] = useState('')
  const state = getDeliveryState(enquiry, channel, applicable)

  const handleRetry = async () => {
    setRetrying(true)
    setMessage('')
    try {
      const res = await fetch(`/api/admin/enquiries/${typeKey}/${enquiry.id}/retry`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ channel }),
      })
      const data = await res.json().catch(() => ({}))
      if (data.enquiry) onUpdated(data.enquiry)
      if (!res.ok) setMessage(data.error || 'Retry could not be started.')
      else setMessage(data.delivered ? 'Delivered successfully.' : 'Retry attempted but delivery failed.')
    } catch {
      setMessage('Retry could not be started. Please try again.')
    } finally {
      setRetrying(false)
    }
  }

  return (
    <div className={style.detailRow}>
      <div className={style.detailLabel}>{CHANNEL_LABELS[channel]} Status</div>
      <div className={style.detailValue}>
        <DeliveryBadge enquiry={enquiry} channel={channel} applicable={applicable} />
        {state.key !== 'not_applicable' && (
          <dl className={style.deliveryMeta}>
            <dt>Attempts</dt>
            <dd>{state.historical && !state.attempts ? 'Not Recorded' : state.attempts}</dd>
            <dt>Last Attempt</dt>
            <dd>{state.historical ? 'Not Recorded' : formatDate(state.lastAttemptAt)}</dd>
            <dt>{channel === 'zoho' ? 'Synced At' : 'Sent At'}</dt>
            <dd>{formatDate(state.completedAt)}</dd>
            {channel === 'zoho' && (
              <>
                <dt>Zoho Record ID</dt>
                <dd>{state.recordId || '—'}</dd>
              </>
            )}
            {state.error && (
              <>
                <dt>Error</dt>
                <dd>{state.error}</dd>
              </>
            )}
          </dl>
        )}
        {state.historical && state.key !== 'not_applicable' && (
          <p className={style.deliveryNote}>Submitted before delivery tracking was introduced. Not retried automatically.</p>
        )}
        {state.retryable && !readOnly && (
          <button type="button" className={adminStyle.secondaryButton} onClick={handleRetry} disabled={retrying}>
            {retrying ? 'Retrying…' : `Retry ${CHANNEL_LABELS[channel]}`}
          </button>
        )}
        {message && (
          <p className={style.deliveryNote} role="status">
            {message}
          </p>
        )}
      </div>
    </div>
  )
}
