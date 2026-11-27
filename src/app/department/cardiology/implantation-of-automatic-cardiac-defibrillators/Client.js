import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'implantation-of-automatic-cardiac-defibrillators'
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
<h2 className={style.subHeading}>Implantation of Automatic Cardiac Defibrillators</h2>

{/* page contents here  */}
<p><b><Link href="/department/cardiology/implantation-of-automatic-cardiac-defibrillators">Automatic Cardiac Defibrillators</Link></b> are a boon to patients with a known ventricular tachycarida or fibrillation. The Cardiac Defibrillator plays a crucial role in preventing sudden cardiac arrest in high risk patients. An <b>ICD </b>in few cases even serves as a <b><Link href="/department/cardiology/implantation-of-pacemakers">pacemaker</Link></b>. It is in fact a battery powered device that gets implanted under the skin which monitors heart rate. The moment it recognises an abnormal rhythm it sends electric shock and restores normal heart rate.</p>
<p>It is implanted under the collarbone just below the skin. The leads are attached to the pulse generator and it prevents the need of <b>open-heart surgery.</b></p>
</div>

        </div>
    </section>
  )
}
