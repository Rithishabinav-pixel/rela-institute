import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'blood-in-urine'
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
<h2 className={style.subHeading}>Blood in Urine</h2>

{/* page contents here  */}
<p>Patients can present to an <b>urologist </b>because they have noticed blood in the urine(visible haematuria), or after being referred by another doctor because urine routine tests have shown blood under the microscope (microscopic haematuria).</p>
<p>There is a poor correlation between the degree of <b>haematuria </b>and the severity of any underlying cause and hence any amount of blood in the urine has to be investigated.</p>
<p>Blood in the urine can come from anywhere in the urinary tract: from the kidneys at the top down to the urethra (tube that carries urine from the bladder to the exterior).</p>
<p>There is a very long list of possible causes, but infections, stones, tumours (<b>kidney cancer, bladder cancer, prostate cancer</b>) or trauma (injury) account for the majority of cases.</p>
<p>The most common cause of a false positive finding of haematuria is contamination of the urine sample with <b>menstrual blood</b>. Certain food dyes and beetroot can also make the urine red.</p>
<p>Several drugs such as Pyridium (for pain relief of the urinary tract) and the anti-tuberculosis drug rifampicin change the colour of the urine to orange and can be confused with haematuria.</p>

<h4>Investigations</h4>
<p>All cases of <b>haematuria </b>should be fully investigated in order to identify the underlying cause.</p>
<p>Your urologist will examine you and do further tests like urine routine analysis(if not done already), urine culture, blood test to check renal function and haemoglobin levels and ultrasound or <b>CT scan</b> of the abdomen. Depending on the cause, you may be advised to get a cystoscopy done.</p>

<h4>Treatment</h4>
<p>There is no single <b><Link href="/department/urology/blood-in-urine">treatment of haematuria</Link></b>, as different causes will be treated differently. In cases of very heavy haematuria, the blood in the urine can form clots that can block the urethra and prevent bladder emptying. This leads to the painful condition of clot retention. In these instances, it is often necessary to admit the patient and insert a large catheter and to irrigate the bladder with fluid to remove the clots. This is a temporary measure; the underlying cause will still need to be addressed as in any other case.</p>
</div>

        </div>
    </section>
  )
}
