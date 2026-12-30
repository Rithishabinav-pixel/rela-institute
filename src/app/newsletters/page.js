import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import { listNewslettersPublic } from '@/lib/newsletters'
import NewsLetterClient from './NewsLetterClient'

export const revalidate = 3600

export const metadata = {
  title: 'Newsletters - Rela Hospital',
  description: 'Stay informed with Rela Institute\'s newsletters. Get the latest updates on health, medical advancements, and patient success stories. Subscribe now!',
  alternates: { canonical: canonicalUrl('/newsletters') },
}

export default async function Page() {
  const initial = await listNewslettersPublic({ cursor: 0, limit: 3 })

  return <NewsLetterClient initial={initial} />
}
