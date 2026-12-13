import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'paediatric-dentistry'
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
<h2 className={style.subHeading}>Paediatric Dentistry</h2>

{/* page contents here  */}
<p>Paediatric dentistry deals with oral health of infants, children and adolescents. At Rela Hospital, our paediatric specialists offer treatment like..</p>
<ul className='common_list'>
<li>Fluoride application &amp; Pit and fissure sealants- applied topically on the tooth surfaces to fight off dental cavities</li>
<li>Pulpectomy and Pulpotomy- Deep cleaning of large dental cavities in milk teeth. It is similar to the root canal treatment of a permanent tooth</li>
<li>Stainless steel and strip crowns- These crowns are given after the milk teeth are treated by pulpectomy and pulpotomy procedures. Stainless steel crowns are metal crowns given for back teeth and strip crowns are aesthetically pleasing, given for the front teeth.</li>
<li>Habit breaking appliances- children who have the habit of thumb or digit sucking, mouth breathing may develop bunny like teeth. These habits can be stopped by these habit breaking appliances which are fixed into the mouth for a short time period till the child forgets the habit.</li>
</ul>

</div>

        </div>
    </section>
  )
}
