import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Ureteroscopy - Rela Hospital",
  description: "Learn about ureteroscopy, a procedure using a telescope to fragment and remove stones from the ureter or kidney, including the procedure details, side effects and recovery.",
  alternates: { canonical: `${SITE_URL}/department/urology/ureteroscopy` },
}

export default function page() {
  return (
    <Client/>
  )
}
