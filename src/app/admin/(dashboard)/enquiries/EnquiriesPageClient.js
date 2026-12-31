'use client'

import { useEffect, useRef, useState } from 'react'
import { ENQUIRY_TYPES } from './enquiryTypes'
import { DELIVERY_DETAIL_KEYS } from './deliveryState'
import { DeliveryBadge, DeliveryDetail } from './DeliveryStatus'
import adminStyle from '../../content/content-admin.module.css'
import style from './enquiries.module.css'

function formatValue(value) {
  if (value === null || value === undefined || value === '') return '—'
  if (value instanceof Date) return new Date(value).toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })
  if (typeof value === 'object') {
    const entries = Object.entries(value)
    return entries.length > 0 ? entries.map(([key, entry]) => `${key}: ${entry}`).join(' | ') : '—'
  }
  return String(value)
}

const DEVICE_LABELS = { desktop: 'Desktop', mobile: 'Mobile', tablet: 'Tablet', unknown: 'Unknown' }
const URL_FIELD_KEYS = new Set(['pageUrl', 'referrerUrl'])

function isSafeLinkHref(value) {
  if (typeof value !== 'string' || !value) return false
  if (value.startsWith('/') && !value.startsWith('//')) return true
  try {
    const parsed = new URL(value)
    return parsed.protocol === 'http:' || parsed.protocol === 'https:'
  } catch {
    return false
  }
}

// Renders device/source/URL tracking fields with their own fallback text and
// link handling; falls back to formatValue for every other field so existing
// columns keep their current display.
function formatFieldValue(key, value) {
  if (key === 'deviceType') return value ? DEVICE_LABELS[value] || 'Not Available' : 'Not Available'
  if (key === 'source' || URL_FIELD_KEYS.has(key)) {
    if (!value) return 'Not Available'
    if (URL_FIELD_KEYS.has(key) && isSafeLinkHref(value)) {
      return (
        <a href={value} target="_blank" rel="noopener noreferrer">
          {value}
        </a>
      )
    }
    return String(value)
  }
  return formatValue(value)
}

const DELIVERY_FILTER_OPTIONS = [
  ['', 'All'],
  ['pending', 'Pending'],
  ['processing', 'Processing'],
  ['sent', 'Sent / Synced'],
  ['failed', 'Failed'],
  ['not_recorded', 'Not Recorded'],
]

