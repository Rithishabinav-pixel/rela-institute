"use client"

import React, { useEffect, useState } from 'react'
import Button from '@/app/components/UI/Button'
import style from '../../../department/TreatmentPage.module.css'

// "Go Back to {department}" CTA shown at the bottom of every treatment page.
// On tablet/mobile the department name is hidden, keeping just the button.
export default function BackToDepartmentCTA({ pageName, link }) {
  const [tablet, setTablet] = useState(false)

  useEffect(() => {
    const checkDevice = () => setTablet(window.innerWidth <= 1200)
    checkDevice()
    window.addEventListener('resize', checkDevice)
    return () => window.removeEventListener('resize', checkDevice)
  }, [])

  return (
    <div className={style.back_to}>
      Go Back to {!tablet && pageName} <Button link={link} classname="orange_btn" text="Overview" />
    </div>
  )
}
