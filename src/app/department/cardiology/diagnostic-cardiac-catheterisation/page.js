import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Diagnostic Cardiac Catheterisation - Rela Hospital",
  description: "Learn about diagnostic cardiac catheterisation at Rela Hospital, a procedure that uses a thin catheter inserted via the groin, arm or neck to locate blocked arteries, assess heart valve and ventricular function, and guide angiogram or angioplasty.",
  alternates: { canonical: `${SITE_URL}/department/cardiology/diagnostic-cardiac-catheterisation` },
}

export default function page() {
  return (
    <Client/>
  )
}
