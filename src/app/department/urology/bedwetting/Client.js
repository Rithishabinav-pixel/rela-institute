import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import Accordion from '@/app/components/DepartmentComponents/Accordion/Accordion'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'bedwetting'
const PAGE_NAME = 'Urology'

const faqData = [
  {
    title: 'What age is bedwetting a problem?',
    content: <p>After the age of 7, bedwetting might be a problem. Get consulted with a doctor for better advise</p>,
  },
  {
    title: 'What causes bed-wetting at age 12?',
    content: <p>Diabetes or constipation may be the cause of bed-wetting at the age of 12</p>,
  },
  {
    title: 'How can I stop bedwetting?',
    content: (
      <ul className='common_list'>
        <li>Reduce drinking water before bed</li>
        <li>Go to the bathroom before getting into bed.</li>
        <li>Easy access to the toilet</li>
        <li>Appreciate child for not bedwetting</li>
        <li>Use absorbent pants while sleeping</li>
      </ul>
    ),
  },
]

export default function Client() {
  return (
    <>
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
<h2 className={style.subHeading}>Bedwetting</h2>

{/* page contents here  */}
<p><b>Bedwetting </b>&ndash; also called nighttime incontinence or nocturnal enuresis &ndash; is passing urine in the night time in the bed while sleeping without realizing it.</p>
<p>The causes are different in adults and children.</p>

<h3>Adult bedwetting causes</h3>
<ul className='common_list'>
    <li>Medications are also known to increase bedwetting in adults as hypnotics, insomnia medications, and psychiatric medications such as thioridazine, clozapine and risperidone.</li>
    <li>Diabetes</li>
    <li>Urinary tract stones</li>
    <li>Parkinsonism</li>
    <li>Stroke</li>
    <li>Prostate cancer</li>
    <li>Prostate enlargement</li>
    <li>Chronic retention with an overflow of urine</li>
    <li>Bladder cancer or obstructive sleep apnea.</li>
</ul>
<p>Sometimes there are hormone abnormalities like decreased secretion of a hormone called Anti-diuretic hormone which causes excessive urine production in the night time.</p>

<h3>Causes of bedwetting in Children?</h3>
<p>All children are incontinent at birth and gradually retain control of the bladder as they grow. Most kids are fully toilet trained and can hold urine for sufficient periods of time by age 5. Generally, <b>bed-wetting </b>before age 7 is not a concern. At this age, your child may still be developing nighttime bladder control. If bedwetting continues beyond that age you will need to see an <b><Link href="/department/urology/team">urologist </Link></b>or a <Link href="/department/institute-of-advanced-paediatrics/team">pediatrician</Link>.</p>
<p>Generally, the causes can be distributed to three different reasons based on which the treatments are devised</p>
<ul className='common_list'>
    <li>Deep sleep that the child is not able to realize that the bladder is full</li>
    <li>Excessive urine production from the kidneys due to deficiency of ADH hormone</li>
    <li>Sleep apnea</li>
    <li>Diabetes</li>
    <li>Overactive bladder in which there are associated day time symptoms also -small bladder</li>
    <li>Urinary infection</li>
    <li>chronic constipation</li>
    <li>Structural problems in urinary tract or neurological system</li>
    <li>Stress and anxiety</li>
    <li>Family history</li>
    <li>Attention-deficit/hyperactivity disorder (ADHD) are risk factors for bedwetting.</li>
</ul>

<h3>What is required for the diagnosis?</h3>
<ul className='common_list'>
    <li>Physical exam</li>
    <li>Discussion of symptoms, fluid intake, family history, bowel and bladder habits, and problems associated with bed-wetting</li>
    <li>Urine tests to check for signs of an infection or diabetes</li>
    <li><b>X-rays</b> or other imaging tests of the <b>kidneys or bladder</b> to look at the structure of the urinary tract</li>
    <li>Other types of urinary tract tests or assessments, as needed</li>
</ul>

<h3>Treatment In children</h3>
<p>It depends on the cause</p>

<h3>General lifestyle measures</h3>
<ul className='common_list'>
    <li><b>Limit fluids in the evening</b></li>
    <li><b>Avoid beverages and foods with caffeine especially in the evening</b></li>
    <li><b>Encourage double voiding before bed</b><br/>Double voiding is urinating at the beginning of the bedtime routine and then again just before falling asleep. Remind your child that it&rsquo;s OK to use the toilet during the night if needed. Use small night lights, so your child can easily find the way between the bedroom and bathroom and they are not afraid to get up and pass urine in the night time.</li>
    <li><b>Encourage regular toilet use throughout the day</b><br/>During the day and evening, suggest that your child urinate every two hours or so, or at least often enough to avoid a feeling of urgency.</li>
    <li><b>Prevent rashes due to urine leakage</b></li>
</ul>

<h3>Moisture alarms</h3>
<p>These small, battery-operated devices connect to a moisture-sensitive pad on your child&rsquo;s pajamas or bedding. When the pad senses wetness, the alarm goes off. It often takes one to three months to see any type of response and up to 16 weeks to achieve dry nights.</p>

<h3>Medication</h3>
<p><b>Slow nighttime urine production</b> &ndash; The <b>drug desmopressin (DDAVP)</b> reduces urine production at night.</p>
<p><b>Calm the bladder</b> &ndash; If your child has a small bladder, an <b>anticholinergic drug</b> such as oxybutynin may help reduce bladder contractions and increase bladder capacity, especially if wetting also occurs during the daytime also.</p>

</div>

        </div>
    </section>

<Accordion AccordionData={faqData} title={"Frequently Asked Questions"} text="" bg={`gray_bg`} />

    </>
  )
}
