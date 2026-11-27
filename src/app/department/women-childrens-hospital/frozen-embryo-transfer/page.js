import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Frozen Embryo Transfer - Rela Hospital",
  description: "Learn about frozen embryo transfer (FET) at Rela Institute's Women & Children's Hospital, a fertility treatment option offering greater control over transfer timing.",
  alternates: { canonical: `${SITE_URL}/department/women-childrens-hospital/frozen-embryo-transfer` },
}

export default function page() {
  return (
    <Client/>
  )
}
