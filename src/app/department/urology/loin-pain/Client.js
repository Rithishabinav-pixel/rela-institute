import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import Accordion from '@/app/components/DepartmentComponents/Accordion/Accordion'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'loin-pain'
const PAGE_NAME = 'Urology'

const faqData = [
    {
        title: 'What is loin pain?',
        content: 'Blood in the urine is a sign of loin pain. The amount of blood is so small that it cannot be seen but identified at the clinic when the urine is examined',
    },
    {
        title: 'Where is loin pain felt?',
        content: 'Loin pain is felt above the belly button and around the sides of the body. It can differ from person to person',
    },
    {
        title: 'What causes pain in the left loin?',
        content: 'Renal biopsy, and other clinical issues like draining issues, renal pelvis, haemophilia, sickle cell infection, or glomerulonephritis are the causes of loin pain',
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
<h2 className={style.subHeading}>Loin Pain</h2>

{/* page contents here  */}
<p><Link href="/department/urology/loin-pain"><b>Loin pain</b></Link> is a common reason why patients come to a urologist.</p>

<h3>Causes of Loin Pain</h3>
<p>The potential underlying causes are extensive (see below-list not exhaustive). The most common include <b>UTI</b>, renal or ureteric stones and musculoskeletal problems.</p>

<h4>Loin pain urinary tract causes:</h4>
<ul className='common_list'>
    <li>UTI including Pyelonephritis</li>
    <li><b>Renal calculus</b></li>
    <li>Renal tumour</li>
    <li>Glomerulonephritis (rare)</li>
    <li>Polycystic kidney disease (rare)</li>
</ul>

<h4>Loin pain other causes:</h4>
<ul className='common_list'>
    <li><b>Muscular strain</b></li>
    <li>Thoracic/lumbar spine nerve root pain</li>
    <li>Rib fracture</li>
    <li>Shingles</li>
    <li><b>Retroperitoneal fibrosis</b></li>
    <li>Pulmonary embolism</li>
    <li>Pneumonia</li>
    <li>Diverticulitis</li>
    <li>Cholecystitis</li>
    <li>Pancreatitis</li>
    <li>Duodenal ulcer with perforation</li>
    <li>Aortic aneurysm rupture</li>
    <li>Myocardial Infarction/ heart attack</li>
</ul>

<h3>Tests for Loin Pain</h3>
<p>The <b>urologist </b>is likely to arrive at a clinical diagnosis after examination but may ask for further tests like urine routine test, blood test including creatinine (to assess renal function), <b>ultrasound/CT </b>scan of the abdomen.</p>
<p>Based on the diagnosis appropriate treatment will be recommended by the <b>urologist</b>.</p>

<h4>UTI</h4>
<p>The loin pain occurs in <b>UTI </b>usually due to spread of infection from bladder to kidneys or can happen due to primary kidney infection itself. Stone or structural abnormalities of urinary tract itself are primary causes of spread of <b>infection to kidneys</b>. If obstruction to urinary tract occurs along with the infection then investigation and treatment are indicated urgently according to the cause.</p>

<h4>Stones</h4>
<p><b>Stones </b>can be a source of infection. Patients get recurrent infections or more seriously infection can occur in an obstructed kidney due to stones which needs to be dealt with urgently.</p>
<p>Persistent infection in urine can cause a stone to form called <b>phosphate stones</b> (CAMP or <b>triple phosphate stones</b>) and can take the form of staghorn stones. If these stones are not treated immediately, then they can enlarge rapidly and destroy the <b>kidney </b>and the infection will not go away unless the stone is cleared completely.</p>

</div>

        </div>
    </section>

<Accordion AccordionData={faqData} title={"Frequently Asked Questions"} text="" bg={`gray_bg`} />

    </>
  )
}
