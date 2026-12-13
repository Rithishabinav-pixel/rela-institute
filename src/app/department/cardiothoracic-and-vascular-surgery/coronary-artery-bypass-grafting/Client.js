import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'coronary-artery-bypass-grafting'
const PAGE_NAME = 'Cardiothoracic and Vascular Surgery'

export default function Client() {
  return (
    <section className={`common_section ${style.treatmentPage}`}>
        <div className={`container section_container ${style.container}`}>
            <TreatmentSidebar
                mode="links"
                items={treatmentLinks}
                deptSlug="cardiothoracic-and-vascular-surgery"
                currentSlug={CURRENT_SLUG}
                title="Treatments & Procedures"
            />

<div className={style.content}>

{/* back to main department CTA  */}
<BackToDepartmentCTA pageName={PAGE_NAME} link="/department/cardiothoracic-and-vascular-surgery" />


{/* page heading here  */}
<h1 className={style.pageHeading}>Department of Cardiothoracic and Vascular Surgery</h1>

{/* sub heading here  */}
<h2 className={style.subHeading}>Coronary Artery Bypass Grafting</h2>

{/* page contents here  */}
<p>Coronary Artery Bypass Grafting is recommended for the patients suffering from severe form of Coronary Artery Disease or Coronary Heart Disease. Under this condition, the coronary arteries get clogged by plaque made up of fat, cholesterol, calcium and other substances usually in blood blocking oxygen-rich to the heart. Plaque buildup in the arteries can lead to angina or chest pain, shortness of breath, fatigue and even heart attack, if not treated on time.</p>
<p>Doctors recommend Coronary Artery Bypass Grafting to deal with this condition, in which the expert surgeon takes a healthy artery or vein, which is called a conduit and connects or grafts it to a point beyond bypassing the blocked portion of the artery, creating a new route for the supply of oxygen-rich blood to flow smoothly.</p>
<p>The procedure can be performed in either of the two ways &ndash; On Pump CABG or Off Pump CABG.</p>
<h3>On Pump CABG</h3>
<p>It is relatively a traditional procedure in which the heart is accessed through chest bone and it gets stopped with medicines. Instead, the heart-lung bypass machine come into action to supply blood and oxygen throughout the body. The surgeon can operate on the still heart and after the completion of the procedure, the blood flow gets restored making the heart function again on its own.</p>
<h3>Off Pump CABG</h3>
<p>Also known as Beating Heart Bypass Surgery, under this procedure the surgery would be conducted without stopping the heart.</p>
<p>Both the techniques offer the same end result to the patients. The expert doctor would recommend the procedure depending upon various factors like severity of the symptoms, location of blockages, patient&rsquo;s health condition, response to the treatment etc.</p>
</div>

        </div>
    </section>
  )
}
