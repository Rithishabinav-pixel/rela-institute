import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'balloon-pulmonary-aortic-valvuloplasty'
const PAGE_NAME = 'Cardiology'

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
<BackToDepartmentCTA pageName={PAGE_NAME} link="/department/cardiology" />


{/* page heading here  */}
<h1 className={style.pageHeading}>Department of Cardiology</h1>

{/* sub heading here  */}
<h2 className={style.subHeading}>Balloon Pulmonary/ Aortic Valvuloplasty</h2>

{/* page contents here  */}
<p><strong><Link href="/department/cardiology/balloon-pulmonary-aortic-valvuloplasty">Balloon Pulmonary or Aortic Valvuloplasty</Link></strong> is a technique to cure congenital pulmonary stenosis in which the pulmonary valve fails to open completely. As a result, the child’s heart would suffer from overworked <strong>heart and severe symptoms </strong>like chest pain, shortness of breath, fatigue and fainting.</p>
<p>Balloon Pulmonary <strong>Valvuloplasty </strong>is a procedure under the expert inserts a catheter through the groin, to access the <strong>pulmonary </strong>valve, after which a balloon at the tip of the wire or catheter gets inflated stretching the valve and helping it to open. It facilitates the blood flow to the pulmonary artery without any obstruction.</p>

</div>

        </div>
    </section>
  )
}
