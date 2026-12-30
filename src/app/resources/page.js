import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import { listResourcesPublic } from '@/lib/resources'
import { listResourceCategoriesPublic } from '@/lib/resource-categories'
import ResourcesClient from './ResourcesClient'

export const revalidate = 3600

export const metadata = {
  title: 'Resources',
  description: 'Browse the Resource Centre at Rela Hospital for helpful guides and materials across multiple departments and specialities.',
  alternates: { canonical: canonicalUrl('/resources') },
}

export default async function Page() {
  const [initial, categories] = await Promise.all([
    listResourcesPublic({ cursor: 0, limit: 3 }),
    listResourceCategoriesPublic(),
  ])

  return <ResourcesClient initial={initial} categories={categories} />
}
