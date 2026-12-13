import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'gum-diseases-and-management-periodontics'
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
<h2 className={style.subHeading}>Gum Diseases and Management – Periodontics</h2>

{/* page contents here  */}
<p>Gum health is essential for a good oral hygiene. When your gums are inflamed, they become painful and bleed easily. At Rela Hospital, the gum treatment offered are…</p>
<ul className='common_list'>
    <li>Supra and subgingival scaling – prophylactic cleaning of teeth</li>
    <li>Flap surgery and curettage- a procedure done for severe gum and bone loss problems where gums are reflected and bone and roots underneath the gums are cleaned and polished.</li>
    <li>Gingivectomy- A procedure done for overgrowth or swelling of the gums.</li>
</ul>

</div>

        </div>
    </section>
  )
}
