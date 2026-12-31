'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import style from './admin.module.css'

const NAV_ITEMS = [
  { label: 'Hero Banners', href: '/admin/hero-banners' },
  { label: 'Careers / Jobs', href: '/admin/jobs' },
  { label: 'Manage Jobs Setting', href: '/admin/manage-jobs-setting' },
  { label: 'Enquiries', href: '/admin/enquiries' },
  { label: 'Department', href: '/admin/departments' },
  { label: 'Doctors', href: '/admin/doctors' },
  { label: 'Health Package', href: '/admin/health-packages' },
  { label: 'Media', href: '/admin/media' },
  { label: 'Media Articles', href: '/admin/media-articles' },
  { label: 'Success Stories', href: '/admin/success-stories' },
  { label: 'Expert Talk', href: '/admin/expert-talk' },
  { label: 'Events', href: '/admin/events' },
  { label: 'Wellness Network', href: '/admin/wellness-network' },
  { label: 'Newsletters', href: '/admin/newsletters' },
  { label: 'Resources', href: '/admin/resources' },
  { label: 'Patient Experience', href: '/admin/patient-experience' },
  { label: 'Testimonials & Reviews', href: '/admin/testimonials' },
]

const SEO_NAV_ITEMS = [{ label: 'Enquiries', href: '/admin/enquiries' }]

export default function Sidebar({ role }) {
  const pathname = usePathname()
  const navItems = role === 'SEO' ? SEO_NAV_ITEMS : NAV_ITEMS

  return (
    <aside className={style.sidebar}>
      <p className={style.sidebarTitle}>Admin</p>
      <nav className={style.sidebarNav}>
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`)

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`${style.sidebarLink} ${isActive ? style.sidebarLinkActive : ''}`}
            >
              {item.label}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
