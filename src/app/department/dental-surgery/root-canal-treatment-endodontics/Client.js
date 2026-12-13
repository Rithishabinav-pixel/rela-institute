import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'root-canal-treatment-endodontics'
const PAGE_NAME = 'Dental Surgery'

export default function Client() {
  return (
    <section className={`common_section ${style.treatmentPage}`}>
        <div className={`container section_container ${style.container}`}>
            <TreatmentSidebar
                mode="links"
                items={treatmentLinks}
                deptSlug="dental-surgery"
                currentSlug={CURRENT_SLUG}
                title="Treatments & Procedures"
            />

<div className={style.content}>

{/* back to main department CTA  */}
<BackToDepartmentCTA pageName={PAGE_NAME} link="/department/dental-surgery" />


{/* page heading here  */}
<h1 className={style.pageHeading}>Department of Dental Surgery</h1>

{/* sub heading here  */}
<h2 className={style.subHeading}>Root Canal Treatment – Endodontics</h2>

{/* page contents here  */}
<p>Dental cavities when very painful are treated by an elobrate and deep debridement of the tooth and its roots. This procedure is called Root Canal Treatment. Our team At Rela Hospital, Root Canal Specialist (Endodontist) gives you the most painless Root Canal Treatment with recent technology like..</p>
<ul className='common_list'>
    <li>Apex Locator- An instrument which easily identifies the end of your root as a part of root canal treatment which was previously identified using x-rays.</li>
    <li>Endomotor- It is an instrument which is used to clean the roots of your teeth during root canal treatment which was previously done manually.</li>
</ul>
</div>

        </div>
    </section>
  )
}
