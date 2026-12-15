import React from 'react'
import Client from './Client'
import { SITE_URL } from '@/lib/sitemap/config'

export const metadata = {
  title: "Institute of Neuro Sciences: Infrastructure and Technology - Rela Hospital",
  description: "Advanced monitoring and technology at Rela Hospital's Institute of Neuro Sciences, including multimodal neuromonitoring, continuous EEG and high-end neuroimaging with 24/7 endovascular and neurosurgical support.",
  alternates: { canonical: `${SITE_URL}/department/institute-of-neuro-sciences/infrastructure-and-technology` },
}

export default function page() {
  return (
    <Client/>
  )
}
