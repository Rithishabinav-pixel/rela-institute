"use client"

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import style from '../../../department/TreatmentPage.module.css'
import { departmentQuickLinks } from '../../../department/departmentQuickLinks'

function buildInfraQuickLinks(items, deptSlug) {
  const bareSlug = deptSlug.replace(/^department\//, '')
  const config = departmentQuickLinks[bareSlug]
  const overviewHref = `/${deptSlug}`
  const nameFor = (hash) => items.find((item) => item.hash === hash)?.name
  const links = []

  const overviewName = nameFor('overview')
  if (overviewName) links.push({ key: 'overview', name: overviewName, href: overviewHref })

  const teamName = nameFor('team')
  if (teamName) links.push({ key: 'team', name: teamName, href: config?.teamLink || '/doctors' })

  const specialitiesName = nameFor('specialities')
  if (specialitiesName && config?.hasSpecialities) {
    links.push({ key: 'specialities', name: specialitiesName, href: `${overviewHref}?scrollTo=specialities` })
  }

  const treatmentsName = nameFor('treatments')
  if (treatmentsName && config?.hasTreatment) {
    links.push({ key: 'treatments', name: treatmentsName, href: `${overviewHref}?scrollTo=treatments` })
  }

  return links
}

export default function TreatmentSidebar({
  mode = 'links',
  items,
  deptSlug,
  currentSlug,
  title,
  activeLink: controlledActiveLink,
  onLinkClick,
  type,
}) {
  const [tablet, setTablet] = useState(false)
  const [activeSidebar, setActiveSidebar] = useState(false)
  const [uncontrolledActiveLink, setUncontrolledActiveLink] = useState(items?.[0]?.id ?? null)
  const sidebarRef = useRef(null)

  const activeLink = controlledActiveLink !== undefined ? controlledActiveLink : uncontrolledActiveLink
  const setActiveLink = onLinkClick || setUncontrolledActiveLink

  useEffect(() => {
    const checkDevice = () => setTablet(window.innerWidth <= 1200)
    checkDevice()
    window.addEventListener('resize', checkDevice)
    return () => window.removeEventListener('resize', checkDevice)
  }, [])

  useEffect(() => {
    if (!tablet || !activeSidebar) return

    const handleOutsideClick = (e) => {
      if (sidebarRef.current && !sidebarRef.current.contains(e.target)) {
        setActiveSidebar(false)
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.body.style.overflow = ''
    }
  }, [tablet, activeSidebar])

  const closeOnMobile = () => {
    if (tablet) setActiveSidebar(false)
  }

  return (
    <>
      {tablet && (
        <div className={style.mobileTitle}>
          <div className={style.title}>{title}</div>
          <button onClick={() => setActiveSidebar(true)}>
            <Image src="/assets/images/hamburger.svg" width={24} height={24} alt="Open treatment menu" />
          </button>
        </div>
      )}

      <aside ref={sidebarRef} className={`${style.sidebar} ${activeSidebar ? style.active : ''}`}>
        {tablet && 
        <button className={style.close} onClick={() => setActiveSidebar(false)}>
          <Image src="/assets/images/close.svg" width={24} height={24} alt="" />
        </button>
        }

        {mode === 'links' && type === 'infra' ? (
          <>
            <p className={style.heading}>{title}</p>
            <ul>
              {buildInfraQuickLinks(items, deptSlug).map((item) => (
                <li key={item.key}>
                  <Link href={item.href} onClick={closeOnMobile}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </>
        ) : mode === 'links' ? (
          <>
            <p className={style.heading}>{title}</p>
            <ul>
              {items.map((item,id) => (
                <li key={id}>
                  <Link
  href={`/department/${deptSlug}/${item.slug}`}
  className={item.slug && item.slug === currentSlug ? style.active : undefined}
  onClick={closeOnMobile}
>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </>
        ) : (
          items.map((item) => (
            <React.Fragment key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => { setActiveLink(item.id); closeOnMobile() }}
                className={`${style.heading} ${activeLink === item.id ? style.active : ''}`}
              >
                {item.name}
              </a>

              {item.subLinks && (
                <ul className={style.subMenu}>
                  {item.subLinks.map((link) => (
                    <li key={link.id}>
                      <a
                        href={`#${link.id}`}
                        onClick={() => { setActiveLink(link.id); closeOnMobile() }}
                        className={activeLink === link.id ? style.active : ''}
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </React.Fragment>
          ))
        )}
      </aside>
    </>
  )
}
