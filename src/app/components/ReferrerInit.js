'use client'

import { useEffect } from 'react'
import { captureInitialReferrer } from '@/lib/referrer-tracking'

export default function ReferrerInit() {
  useEffect(() => {
    captureInitialReferrer()
  }, [])

  return null
}
