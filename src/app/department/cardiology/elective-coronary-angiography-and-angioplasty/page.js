import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Elective Coronary Angiography and Angioplasty - Rela Hospital",
  description: "Learn about elective coronary angiography and angioplasty at Rela Hospital, a preventive procedure that diagnoses and treats clogged arteries to avoid a heart attack or stroke.",
  alternates: { canonical: `${SITE_URL}/department/cardiology/elective-coronary-angiography-and-angioplasty` },
}

export default function page() {
  return (
    <Client/>
  )
}
