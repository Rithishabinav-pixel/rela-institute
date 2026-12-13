import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'implantation-of-pacemakers'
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
<h2 className={style.subHeading}>Implantation of Pacemakers</h2>

{/* page contents here  */}
<p><strong>Pacemaker is a small electronic device</strong> that is placed in the chest for regulating slow electric problems in the heartbeat. Comprised of three parts – a pulse generator, one or more leads and an electrode on each lode, pacemaker sends signals to the heart to beat when it going dangerously low or going irregular. It is needed for the patients who suffer from the lack of electric stimulation of the <strong>heart to heart muscle</strong> and the response from heart’s chambers.</p>
<p><strong><Link href="/department/cardiology/implantation-of-pacemakers">Pacemaker </Link></strong>implantation is done under local anaesthesia. A small incision will be under the collarbone and the pacer will be slowly placed with the help of lead wire into the blood vessel and then to the heart. After it reaches inside the heart, the functioning will be tested aided by <strong>fluoroscopy </strong>and <strong>ECG</strong>. The pacemaker generator will be then placed on the non-dominant side of body (if you are right-handed person it is placed on to your left and vice-versa). The patient would be able to resume normal duties within few days.</p>

</div>

        </div>
    </section>
  )
}
