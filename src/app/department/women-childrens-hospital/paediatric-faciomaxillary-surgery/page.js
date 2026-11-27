import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Paediatric Faciomaxillary Surgery - Rela Hospital",
  description: "Learn about the Cleft & Craniofacial Centre at the Women & Children's Hospital at Rela Institute, offering comprehensive paediatric faciomaxillary and craniofacial care from infancy to adulthood.",
  alternates: { canonical: `${SITE_URL}/department/women-childrens-hospital/paediatric-faciomaxillary-surgery` },
}

export default function page() {
  return (
    <Client/>
  )
}
