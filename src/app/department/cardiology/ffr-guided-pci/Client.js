import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'ffr-guided-pci'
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
<h2 className={style.subHeading}>FFR Guided PCI</h2>

{/* page contents here  */}
<p><strong><Link href="/department/cardiology/percutaneous-valvuloplasty">Fractional Flow Reserve Percutaneous</Link></strong> Coronary Intervention helps in ascertaining the pressure differences in case of coronary artery stenosis. It gives a fair idea to the cardiologist if the stenosis is blocking oxygen delivery to the heart muscle, a condition known as <strong>myocardial ischemia</strong>. During the procedure, a catheter gets inserted through the groin and an FFR – a small sensor at the tip of the catheter measures the pressure, temperature and severity of the lesion. This procedure helps the <strong>expert doctor</strong> to determine the amount of pressure decline caused due to vessel narrowing.</p>

</div>

        </div>
    </section>
  )
}
