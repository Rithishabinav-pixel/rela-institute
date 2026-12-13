import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'urinary-incontinence'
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
<h2 className={style.subHeading}>Urinary Incontinence</h2>

{/* page contents here  */}
<p><b><Link href="/department/urology/urinary-incontinence">Urinary incontinence</Link></b> is the unintentional passing of urine.</p>
<p>There are several types of urinary incontinence</p>
<ul className='common_list'>
    <li>Stress incontinence &ndash; when urine leaks out at times when your bladder is under pressure; for example, when you cough or laugh, sneeze, do heavy lifting or exercise</li>
    <li><b>Urge incontinence</b> &ndash; when urine leaks as you feel a sudden, intense urge to pass urine, or soon afterwards</li>
    <li>Overflow incontinence (<b>chronic urinary retention</b>) &ndash; when you&rsquo;re unable to fully empty your bladder, which causes frequent leaking It&rsquo;s also possible to have a mixture of both stress and urge urinary incontinence.</li>
</ul>
<p><b>Urinary incontinence</b> is a common problem but many people are embarrassed to talk about it.</p>
<p>Urinary incontinence can usually be diagnosed after a consultation with your urologist, who will ask about your symptoms and may carry out a pelvic examination (in women) or rectal examination (in men).</p>
<p>You may also be suggested you keep a diary in which you note how much fluid you drink and how often you have to urinate.</p>

</div>

        </div>
    </section>
  )
}
