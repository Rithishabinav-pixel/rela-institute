import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'conservative-dentistry-preserving-tooth-structure'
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
<h2 className={style.subHeading}>Conservative Dentistry – Preserving Tooth Structure</h2>

{/* page contents here  */}
<p>As the name implies, this aspect of dentistry deals with dental cavity management and other tooth structure loss problems. At Rela Hospital, It is treated using the new age tooth coloured filling materials with adequate strength. The commonly used materials are..</p>
<ul className='common_list'>
    <li>Composite- A white tooth coloured filling used in both front and back teeth</li>
    <li>GIC – A fluoride (cavity fighting mineral) releasing material mainly used for cavities in back teeth and areas near the gum line.</li>
    <li>RMGIC- A material which combines both the properties of composite and GIC.</li>
</ul>
</div>

        </div>
    </section>
  )
}
