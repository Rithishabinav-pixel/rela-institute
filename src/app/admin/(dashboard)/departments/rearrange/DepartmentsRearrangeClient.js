'use client'

import { useState } from 'react'
import style from '../../doctors/doctors.module.css'

export default function DepartmentsRearrangeClient({ initial }) {
  const [savedOrder, setSavedOrder] = useState(initial)
  const [departments, setDepartments] = useState(initial)
  const [dragId, setDragId] = useState(null)
  const [overId, setOverId] = useState(null)
  const [dirty, setDirty] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  const reorder = (fromId, toId) => {
    if (fromId == null || toId == null || fromId === toId) return

    setDepartments((prev) => {
      const next = [...prev]
      const fromIndex = next.findIndex((department) => department.id === fromId)
      const toIndex = next.findIndex((department) => department.id === toId)
      if (fromIndex === -1 || toIndex === -1) return prev

      const [moved] = next.splice(fromIndex, 1)
      next.splice(toIndex, 0, moved)
      return next
    })
    setDirty(true)
    setSaved(false)
    setError('')
  }

  const handleDragStart = (id) => setDragId(id)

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
    setDepartments(savedOrder)
    setDirty(false)
    setSaved(false)
    setError('')
  }

  const handleSave = async () => {
    setSaving(true)
    setError('')
    setSaved(false)

    try {
      const res = await fetch('/api/admin/departments/reorder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderedIds: departments.map((department) => department.id) }),
      })

      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Could not save the new order')

      const nextOrder = Array.isArray(data.departments) ? data.departments : departments
      setSavedOrder(nextOrder)
      setDepartments(nextOrder)
      setDirty(false)
      setSaved(true)
    } catch (saveError) {
      setError(`${saveError.message || 'Could not save the new order'}. Please try again.`)
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <div className={style.pageHeader}>
        <p className={style.hint}>Drag and drop a card to change its position, then click Save Order.</p>
        <div className={style.headerActions}>
          {saved && <span className={style.hint}>Order saved.</span>}
          <button
            type="button"
            className={style.secondaryButton}
            onClick={handleCancel}
            disabled={!dirty || saving}
          >
            Cancel
          </button>
          <button
            type="button"
            className={style.primaryButton}
            onClick={handleSave}
            disabled={!dirty || saving}
          >
            {saving ? 'Saving…' : 'Save Order'}
          </button>
        </div>
      </div>

      {error && <div className={style.errorBanner}>{error}</div>}

      <div className={style.rearrangeGrid}>
        {departments.length === 0 && <p className={style.hint}>No departments found.</p>}

        {departments.map((department, index) => (
          <div
            key={department.id}
            draggable
            onDragStart={() => handleDragStart(department.id)}
            onDragOver={(event) => handleDragOver(event, department.id)}
            onDrop={(event) => handleDrop(event, department.id)}
            onDragEnd={handleDragEnd}
            className={`${style.rearrangeCard} ${dragId === department.id ? style.rearrangeCardDragging : ''} ${
              overId === department.id && dragId !== department.id ? style.rearrangeCardOver : ''
            }`}
          >
            <span className={style.rearrangeHandle} aria-hidden="true">
              ⠿
            </span>
            <div>
              <p className={style.rearrangeName}>
                {index + 1}. {department.name}
              </p>
              <p className={style.rearrangeSpeciality}>{department.slug || '—'}</p>
              {(department.centerOfExcellence || department.showInHomepage) && (
                <div className={style.tagList}>
                  {department.centerOfExcellence && <span className={style.tag}>Centre of Excellence</span>}
                  {department.showInHomepage && <span className={style.tag}>Homepage</span>}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
