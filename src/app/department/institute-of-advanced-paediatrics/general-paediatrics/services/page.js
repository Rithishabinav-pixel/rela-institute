import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "General Paediatrics: Services - Rela Hospital",
  description: "Outpatient and inpatient services offered by the General Paediatrics department at Rela Hospital, including the Well Baby Clinic, Vaccination Clinic, Child Developmental Clinic and more.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-advanced-paediatrics/general-paediatrics/services` },
}

export default function page() {
  return (
    <Client/>
  )
}
