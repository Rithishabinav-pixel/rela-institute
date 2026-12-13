import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'coil-closure-of-pda-mapcas'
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
<h2 className={style.subHeading}>Coil Closure Of PDA/Mapcas</h2>

{/* page contents here  */}
<p><strong><Link href="/department/cardiology/coil-closure-of-pda-mapcas">Patent Ductus Arteriosus</Link></strong> or PDA is a medical condition in which ductus arteriosus or ductus botalli, a blood vessel connecting pulmonary artery to the proximal descending aorta in the developing foetus fails to close after birth. As a result, a portion of oxygenated blood from the left heart flows back to the lungs causing <strong>pulmonary hypertension</strong>, right-sided heart failure, loss of weight gain, heavy breathing etc in the child.</p>
<p>Major <strong>Aortopulmonary Collateral Occlusion</strong> is an ailment under which the bronchial arteries that supply blood to the lungs are underdeveloped. These arteries can eventually become stenotic and narrowed and if not attended immediately, can lead to congestive heart failure.</p>
<p>Coil closure of <strong>PDA/MAPCAs</strong> is done to close the opening between the aorta and pulmonary artery in a child. During the procedure a catheter will be inserted through the groin, neck or arm under the general anaesthesia. The <strong>expert paediatric cardiac surgeon</strong> then would use 1 or more coils to close the Patent Ductus Arteriosus or (PDA). The catheter gets removed after completing the procedure.</p>
<p>In case of MAPCAs, the similar procedure is followed but it is aimed at grouping the collateral arteries and converting the supply of <strong>deoxygenated </strong>blood from right side of the heart.</p>

</div>

        </div>
    </section>
  )
}
