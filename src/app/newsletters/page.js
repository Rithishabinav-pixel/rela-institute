import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import { listNewslettersPublic } from '@/lib/newsletters'
import NewsLetterClient from './NewsLetterClient'

export const revalidate = 3600

export const metadata = {
  title: "Health Newsletters | Rela Hospital Chennai",
  description: "Read Rela Hospital newsletters for health information, medical updates, patient stories and news from our departments in Chennai.",
  alternates: { canonical: canonicalUrl('/newsletters') },
}

export default async function Page() {
  const initial = await listNewslettersPublic({ cursor: 0, limit: 3 })

  return <NewsLetterClient initial={initial} />
}
