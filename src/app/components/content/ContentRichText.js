'use client'

import { useEffect, useRef } from 'react'
import style from './content-detail.module.css'
import { toLocalArticleLinks } from '@/app/articles/wordpress'

// Verified-confident mapping of absolute relainstitute.com URLs embedded in
// legacy Media Article / Success Story / Event / Expert Talk content to the
// equivalent local route in this app. Each target was confirmed to exist
// (page, doctor, media or expert-talk slug) before being added here.
const KNOWN_LIVE_LINKS = {
  'https://www.relainstitute.com/': '/',
  'https://www.relainstitute.com/doctors/prof-dr-mohamed-rela': '/doctor/prof-dr-mohamed-rela',
  'https://www.relainstitute.com/doctor-profile/prof-dr-mohamed-rela': '/doctor/prof-dr-mohamed-rela',
  'https://www.relainstitute.com/doctor/prof-dr-mohamed-rela/': '/doctor/prof-dr-mohamed-rela',
  'https://www.relainstitute.com/about-us/leadership-team/': '/leadership-team',
  'https://www.relainstitute.com/about-us/from-the-desk-of-prof-mohamed-rela/': '/about-us/from-the-desk-of-prof-mohamed-rela',
  'https://www.relainstitute.com/department/institute-of-liver-disease-transplantation/liver-transplantation': '/department/institute-of-liver-disease-transplantation/liver-transplantation',
  'https://www.relainstitute.com/department/institute-of-liver-disease-transplantation/liver-transplantation/': '/department/institute-of-liver-disease-transplantation/liver-transplantation',
  'https://www.relainstitute.com/department/institute-of-liver-disease-transplantation': '/department/institute-of-liver-disease-transplantation',
  'https://www.relainstitute.com/department/institute-of-liver-disease-transplantation/liver-cancer': '/department/institute-of-liver-disease-transplantation/liver-cancer',
  'https://www.relainstitute.com/department/institute-of-liver-disease-transplantation/acute-liver-failure': '/department/institute-of-liver-disease-transplantation/acute-liver-failure',
  'https://www.relainstitute.com/department/institute-of-liver-disease-transplantation/liver-cirrhosis': '/department/institute-of-liver-disease-transplantation/liver-cirrhosis',
  'https://www.relainstitute.com/department/institute-of-liver-disease-transplantation/team/': '/department/institute-of-liver-disease-transplantation/team',
  'https://www.relainstitute.com/media/one-month-baby-successful-liver-transplantation/': '/media/one-month-baby-successful-liver-transplantation',
  'https://www.relainstitute.com/media/media-coverage-of-sri-lankan-professor-undergoing-liver-transplant-amid-covid-lockdown-at-rela-institute':
    '/media/media-coverage-of-sri-lankan-professor-undergoing-liver-transplant-amid-covid-lockdown-at-rela-institute',
  'https://www.relainstitute.com/media/rela-hospital-kickstarts-covid-vaccination-drive': '/media/rela-hospital-kickstarts-covid-vaccination-drive',
  'https://www.relainstitute.com/expert-talk/standing-upright-from-scoliosis-scoliosis-treatment/': '/expert-talks/standing-upright-from-scoliosis-scoliosis-treatment',
  'https://www.relainstitute.com/wp-content/uploads/2023/04/Coffee-table-book.pdf': '/assets/pdf/Coffee-table-book.pdf',
}

function toLocalKnownLinks(html = '') {
  let result = html
  for (const [liveUrl, localPath] of Object.entries(KNOWN_LIVE_LINKS)) {
    result = result.split(`href="${liveUrl}"`).join(`href="${localPath}"`)
  }
  return result
}

/**
 * Generic rich-HTML content renderer shared by Media Articles, Success
 * Stories, Expert Talks, and Events (previously duplicated as MediaContent /
 * StoryContent). Rewrites any relainstitute.com article links to local
 * `/articles/<slug>` paths, rewrites a verified set of other relainstitute.com
 * navigation/PDF links to their local equivalents, and wires up the ez-toc
 * table-of-contents toggle when that WordPress markup happens to be present
 * in the content.
 */
export default function ContentRichText({ content }) {
  const contentRef = useRef(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!contentRef.current) return

      const tableHead = contentRef.current.querySelector('.ez-toc-title-container')
      const tableBody = contentRef.current.querySelector('nav')

      if (!tableHead || !tableBody) return

      const handleClick = () => {
        tableBody.classList.toggle('active')
      }

      tableHead.addEventListener('click', handleClick)

      return () => {
        tableHead.removeEventListener('click', handleClick)
      }
    }, 500)

    return () => clearTimeout(timer)
  }, [content])

  return (
    <div
      className={style.articleContents}
      ref={contentRef}
      dangerouslySetInnerHTML={{ __html: toLocalArticleLinks(toLocalKnownLinks(content)) }}
    />
  )
}
