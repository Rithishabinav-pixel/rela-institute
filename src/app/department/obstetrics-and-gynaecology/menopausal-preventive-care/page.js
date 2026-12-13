import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Menopause Treatment in Chennai | Best Menopause Gynaecologist in India",
  description: "Find the top menopause gynaecologist in Chennai at Rela Hospital, one of the best gynaecology hospital in India providing treatment for critical menopausal problems.",
  alternates: { canonical: `${SITE_URL}/department/obstetrics-and-gynaecology/menopausal-preventive-care` },
}

export default function page() {
  return (
    <Client/>
  )
}
