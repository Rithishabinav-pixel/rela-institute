import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'percutaneous-valvuloplasty'
const PAGE_NAME = 'Cardiology'

export default function Client() {
  return (
    <section className={`common_section ${style.treatmentPage}`}>
        <div className={`container section_container ${style.container}`}>
            <TreatmentSidebar
                mode="links"
                items={treatmentLinks}
                deptSlug="cardiology"
                currentSlug={CURRENT_SLUG}
                title="Treatments & Procedures"
            />

<div className={style.content}>

{/* back to main department CTA  */}
<BackToDepartmentCTA pageName={PAGE_NAME} link="/department/cardiology" />


{/* page heading here  */}
<h1 className={style.pageHeading}>Department of Cardiology</h1>

{/* sub heading here  */}
<h2 className={style.subHeading}>Percutaneous Valvuloplasty</h2>

{/* page contents here  */}
<p>A <strong><Link href="/department/cardiology/percutaneous-valvuloplasty">Percutaneous Valvuloplasty</Link></strong> is a technique where a single or multiple balloon are inserted beneath the skin and then get inflated to open a stenotic valve. It is recommended for patients suffering from mitral, aortic and <strong>pulmonic stenosis</strong>. It serves as an amazing option for those patients at the high risk of <strong>surgical complications </strong>and it provides an immediate and a great degree of relief from symptom</p>

</div>

        </div>
    </section>
  )
}
