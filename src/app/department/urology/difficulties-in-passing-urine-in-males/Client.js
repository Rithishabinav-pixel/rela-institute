import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'difficulties-in-passing-urine-in-males'
const PAGE_NAME = 'Urology'

export default function Client() {
  return (
    <section className={`common_section ${style.treatmentPage}`}>
        <div className={`container section_container ${style.container}`}>
            <TreatmentSidebar
                mode="links"
                items={treatmentLinks}
                deptSlug="urology"
                currentSlug={CURRENT_SLUG}
                title="Treatments & Procedures"
            />

<div className={style.content}>

{/* back to main department CTA  */}
<BackToDepartmentCTA pageName={PAGE_NAME} link="/department/urology" />

{/* page heading here  */}
<h1 className={style.pageHeading}>Department of Urology</h1>

{/* sub heading here  */}
<h2 className={style.subHeading}>Difficulties in passing urine in males</h2>

{/* page contents here  */}
<p><b><Link href="/department/urology/difficulties-in-passing-urine-in-males">Difficulties in passing urine</Link></b> in males can be due to Urinary tract infections, prostate problems in older people and urethral stricture in younger people and ureteric stones. In some people, more than one condition is present.</p>
<ul className='common_list'>
    <li><b>Difficulties experienced may be in the form of: </b>Hesitancy- difficulty in initiating urine stream- patients stand in toilet for long time to begin passing urine</li>
    <li><b>Poor stream or flow and prolonged voiding:</b> Patients take a long time to pass urine and with pass reduced pressure and thin stream or in double stream</li>
    <li><b>Terminal dribbling:</b> Urine comes out in drips and drops at the end of urination.</li>
    <li><b>Post void dribble:</b> Urine stains the underpants after you have finished passing urine</li>
    <li><b>Feeling of incomplete emptying:</b> Patients feel the need to pass urine again after finishing urination once</li>
    <li><b>Inability to pass urine:</b> If you have been unable to pass urine at all then you can be in urinary retention or less commonly in kidney failure- you will need to contact an urologist or go to hospital immediately.</li>
</ul>
</div>

        </div>
    </section>
  )
}
