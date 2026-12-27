export const DELIVERY_STALE_PROCESSING_MS = 10 * 60 * 1000

export const DELIVERY_FILTER_VALUES = ['pending', 'processing', 'sent', 'failed', 'not_recorded']

const CHANNEL_FIELDS = {
  email: {
    status: 'emailStatus',
    attempts: 'emailAttempts',
    lastAttemptAt: 'emailLastAttemptAt',
    completedAt: 'emailSentAt',
    error: 'emailError',
  },
  zoho: {
    status: 'zohoStatus',
    attempts: 'zohoAttempts',
    lastAttemptAt: 'zohoLastAttemptAt',
    completedAt: 'zohoSyncedAt',
    error: 'zohoError',
    recordId: 'zohoRecordId',
  },
}

const SENT_LABELS = { email: 'Sent', zoho: 'Synced' }

export const DELIVERY_DETAIL_KEYS = new Set(Object.values(CHANNEL_FIELDS).flatMap((fields) => Object.values(fields)))

const RECORDED_HISTORICAL = new Set(['sent', 'failed', 'partial'])

export function getDeliveryState(enquiry, channel, applicable) {
  if (!applicable) return { key: 'not_applicable', label: 'Not Applicable', retryable: false }

  const fields = CHANNEL_FIELDS[channel]
  const status = enquiry[fields.status] || null
  const lastAttemptAt = enquiry[fields.lastAttemptAt] ? new Date(enquiry[fields.lastAttemptAt]) : null
  const historical = !enquiry.submissionKey && !lastAttemptAt
  const base = {
    historical,
    attempts: enquiry[fields.attempts] ?? 0,
    lastAttemptAt,
    completedAt: enquiry[fields.completedAt] ? new Date(enquiry[fields.completedAt]) : null,
    error: enquiry[fields.error] || '',
    recordId: fields.recordId ? enquiry[fields.recordId] || '' : '',
  }

  if (historical && !RECORDED_HISTORICAL.has(status)) {
    return { ...base, key: 'not_recorded', label: 'Not Recorded', retryable: false }
  }

  const staleProcessing =
    status === 'processing' && lastAttemptAt && lastAttemptAt.getTime() < Date.now() - DELIVERY_STALE_PROCESSING_MS

  const labels = {
    pending: 'Pending',
    processing: 'Processing',
    sent: SENT_LABELS[channel],
    failed: 'Failed',
    partial: 'Partially Sent',
  }

  return {
    ...base,
    key: status === 'partial' ? 'failed' : labels[status] ? status : 'pending',
    label: labels[status] || 'Pending',
    retryable: !historical && (status === 'failed' || Boolean(staleProcessing)),
  }
}
