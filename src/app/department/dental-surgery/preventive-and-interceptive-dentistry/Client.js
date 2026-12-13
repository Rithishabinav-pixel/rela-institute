import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'preventive-and-interceptive-dentistry'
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
<h2 className={style.subHeading}>Preventive and Interceptive Dentistry</h2>

{/* page contents here  */}
<p>Dental problems, if not all, some of them can be prevented if addressed early. The preventive & interceptive dentistry mainly addresses to children below 15 years of age. Around 6 years the milk teeth exfoliates and permanent teeth starts erupting. This happens for the next 6 years and slowly all permanent teeth occupies its final position. This stage for a child is very important to ensure proper teething without cavities and also proper alignment of the teeth and jaws. There is enormous scope for preventive and Interceptive dentistry during this period as growth of a child can be taken advantage to correct teeth and jaw positions. Dental specialists at Rela Hospital are experienced enough to identify such problems in your children and manage them accordingly. Some of the procedures would be..</p>
<ul className='common_list'>
    <li>Fluoride application and pit & fissure sealant to prevent dental cavities.</li>
    <li>Various oral devices like habit breaking appliances and orthopedic devices to intercept and prevent teeth and jaw malalignment.</li>
    <li>Space Maintainers are oral appliances worn by kids when their milk teeth are removed due to extensive cavity, in order to maintain the milk tooth&rsquo;s space so that its succedaneous permanent tooth will erupt into that space.</li>
</ul>
</div>

        </div>
    </section>
  )
}
