import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'urethral-stricture'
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
<h2 className={style.subHeading}>Urethral Stricture</h2>

{/* page contents here  */}
<p>A <b><Link href="/department/urology/urethral-stricture">urethral stricture</Link></b> is scarring in or around the urethra (urine pipe draining urine out from the bladder) that narrows or blocks the passageway through which urine flows from the bladder. The length of strictures varies from less than 1 cm to the full length of the urethra and is much more common in men than in women and can occur anywhere between the <b>bladder</b> and the tip of the penis. In addition to uncomfortable urinary symptoms such as reduced urine flow rate and more frequent urination, a <b>urethral stricture</b> can lead to complications that include urinary tract infections, prostate infections, complete blockage of urine and kidney damage.</p>

<h3>Causes</h3>
<p>The stricture results from</p>
<ul className='common_list'>
    <li><b>Inflammation</b> for e.g. radiotherapy</li>
    <li>Infection &ndash; sexually transmitted diseases such as gonorrhoea or chlamydia</li>
    <li><b>Injury</b> &ndash; road traffic accidents, placement of a catheter, endoscope, or other foreign body, after prostate surgery or removal of kidney stones, or following reconstructive surgery for congenital abnormalities in children</li>
</ul>
<p>In many cases, though, the cause is not apparent.</p>

<h3>Symptoms</h3>
<p><b>Symptoms of urethral strictures</b> are mostly urinary &ndash; painful urination, reduced urine output, slow urine stream, spraying of the stream, incomplete emptying of the bladder, and inability to pass urine, dribbling of urine, Frequency sometimes occurs (needing to pass urine more often than normal), urine infections, reduced force of ejaculation etc. Urinary tract infections are also common, and blood will occasionally appear in the urine.</p>

<h3>Tests</h3>
<p>Diagnostic tests include urinalysis, urine cultures, uroflowmetry studies (measuring the flow from the bladder), and post-void residual studies, in which an <b>ultrasound measures</b> the amount that is left after a normal voiding. A look into the urethra by a special thin telescope called a cystoscope will be needed to assess the stricture.</p>
<p>The ascending urethrogram or AUG and antegrade urethrogram are imaging techniques that can help to pinpoint the length, position, and severity of the stricture. This involves injecting contrast in to the urine pipe and taking x-rays.</p>

<h3>Treatment Options</h3>
<p>Treatment is usually advised to improve the flow rate of urine, to ease symptoms and to prevent possible complications. The choice of treatment depends largely on the length and severity of the stricture. In minor cases in which the complication risk is low, doing nothing may be the best option; more moderate or severe cases are best addressed using either a minimally invasive or <b>open surgical approach.</b></p>

<h4>Urethral dilatation</h4>
<p>It involves gradually stretching the stricture using instruments inserted in to the urine pipe. It can be done under local or general anaesthetic. It can recur after dilatation and therefore, a repeat dilation is commonly needed every so often when symptoms recur. (Some people are given a <b>self-lubricating tube (catheter)</b> which they insert themselves regularly to keep a stricture dilated.)</p>

<h4>Internal Urethrotomy</h4>
<p>In this procedure, a thin telescope is passed into the urethra to see exactly where the stricture is. This is done during a <b>general anaesthetic</b>. A tiny knife is then passed down the telescope to cut along the stricture. This widens the narrowed stricture. You will get relief of symptoms from this procedure. About half of people are cured for good by this procedure. However, like dilation, the stricture may re-form and the procedure may have to be repeated from time to time in some cases.</p>
<p><b>Cutting the stricture</b> with a laser can also be done</p>

<h4>Anastomotic urethroplasty</h4>
<p>Surgically removing the stricture and then re-joining the ends are done for shorter strictures</p>

<h4>Augmentation urethroplasty</h4>
<p>The structured area is <b>opened and the urethra widened</b> by skin taken from inner lining of urethra (buccal mucosal urethroplasty), scrotum (dartos flap) or penile skin (for penile strictures). As a rule, there is a high success rate in curing symptoms with these operations.</p>
</div>

        </div>
    </section>
  )
}
