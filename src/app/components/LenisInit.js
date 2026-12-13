'use client'

import { useEffect, useLayoutEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import { SMOOTH_SCROLL_ENABLED, SMOOTH_SCROLL_OPTIONS } from '@/lib/smooth-scroll'

gsap.registerPlugin(ScrollTrigger)


// Runs in the commit phase on the client; plain useEffect on the server (no-op).
const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

export default function LenisInit() {
  const pathname = usePathname()
  const lenisRef = useRef(null)

  useEffect(() => {
    if (!SMOOTH_SCROLL_ENABLED) return

    const lenis = new Lenis(SMOOTH_SCROLL_OPTIONS)
    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const syncLenisWithGsapTicker = (time) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(syncLenisWithGsapTicker)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(syncLenisWithGsapTicker)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // On a route change (link click, router.push, back/forward) Next.js sets the
  // new scroll position itself. If a smooth wheel scroll was still in progress,
  // Lenis ignores that native jump and keeps animating to its old target,
  // dragging the new page away from where Next.js put it. Stop and re-sync
  // Lenis in the same commit, before Next.js applies its scroll (this component
  // renders before the page, so its layout effect runs first).
  useIsomorphicLayoutEffect(() => {
    lenisRef.current?.reset()
  }, [pathname])


  useEffect(() => {
    if (!SMOOTH_SCROLL_ENABLED) return
    ScrollTrigger.refresh()
  }, [pathname])

  return null
}
