'use client'

import { useEffect, useLayoutEffect } from 'react'
import { usePathname } from 'next/navigation'
import AOS from 'aos'
import 'aos/dist/aos.css'

// AOS keeps a cached list of [data-aos] elements and their trigger positions.
// On a single-page App Router site that cache goes stale in two ways, which is
// what made animations late, missing or stuck invisible:
//  1. New elements: a route change swaps the page DOM, but `AOS.refresh()` only
//     re-measures the elements already cached (the previous page's).
//     `refreshHard()` re-reads the DOM. AOS's own MutationObserver also calls
//     refreshHard() once per mutation record (a full DOM query + layout each
//     time) and ignores `data-aos=""`, so we disable it and observe ourselves,
//     batching everything into at most one refresh per animation frame.
//  2. Moved elements: trigger positions are measured once, so anything that
//     changes the page height afterwards (fonts, images, components switching
//     to their mobile layout after mount, accordions) leaves them wrong.
//     A ResizeObserver on <body> re-measures when the page height changes.
const AOS_OPTIONS = {
  duration: 800,
  easing: 'ease-in-out',
  once: true,
  offset: 80,
  disableMutationObserver: true,
}

// Module-level so AOS.init() (whose window listeners can't be removed) runs
// once per page load, even when effects run twice (React Strict Mode, HMR).
let aosInitialized = false
let pendingFrame = 0
let pendingHard = false

function scheduleRefresh(hard) {
  pendingHard = pendingHard || hard
  if (pendingFrame) return
  pendingFrame = requestAnimationFrame(() => {
    pendingFrame = 0
    const hardRefresh = pendingHard
    pendingHard = false
    if (hardRefresh) AOS.refreshHard()
    else AOS.refresh()
  })
}

function containsAosNode(nodes) {
  for (const node of nodes) {
    if (node.nodeType !== 1) continue
    if (node.hasAttribute('data-aos') || node.querySelector('[data-aos]')) return true
  }
  return false
}

// useLayoutEffect: start AOS in the same commit as hydration instead of after
// the next paint, so above-the-fold animated content isn't held hidden longer.
const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

export default function AOSInit() {
  const pathname = usePathname()

  useIsomorphicLayoutEffect(() => {
    if (!aosInitialized) {
      AOS.init(AOS_OPTIONS)
      aosInitialized = true
    }

    const mutationObserver = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (containsAosNode(m.addedNodes) || containsAosNode(m.removedNodes)) {
          scheduleRefresh(true)
          return
        }
      }
    })
    mutationObserver.observe(document.body, { childList: true, subtree: true })

    let lastHeight = document.body.offsetHeight
    const resizeObserver = new ResizeObserver(() => {
      const height = document.body.offsetHeight
      if (height === lastHeight) return
      lastHeight = height
      scheduleRefresh(false)
    })
    resizeObserver.observe(document.body)

    return () => {
      mutationObserver.disconnect()
      resizeObserver.disconnect()
      if (pendingFrame) cancelAnimationFrame(pendingFrame)
      pendingFrame = 0
      pendingHard = false
    }
  }, [])

  // App Router navigations don't reload the page: re-read the new route's
  // elements (refreshHard, not refresh — see note above).
  useEffect(() => {
    scheduleRefresh(true)
  }, [pathname])

  return null
}
