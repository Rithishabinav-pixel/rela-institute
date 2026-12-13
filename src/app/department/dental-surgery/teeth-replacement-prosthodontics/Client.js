import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'teeth-replacement-prosthodontics'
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
<h2 className={style.subHeading}>Teeth Replacement – Prosthodontics</h2>

{/* page contents here  */}
<p>Many young and old patients suffer from missing teeth, it’s not only a cosmetic problem but also a functional loss as proper grinding and chewing are affected. <b>At Rela Hospital</b>, we have expert prosthodontist who can comprehensively plan and manage an edentulous patient. Various current advancements like..</p>
<ul className='common_list'>
    <li>Titanium Implants- A screw drilled into the bone to support the artificial tooth are done here. It is a fixed type of tooth replacement. Implants can be used for single tooth or complete teeth replacement.</li>
    <li>Ceramic (Zirconia) crowns and bridges – These recent materials can replace the missing teeth with the natural lustre of a real tooth. They are a fixed type of tooth replacement.</li>
    <li>MLIS- These are laser manufactured metal crowns with excellent precision and strength.</li>
    <li>Complete and Partial Dentures- These are removable type of replacement for a set of teeth or for all teeth. A recent technology called BPS (Biofunctional Prosthetic System) with Ivoclar teeth are used which are highly aesthetic and natural when compared to ordinary acrylic dentures.</li>
    <li>Full Mouth Rehabilitation- Patients who are edentulous or who have severely worn out tooth structure can opt for this full mouth rehabilitation. Our prosthodontist studies each patient, takes diagnostic records and x-rays, brings out the suitable treatment plan and replaces teeth with implants, zirconia crowns or BPS dentures.</li>
</ul>

</div>

        </div>
    </section>
  )
}
