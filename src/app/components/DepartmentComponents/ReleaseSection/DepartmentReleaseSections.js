import React from 'react'
import ReleaseSection from './ReleaseSection'
import { getDepartmentReleaseSections } from '@/lib/release-sections'

// Fetches Success Stories / Media / Events / Expert Talks for departmentSlug and
// renders only the categories that have records, alternating backgrounds based on
// their final rendered order (1st & 3rd get gray_bg, 2nd & 4th get none).
export default async function DepartmentReleaseSections({ bg, departmentSlug }) {
  const sections = await getDepartmentReleaseSections(departmentSlug);

  return (
    <>
      {sections.map((section, index) => (
        <ReleaseSection
          key={section.key}
          title={section.title}
          items={section.items}
          seeAllLink={section.basePath}
          bg={
            bg === "reverse"
              ? index % 2 === 0 ? undefined : "gray_bg"
              : index % 2 === 0 ? "gray_bg" : undefined
          }
        />
      ))}
    </>
  );
}