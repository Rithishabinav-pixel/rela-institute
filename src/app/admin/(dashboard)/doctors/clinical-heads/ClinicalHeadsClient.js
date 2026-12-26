'use client'

import { useMemo, useState } from 'react'
import SearchableSelect from '../../../SearchableSelect'
import style from '../doctors.module.css'
import accordionStyle from './clinical-heads.module.css'

function DepartmentClinicalHeads({ department, doctorNames, hidden }) {
  const [open, setOpen] = useState(false)
  const [savedIds, setSavedIds] = useState(department.clinicalHeadIds)
  const [ids, setIds] = useState(department.clinicalHeadIds)
  const [pendingId, setPendingId] = useState(null)
  const [dragId, setDragId] = useState(null)
  const [overId, setOverId] = useState(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const dirty = ids.join(',') !== savedIds.join(',')

  const options = useMemo(
    () =>
      department.doctorIds
        .filter((id) => !ids.includes(id))
        .map((id) => ({ id, name: doctorNames.get(id) ?? '' })),
    [department.doctorIds, ids, doctorNames]
  )

  const changeIds = (next) => {
    setIds(next)
    setMessage('')
    setError('')
  }

  const handleAdd = () => {
    if (pendingId == null || ids.includes(pendingId)) return
    changeIds([...ids, pendingId])
    setPendingId(null)
  }

  const handleRemove = (id) => {
    changeIds(ids.filter((existingId) => existingId !== id))
  }

  const reorder = (fromId, toId) => {
    if (fromId == null || toId == null || fromId === toId) return
    const next = [...ids]
    const fromIndex = next.indexOf(fromId)
    const toIndex = next.indexOf(toId)
    if (fromIndex === -1 || toIndex === -1) return
    const [moved] = next.splice(fromIndex, 1)
    next.splice(toIndex, 0, moved)
    changeIds(next)
  }

  const handleDragOver = (event, id) => {
    event.preventDefault()
    if (id !== overId) setOverId(id)
  }

  const handleDrop = (event, targetId) => {
    event.preventDefault()
    reorder(dragId, targetId)
    setDragId(null)
    setOverId(null)
  }

  const handleDragEnd = () => {
    setDragId(null)
    setOverId(null)
  }

  const handleCancel = () => {
    changeIds(savedIds)
    setPendingId(null)
  }

  const handleSave = async () => {
    setSaving(true)
    setError('')
    setMessage('')

    try {
      const res = await fetch('/api/admin/doctors/clinical-heads', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ departmentId: department.id, doctorIds: ids }),
      })
      const data = await res.json().catch(() => ({}))

      if (!res.ok) throw new Error(data.error || 'Could not save the Clinical Heads. Please try again.')

      setSavedIds(data.clinicalHeadIds)
      setIds(data.clinicalHeadIds)
      setMessage('Clinical Heads saved.')
    } catch (saveError) {
      setError(saveError.message || 'Could not save the Clinical Heads. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <details
      className={accordionStyle.accordion}
      hidden={hidden}
      open={open}
      onToggle={(event) => setOpen(event.currentTarget.open)}
    >
      <summary className={accordionStyle.accordionSummary}>
        <span className={accordionStyle.accordionTitle}>
          {department.name}
          {savedIds.length > 0 && (
            <span className={style.tag}>
              {savedIds.length} Clinical Head{savedIds.length === 1 ? '' : 's'}
            </span>
          )}
          {dirty && <span className={style.hint}>Unsaved changes</span>}
        </span>
      </summary>

      {open && (
        <div className={accordionStyle.accordionBody}>
          {department.doctorIds.length === 0 ? (
            <p className={style.hint}>No doctors are associated with this department.</p>
          ) : (
            <div className={accordionStyle.addRow}>
              <div className={accordionStyle.addRowSelect}>
                <SearchableSelect
                  options={options}
                  value={pendingId}
                  onChange={setPendingId}
                  placeholder="Search doctors in this department..."
                />
              </div>
              <button
                type="button"
                className={style.secondaryButton}
                onClick={handleAdd}
                disabled={pendingId == null}
              >
                Add Doctor
              </button>
            </div>
          )}

          {ids.length === 0 ? (
            <p className={style.hint}>
              No Clinical Heads selected. The team page follows the global doctor order.
            </p>
          ) : (
            <>
              <p className={style.hint}>Drag and drop a card to change its position, then click Save Order.</p>
              <div className={style.rearrangeGrid}>
                {ids.map((id, index) => (
                  <div
                    key={id}
                    draggable
                    onDragStart={() => setDragId(id)}
                    onDragOver={(event) => handleDragOver(event, id)}
                    onDrop={(event) => handleDrop(event, id)}
                    onDragEnd={handleDragEnd}
                    className={`${style.rearrangeCard} ${accordionStyle.headCard} ${
                      dragId === id ? style.rearrangeCardDragging : ''
                    } ${overId === id && dragId !== id ? style.rearrangeCardOver : ''}`}
                  >
                    <span className={style.rearrangeHandle} aria-hidden="true">
                      ⠿
                    </span>
                    <p className={`${style.rearrangeName} ${accordionStyle.headName}`}>
                      {index + 1}. {doctorNames.get(id)}
                    </p>
                    <button type="button" className={style.dangerButton} onClick={() => handleRemove(id)}>
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}

          {error && <div className={style.errorBanner}>{error}</div>}

          <div className={accordionStyle.actionsRow}>
            <button
              type="button"
              className={style.primaryButton}
              onClick={handleSave}
              disabled={!dirty || saving}
            >
              {saving ? 'Saving…' : 'Save Order'}
            </button>
            <button
              type="button"
              className={style.secondaryButton}
              onClick={handleCancel}
              disabled={!dirty || saving}
            >
              Cancel
            </button>
            {message && <span className={style.hint}>{message}</span>}
          </div>
        </div>
      )}
    </details>
  )
}

export default function ClinicalHeadsClient({ doctors, departments }) {
  const [search, setSearch] = useState('')
  const doctorNames = useMemo(() => new Map(doctors.map((doctor) => [doctor.id, doctor.name])), [doctors])

  const term = search.trim().toLowerCase()
  const matches = (department) => !term || department.name.toLowerCase().includes(term)
  const visibleCount = departments.filter(matches).length

  return (
    <>
      <div className={style.pageHeader}>
        <input
          type="text"
          className={style.searchInput}
          placeholder="Search departments..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <p className={style.hint}>
        Clinical Heads are shown first, in the order below, on that department&apos;s team page only. All other
        doctors follow the global doctor order.
      </p>

      <div className={accordionStyle.accordionList}>
        {visibleCount === 0 && <p className={style.hint}>No departments found.</p>}
        {departments.map((department) => (
          <DepartmentClinicalHeads
            key={department.id}
            department={department}
            doctorNames={doctorNames}
            hidden={!matches(department)}
          />
        ))}
      </div>
    </>
  )
}
