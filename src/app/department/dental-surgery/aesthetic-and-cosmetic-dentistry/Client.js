import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'aesthetic-and-cosmetic-dentistry'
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
<h2 className={style.subHeading}>Aesthetic &amp; Cosmetic Dentistry</h2>

{/* page contents here  */}
<p>The ever-growing demand for a beautiful smile has led to many innovative and simple options for cosmetic dental problems. This speciality offers instant correction and provides you with a pleasing and sparkling smile. At Rela Hospital, many aesthetic and cosmetic dental treatment are offered like ..</p>
<ul className='common_list'>
<li>Teeth whitening- lightening the colour of your teeth with a chair-side bleaching procedure or at home bleaching procedure.</li>
<li>Micro &amp; Macro-abrasion techniques- A procedure to remove mild intrinsic stains of teeth where superficial enamel of your teeth is removed and polished.</li>
<li>Tooth coloured laminates &amp; veneers – a thin layer of ceramic or porcelain cemented on the tooth</li>
<li>Tooth coloured fillings – It can be used to fill in gaps between the teeth and broken teeth</li>
<li>Gum contouring and shaping – It&rsquo;s not just your teeth, gum line also adds beauty to the smile, it is also re-contoured to give you the celebrity smile.</li>
<li>Dental jewellery- Another bold and daring addition to your smile is this option, where a tiny stone or a jewel is fixed on the tooth surface, it does not cause any side effects and could be removed easily anytime.</li>
</ul>

</div>

        </div>
    </section>
  )
}
