import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'balloon-pulmonary-aortic-valvuloplasty'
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
<h2 className={style.subHeading}>Balloon Pulmonary/ Aortic Valvuloplasty</h2>

{/* page contents here  */}
<p><Link href="/department/cardiology/balloon-pulmonary-aortic-valvuloplasty"><b>Balloon Pulmonary or Aortic Valvuloplasty</b></Link> is a technique to cure congenital pulmonary stenosis in which the pulmonary valve fails to open completely. As a result, the child’s heart would suffer from overworked <b>heart and severe symptoms </b>like chest pain, shortness of breath, fatigue and fainting.</p>
<p>Balloon Pulmonary <b>Valvuloplasty </b>is a procedure under the expert inserts a catheter through the groin, to access the <b>pulmonary </b>valve, after which a balloon at the tip of the wire or catheter gets inflated stretching the valve and helping it to open. It facilitates the blood flow to the pulmonary artery without any obstruction.</p>
</div>

        </div>
    </section>
  )
}
