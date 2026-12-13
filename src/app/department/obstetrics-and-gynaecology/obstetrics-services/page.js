import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Best Obstetrics and Gynaecology Treatment in Chennai | Dr. Rela Institute, India",
  description: "Best Maternity Hospital in Chennai, Dr. Rela Institute provides obstetrics & gynaecology treatment by the finest team of obstetricians/gynaecologists in India.",
  alternates: { canonical: `${SITE_URL}/department/obstetrics-and-gynaecology/obstetrics-services` },
}

export default function page() {
  return (
    <Client/>
  )
}
