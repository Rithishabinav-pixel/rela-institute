import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'transcutaneous-aortic-valve-implantation-tavr'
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
<h2 className={style.subHeading}>Transcutaneous Aortic Valve Implantation (TAVR)</h2>

{/* page contents here  */}
<p><Link href="/department/cardiology/transcutaneous-aortic-valve-implantation-tavr"><b>Transcutaneous Aortic Valve Implantation</b></Link> or TAVR is done when the aortic valve fails to open and is a great option for the patients at the high risk of <b>surgical complications</b> following an open-heart surgery. Patients with kidney damage and lung related ailments too get benefited through this procedure. It will decrease major symptoms like recurrent chest pain, fainting, swelling in the legs and prevents sudden <b>cardiac failure</b> and death.</p>
<p>During the procedure the surgeon will insert a catheter to access the heart and valve. Soon after positioning the new valve, the balloon gets inflated and replaces the valve in the appropriate place. The catheter is removed after securely placing the valve.</p>
</div>

        </div>
    </section>
  )
}
