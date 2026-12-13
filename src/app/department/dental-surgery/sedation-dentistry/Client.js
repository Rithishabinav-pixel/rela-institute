import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'sedation-dentistry'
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
<h2 className={style.subHeading}>Sedation Dentistry</h2>

{/* page contents here  */}
<p>Are you anxious about your dental treatment. You no longer need to fear about the dentist and the dental operatory. At Rela Hospital, we offer a peaceful and painless dental treatment through sedation dentistry. This technique involves administration or inhalation of certain drugs to make you anxious free during the procedure. Sedation ranges from semi conscious to fully unconscious state. This technique will be adopted if you are extremely anxious and have been delaying your care for a long time, provided a thorough health check up and screening will be done by physicians to evaluate your eligibility to take up this technique.</p>

</div>

        </div>
    </section>
  )
}
