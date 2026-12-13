import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'lpa-pda-coarctation-of-aorta-balloon-dilation-and-stenting'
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
<h2 className={style.subHeading}>LPA/PDA/Coarctation of Aorta: Balloon Dilation and Stenting</h2>

{/* page contents here  */}
<p><strong><Link href="/department/cardiology/asd-vsd-pda-collateral-device-closures">Patent Ductus Arteriosus</Link></strong> or PDA is a medical condition in which ductus arteriosus or ductus botalli, a blood vessel connecting <strong>pulmonary artery</strong> to the proximal descending aorta in the developing foetus fails to close after birth.</p>
<p><strong>Coarctation of Aorta</strong> is narrowing of the aorta and these both conditions are present at the birth.</p>
<p>The treatment usually involves <strong>balloon angioplasty</strong> often coupled with stenting for treating the narrowing down of aorta. The doctor during the procedure would insert a thin, catheter through the groin of the child and the balloon at the tip opens the narrowed aorta. Once inflated, the aorta gets widened, facilitating the normal blood flow.</p>
<p>In some cases, the doctors may use a metal mesh or a stent into aorta to prevent it from blocking again. The same procedure is followed in the case of <strong>Patent Ductus Arteriosus</strong> too but the opening will be closed with the help of catheter.</p>

</div>

        </div>
    </section>
  )
}
