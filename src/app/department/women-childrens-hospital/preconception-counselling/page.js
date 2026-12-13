import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Preconception Counselling - Rela Hospital",
  description: "Expecting couples can meet up with our doctors for counselling sessions before planning for a pregnancy. During this visit a thorough family and past medical,",
  alternates: { canonical: `${SITE_URL}/department/women-childrens-hospital/preconception-counselling` },
}

export default function page() {
  return (
    <Client/>
  )
}
