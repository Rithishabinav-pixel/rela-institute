import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'implantation-of-ivc-filters'
const PAGE_NAME = 'Cardiac Sciences'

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
<BackToDepartmentCTA pageName={PAGE_NAME} link="/institute-of-cardiac-sciences" />


{/* page heading here  */}
<h1 className={style.pageHeading}>Department of Cardiology</h1>

{/* sub heading here  */}
<h2 className={style.subHeading}>Implantation of IVC Filters</h2>

{/* page contents here  */}
<p><Link href="/department/cardiology/implantation-of-ivc-filters"><b>Inferior Vena Cava Filter</b></Link> of <b>IVC </b>filter is a medical device, implanted into the inferior vena cava a large vein that carries <b>deoxygenated </b>blood to prevent pulmonary emboli. It is implanted a thin catheter is inserted in the inferior vena cava aided by an <b>X-ray</b> or an ultrasound. The filter at the tip of the catheter is then placed and will be securely attached. The catheter is then removed. The filter placed in vena cava traps and stops the blood clots in the lower body, preventing them from travelling to the lungs, thus saving the patient from a <b>life-threatening</b> condition.</p>
</div>

        </div>
    </section>
  )
}
