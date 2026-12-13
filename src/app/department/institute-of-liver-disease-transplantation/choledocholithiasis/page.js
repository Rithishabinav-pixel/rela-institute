import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'
import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections'

export const metadata = {
  title: "Choledocholithiasis Treatment (Common Bile Duct Stones)",
  description: "Choledocholithiasis is also known as Common Bile Duct Stone. Know Causes & Symptoms. Shedule consulation for treatment and prevention.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-liver-disease-transplantation/acute-liver-failure` },
}

export default function page() {
  return (
  <>
   <Client/>
    <DepartmentReleaseSections bg="" departmentSlug="institute-of-liver-disease-transplantation" />
  
  </>
  
  )
}
