import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Invasive Paediatric Procedures - Rela Hospital",
  description: "Learn about invasive paediatric cardiac procedures at Rela Hospital, including ASD/VSD/PDA device closures, coil closure of PDA/MAPCAs, balloon valvuloplasty, and balloon dilation and stenting.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-cardiac-sciences/invasive-paediatric-procedures` },
}

export default function page() {
  return (
    <Client/>
  )
}