function DetailModal({ typeConfig, enquiry, onClose, onUpdated, readOnly }) {
  const dateFields = new Set(['createdAt', ...(typeConfig.dateFields || [])])

  return (
    <div className={style.overlay} onClick={onClose}>
      <div className={style.modal} onClick={(event) => event.stopPropagation()}>
        <div className={style.modalTitle}>{typeConfig.label} — #{enquiry.id}</div>

        {typeConfig.detailFields.filter(([key]) => !DELIVERY_DETAIL_KEYS.has(key)).map(([key, label]) => (
          <div className={style.detailRow} key={key}>
            <div className={style.detailLabel}>{label}</div>
            <div className={style.detailValue}>
              {dateFields.has(key) && enquiry[key] ? formatValue(new Date(enquiry[key])) : formatFieldValue(key, enquiry[key])}
            </div>
          </div>
        ))}

        <DeliveryDetail
          typeKey={typeConfig.key}
          enquiry={enquiry}
          channel="email"
          applicable={typeConfig.emailTracking}
          onUpdated={onUpdated}
          readOnly={readOnly}
        />
        <DeliveryDetail
          typeKey={typeConfig.key}
          enquiry={enquiry}
          channel="zoho"
          applicable={typeConfig.zohoTracking}
          onUpdated={onUpdated}
          readOnly={readOnly}
        />

        {typeConfig.hasResume && (
          <div className={style.detailRow}>
            <div className={style.detailLabel}>Resume</div>
            <div className={style.detailValue}>
              {enquiry.resumePath ? (
                <a href={`/api/admin/career-enquiries/${enquiry.id}/resume`} target="_blank" rel="noopener noreferrer">
                  Download Resume
                </a>
              ) : (
                '—'
              )}
            </div>
          </div>
        )}

        {typeConfig.hasAttachment && (
          <div className={style.detailRow}>
            <div className={style.detailLabel}>Medical Reports</div>
            <div className={style.detailValue}>
              {enquiry.attachmentPath ? (
                <a href={`/api/admin/website-enquiries/${enquiry.id}/attachment`} target="_blank" rel="noopener noreferrer">
                  {enquiry.attachmentOriginalName || 'Download'}
                </a>
              ) : (
                '—'
              )}
            </div>
          </div>
        )}

        {typeConfig.hasReports && (
          <div className={style.detailRow}>
            <div className={style.detailLabel}>Reports</div>
            <div className={style.detailValue}>
              {enquiry.reportFiles?.length > 0 ? (
                enquiry.reportFiles.map((file) => (
                  <div key={file.id}>
                    <a
                      href={`/api/admin/appointment-enquiries/${enquiry.id}/report/${file.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {file.originalName}
                    </a>
                  </div>
                ))
              ) : (
                '—'
              )}
            </div>
          </div>
        )}

        <button type="button" className={style.closeButton} onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  )
}

const SEARCH_DEBOUNCE_MS = 250

function triggerFileDownload(blob, filename) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}

export default function EnquiriesPageClient({ initialResults, readOnly }) {
  const [activeType, setActiveType] = useState(ENQUIRY_TYPES[0].key)
  const [results, setResults] = useState(initialResults)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [detailEnquiry, setDetailEnquiry] = useState(null)
  const [search, setSearch] = useState('')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [emailFilter, setEmailFilter] = useState('')
  const [zohoFilter, setZohoFilter] = useState('')
  const [exporting, setExporting] = useState(false)
  const [reportDateFrom, setReportDateFrom] = useState('')
  const [reportDateTo, setReportDateTo] = useState('')
  const [reportLoading, setReportLoading] = useState(false)
  const [reportError, setReportError] = useState('')

  const activeTypeConfig = ENQUIRY_TYPES.find((t) => t.key === activeType)
  const activeResult = results[activeType]
  const hasActiveFilters = Boolean(search || dateFrom || dateTo || emailFilter || zohoFilter)
  const filters = { search, dateFrom, dateTo, emailStatus: emailFilter, zohoStatus: zohoFilter }

  const loadPage = async (type, page, filters = {}) => {
    setLoading(true)
    setError('')

    try {
      const params = new URLSearchParams({ page: String(page) })
      if (filters.search) params.set('search', filters.search)
      if (filters.dateFrom) params.set('dateFrom', filters.dateFrom)
      if (filters.dateTo) params.set('dateTo', filters.dateTo)
      if (filters.emailStatus) params.set('emailStatus', filters.emailStatus)
      if (filters.zohoStatus) params.set('zohoStatus', filters.zohoStatus)
      const res = await fetch(`/api/admin/enquiries/${type}?${params.toString()}`)
      if (!res.ok) throw new Error('Could not load enquiries')
      const data = await res.json()
      setResults((prev) => ({ ...prev, [type]: data }))
    } catch {
      setError('Could not load enquiries. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleTypeChange = (type) => {
    setActiveType(type)
    setSearch('')
    setDateFrom('')
    setDateTo('')
    setEmailFilter('')
    setZohoFilter('')
  }

  const handleClearFilters = () => {
    setSearch('')
    setDateFrom('')
    setDateTo('')
    setEmailFilter('')
    setZohoFilter('')
  }

  const handleEnquiryUpdated = (updated) => {
    setDetailEnquiry(updated)
    setResults((prev) => {
      const current = prev[activeType]
      if (!current) return prev
      return {
        ...prev,
        [activeType]: { ...current, items: current.items.map((item) => (item.id === updated.id ? updated : item)) },
      }
    })
  }

  const isFirstRender = useRef(true)
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }

    const timer = setTimeout(() => {
      loadPage(activeType, 1, { search, dateFrom, dateTo, emailStatus: emailFilter, zohoStatus: zohoFilter })
    }, SEARCH_DEBOUNCE_MS)

    return () => clearTimeout(timer)
  }, [activeType, search, dateFrom, dateTo, emailFilter, zohoFilter])

  const handleExportCsv = async () => {
    setExporting(true)
    setError('')
    try {
      const params = new URLSearchParams()
      if (search) params.set('search', search)
      if (dateFrom) params.set('dateFrom', dateFrom)
      if (dateTo) params.set('dateTo', dateTo)
      if (emailFilter) params.set('emailStatus', emailFilter)
      if (zohoFilter) params.set('zohoStatus', zohoFilter)
      const res = await fetch(`/api/admin/enquiries/${activeType}/export?${params.toString()}`)
      if (!res.ok) throw new Error('Export failed')
      const blob = await res.blob()
      const disposition = res.headers.get('Content-Disposition') || ''
      const match = disposition.match(/filename="([^"]+)"/)
      triggerFileDownload(blob, match ? match[1] : `${activeType}-enquiries.csv`)
    } catch {
      setError('Could not export CSV. Please try again.')
    } finally {
      setExporting(false)
    }
  }

  const handleDownloadReport = async () => {
    setReportLoading(true)
    setReportError('')
    try {
      const params = new URLSearchParams()
      if (reportDateFrom) params.set('dateFrom', reportDateFrom)
      if (reportDateTo) params.set('dateTo', reportDateTo)
      const res = await fetch(`/api/admin/enquiries/report?${params.toString()}`)
      if (!res.ok) throw new Error('Report generation failed')
      const blob = await res.blob()
      const disposition = res.headers.get('Content-Disposition') || ''
      const match = disposition.match(/filename="([^"]+)"/)
      triggerFileDownload(blob, match ? match[1] : 'enquiry-overview-report.pdf')
    } catch {
      setReportError('Could not generate the report. Please try again.')
    } finally {
      setReportLoading(false)
    }
  }

  return (
    <>
      <div className={style.reportBar}>
        <div className={style.filterField}>
          <span className={style.filterLabel}>Report From</span>
          <input type="date" className={adminStyle.input} value={reportDateFrom} onChange={(e) => setReportDateFrom(e.target.value)} />
        </div>
        <div className={style.filterField}>
          <span className={style.filterLabel}>Report To</span>
          <input type="date" className={adminStyle.input} value={reportDateTo} onChange={(e) => setReportDateTo(e.target.value)} />
        </div>
        <button type="button" className={adminStyle.primaryButton} onClick={handleDownloadReport} disabled={reportLoading}>
          {reportLoading ? 'Generating…' : 'Download Report'}
        </button>
        {(reportDateFrom || reportDateTo) && (
          <button
            type="button"
            className={adminStyle.secondaryButton}
            onClick={() => {
              setReportDateFrom('')
              setReportDateTo('')
            }}
          >
            Clear Dates
          </button>
        )}
        {reportError && <span className={style.filterError}>{reportError}</span>}
      </div>

      <div className={style.tabs}>
        {ENQUIRY_TYPES.map((type) => (
          <button
            key={type.key}
            type="button"
            className={`${style.tabButton} ${activeType === type.key ? style.tabButtonActive : ''}`}
            onClick={() => handleTypeChange(type.key)}
          >
            {type.label}
          </button>
        ))}
      </div>

      <div className={style.filterBar}>
        <div className={style.filterField}>
          <span className={style.filterLabel}>Search</span>
          <input
            type="text"
            className={adminStyle.searchInput}
            placeholder={activeTypeConfig.searchPlaceholder || 'Search by name, email, phone, or country...'}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className={style.filterField}>
          <span className={style.filterLabel}>From</span>
          <input type="date" className={adminStyle.input} value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} />
        </div>
        <div className={style.filterField}>
          <span className={style.filterLabel}>To</span>
          <input type="date" className={adminStyle.input} value={dateTo} onChange={(e) => setDateTo(e.target.value)} />
        </div>
        {activeTypeConfig.emailTracking && (
          <div className={style.filterField}>
            <span className={style.filterLabel}>Email Status</span>
            <select className={adminStyle.input} value={emailFilter} onChange={(e) => setEmailFilter(e.target.value)}>
              {DELIVERY_FILTER_OPTIONS.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        )}
        {activeTypeConfig.zohoTracking && (
          <div className={style.filterField}>
            <span className={style.filterLabel}>Zoho Status</span>
            <select className={adminStyle.input} value={zohoFilter} onChange={(e) => setZohoFilter(e.target.value)}>
              {DELIVERY_FILTER_OPTIONS.map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        )}
        {hasActiveFilters && (
          <button type="button" className={adminStyle.secondaryButton} onClick={handleClearFilters}>
            Clear Search
          </button>
        )}
        <button type="button" className={adminStyle.primaryButton} onClick={handleExportCsv} disabled={exporting}>
          {exporting ? 'Exporting…' : 'Export CSV'}
        </button>
      </div>

      <div className={adminStyle.card}>
        <table className={adminStyle.table}>
          <thead>
            <tr>
              {activeTypeConfig.columns.map((col) => (
                <th key={col.key}>{col.label}</th>
              ))}
              <th>Email</th>
              <th>Zoho CRM</th>
              <th>Submitted At</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {error && (
              <tr className={adminStyle.errorRow}>
                <td colSpan={activeTypeConfig.columns.length + 4}>{error}</td>
              </tr>
            )}

            {!error && loading && (
              <tr className={adminStyle.stateRow}>
                <td colSpan={activeTypeConfig.columns.length + 4}>Loading…</td>
              </tr>
            )}

            {!error && !loading && activeResult.items.length === 0 && (
              <tr className={adminStyle.stateRow}>
                <td colSpan={activeTypeConfig.columns.length + 4}>No enquiries found.</td>
              </tr>
            )}

            {!error &&
              !loading &&
              activeResult.items.map((enquiry) => (
                <tr key={enquiry.id}>
                  {activeTypeConfig.columns.map((col) => (
                    <td key={col.key}>{col.render ? col.render(enquiry) : formatFieldValue(col.key, enquiry[col.key])}</td>
                  ))}
                  <td>
                    <DeliveryBadge enquiry={enquiry} channel="email" applicable={activeTypeConfig.emailTracking} />
                  </td>
                  <td>
                    <DeliveryBadge enquiry={enquiry} channel="zoho" applicable={activeTypeConfig.zohoTracking} />
                  </td>
                  <td>{new Date(enquiry.createdAt).toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })}</td>
                  <td>
                    <button type="button" className={adminStyle.secondaryButton} onClick={() => setDetailEnquiry(enquiry)}>
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>

        {activeResult.totalPages > 1 && (
          <div className={adminStyle.pagination}>
            <button
              type="button"
              disabled={activeResult.page <= 1}
              onClick={() => loadPage(activeType, activeResult.page - 1, filters)}
            >
              Prev
            </button>
            <span className={adminStyle.pageInfo}>
              Page {activeResult.page} of {activeResult.totalPages}
            </span>
            <button
              type="button"
              disabled={activeResult.page >= activeResult.totalPages}
              onClick={() => loadPage(activeType, activeResult.page + 1, filters)}
            >
              Next
            </button>
          </div>
        )}
      </div>

      {detailEnquiry && (
        <DetailModal
          typeConfig={activeTypeConfig}
          enquiry={detailEnquiry}
          onClose={() => setDetailEnquiry(null)}
          onUpdated={handleEnquiryUpdated}
          readOnly={readOnly}
        />
      )}
    </>
  )
}
