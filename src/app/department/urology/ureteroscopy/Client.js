import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'ureteroscopy'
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
<h2 className={style.subHeading}>Ureteroscopy</h2>

{/* page contents here  */}
<p>You have been advised this operation because of stone in <b><Link href="/department/urology/ureteroscopy">ureter or kidney.</Link></b></p>
<p>This involves using a telescope (semi-rigid or flexible) passed into your bladder through your urethra (waterpipe) to fragment and/or remove stones from your <b>ureter or kidney.</b> We sometimes need to leave a temporary stent in your ureter after the procedure.</p>

<h3>Before the operation</h3>
<p>Your <b>urologist</b> will briefly review your history and medications, and will discuss the surgery again with you to confirm your consent.</p>
<p>You will need to see an <b>anesthetist</b> who will discuss the options of a general anesthetic or spinal anesthetic.</p>
<p>Please tell the <b>urologist</b> if you have:</p>
<ul className='common_list'>
    <li>An implanted foreign body (stent, joint replacement, pacemaker, heart valve, blood vessel graft);</li>
    <li>A regular prescription for a blood thinning agent (warfarin, aspirin, clopidogrel, rivaroxaban or dabigatran)</li>
</ul>
<p>We give a test dose of antibiotic before the operation.</p>
<p>Details of the procedure</p>
<ul className='common_list'>
    <li>We normally use a full general anesthetic and you will be asleep throughout the procedure</li>
    <li>we usually give you an injection of <b>antibiotics</b> before the procedure, after you have been checked for any allergies</li>
    <li>we put a telescope into your bladder, through your urethra (waterpipe), and use it to put a guidewire up into your kidney, past the stone in the <b>ureter</b>, using X-ray control.</li>
    <li>We then put the ureteroscope (semi-rigid or flexible) up to the level of the stone by following the guidewire</li>
    <li>We fragment the stone using an energy source; this is usually a laser but, occasionally, we use a lithoclast (a tiny pneumatic drill)</li>
    <li>Using the laser, we either &ldquo;<b>dust&rdquo; the stone</b>, leaving tiny fragments which can pass by themselves, or break it into smaller pieces (pictured) which can be removed using special grasping devices</li>
    <li>We usually insert a temporary drainage tube (a ureteric stent) into the ureter at the end of the procedure; this is normally removed in 1 weeks&rsquo; time or longer depending on the situation.</li>
    <li>Occasionally, we need to perform a &ldquo;<b>second-look</b>&rdquo; ureteroscopy at a later stage to treat residual stones</li>
    <li>Usually we put in a bladder catheter which is removed the following morning</li>
</ul>

<h3>Side effects</h3>
<ul className='common_list'>
    <li>Mild burning or bleeding on passing urine for a short time after the procedure (especially if you have a ureteric stent)</li>
    <li>Temporary insertion of a ureteric stent which needs to be removed later</li>
    <li><b>Stone recurrence</b> &ndash; 50% five to 10 years, requiring further surgery or other treatment</li>
    <li>Residual stones requiring further surgery or other treatment (more likely for stones closer to the kidney)</li>
    <li>Failed to access the ureter (or reach the stone) requiring further surgery or other treatment</li>
    <li>Temporary insertion of a bladder catheter</li>
    <li><b>Infection requiring antibiotic treatment</b></li>
    <li>Minor damage to the wall of the ureter (small perforation, mucosal abrasion, bleeding) requiring stenting or percutaneous nephrostomy</li>
    <li>Narrowing of the ureter due to delayed scar formation (stricture) which may require further treatment</li>
    <li><b>Anaesthetic problems</b> &ndash; your anaesthetist can estimate your individual risk</li>
    <li>Stent symptoms if a stent is inserted &ndash; passing urine frequently, crampy pain in lower part of abdomen, pain in back in the kidney area, pain while passing urine and occasionally blood in urine. These symptoms usually resolve within 2 to 3 days after stent removal</li>
</ul>

<h3>What can I expect when I get home?</h3>
<ul className='common_list'>
    <li>You should drink twice as much fluid as you would normally for the first 24 to 48 hours, to flush your system through and reduce the risk of infection</li>
    <li>Recovery from ureteroscopy is usually rapid; you may return to work when you are comfortable enough</li>
    <li>If you have had a stent put in, it may cause pain in your kidney area when you pass urine, or pain in your bladder; this usually settles quickly but, if you feel unwell or feverish, severe pain on passing urine, inability to pass urine or worsening bleeding you should contact the <b>urologist immediately.</b> You can reduce your risk of further stone formation by altering your diet and fluid intake.</li>
</ul>

<h3>Smoking and surgery</h3>
<p>Ideally, we would prefer you to stop smoking before any procedure. Smoking can worsen some urological conditions and makes complications more likely after surgery.</p>

<h3>Driving after surgery</h3>
<p>It is your responsibility to make sure you are fit to drive after any <b>surgical procedure</b>.</p>
</div>

        </div>
    </section>
  )
}
