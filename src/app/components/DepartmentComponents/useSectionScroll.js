"use client"

import { useEffect } from 'react'

export default function useSectionScroll(sectionId, sectionRef) {
  useEffect(() => {
    if (!sectionId) return
    const params = new URLSearchParams(window.location.search)
    if (params.get('scrollTo') !== sectionId) return
    const section = sectionRef.current
    if (!section) return

    const header = document.querySelector('header')
    const offset = header ? header.offsetHeight : 0
    const top = section.getBoundingClientRect().top + window.scrollY - offset
    window.scrollTo({ top, behavior: 'smooth' })

    params.delete('scrollTo')
    const query = params.toString()
    const url = query ? `${window.location.pathname}?${query}` : window.location.pathname
    window.history.replaceState(null, '', url)
  }, [sectionId, sectionRef])
}
