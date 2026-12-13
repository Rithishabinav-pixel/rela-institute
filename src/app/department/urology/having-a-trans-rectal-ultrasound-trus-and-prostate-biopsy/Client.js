import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'having-a-trans-rectal-ultrasound-trus-and-prostate-biopsy'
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
<h2 className={style.subHeading}>Trans-rectal ultrasound (TRUS) and prostate biopsy</h2>

{/* page contents here  */}
<h3>What is your prostate gland?</h3>
<p>The <b><Link href="/department/urology/having-a-trans-rectal-ultrasound-trus-and-prostate-biopsy">prostate gland</Link></b> is only found in men and lies at the base of your bladder and surrounds your <b>urethra</b> (tube that carries urine and semen out of your body). Its main function is to produce a thick liquid and nutrients, which is mixed with your sperm to become semen.</p>

<h3>What is a prostate biopsy and trans-rectal ultrasound?</h3>
<p>A prostate biopsy is where small samples of tissue are taken from your prostate gland, using an <b>ultrasound</b> device to guide the doctor. Because your prostate gland is in front of your rectum (back passage), a small ultrasound probe can be inserted into your rectum and create an image of your prostate gland. This is called a <b>trans-rectal ultrasound</b> or <b>TRUS</b>. The samples that have been taken are then examined under a microscope for any abnormalities.</p>

<h3>Why do I need a prostate biopsy?</h3>
<p>You may have been advised to have a prostate biopsy because:</p>
<ul className='common_list'>
    <li><b>Urologist</b> found a lump or abnormality during a <b>digital rectal examination (DRE)</b> -finger examination of the back passage</li>
    <li>You have had a blood test showing a high level of <b>PSA (prostate-specific antigen)</b>. PSA is a protein that is released into your blood from your prostate gland. High levels of PSA may indicate cancer.</li>
</ul>
<p>The biopsy can find out whether any of your prostate cells have become cancerous. It can also diagnose other conditions such as:</p>
<ul className='common_list'>
    <li>benign prostatic hyperplasia &ndash; enlargement of the prostate</li>
    <li>Prostatitis &ndash; inflammation of the prostate, usually caused by a bacterial infection</li>
    <li><b>High grade prostatic intraepithelial neoplasia (HGPIN)</b> &ndash; a change in the cells of your prostate</li>
</ul>
<p>If you decide to go ahead, you will be asked to sign a consent form to confirm that you agree to have the procedure and understand what it involves.</p>

<h3>What are the risks?</h3>
<ul className='common_list'>
    <li>Infection (Two in 100 men will experience this). We give you antibiotics before and after your biopsy to reduce this risk.</li>
    <li>Bleeding into the urethra or bladder wall (often known as urinary clot retention) (Five in 100 men experience this.) This can make it difficult for you to pass urine, or make you pass urine frequently</li>
    <li>Bleeding from the rectum. This is common and eight out of 10 men will experience this during the first two to three days after the biopsy, but should not last more than two weeks.</li>
    <li>An <b>allergic reaction</b> to the medicine we give you. Although the risk of this is low (less than one in 1,000 men will be affected), you can reduce this risk by letting us know if you have had any previous allergic reactions to any medicines or food.</li>
    <li>Blood in your urine. Most patients will have some blood in their urine for two to three weeks after this procedure.</li>
    <li>Blood in your semen. Most patients will have some blood in their semen for up to six weeks after this procedure.</li>
</ul>

<h3>Before the procedure</h3>
<p>You should let the doctor or specialist nurse know if you:</p>
<ul className='common_list'>
    <li>are taking any medicines, particularly antibiotics or <b>anticoagulants</b> (medicine that helps to prevent blood clots from forming), including aspirin, warfarin, clopidrogrel (Plavix)</li>
    <li>have allergies to any medicines, including anaesthetic</li>
    <li>have or have ever had bleeding problems</li>
    <li>have an artificial heart valve.</li>
</ul>
<p>You should continue to take all of your medicines as normal, unless you have been told otherwise by the doctor that organised your biopsy.</p>
<p>Before the <b>biopsy</b> you will be asked to provide a specimen of your urine. This is to check whether or not you have a urine infection. If there is evidence of a urine infection your procedure may be cancelled and you will be started on antibiotics and re-booked for one to two weeks later.</p>

<h3>Procedure</h3>
<p>You need not fast for this procedure.</p>
<p>The biopsy is taken using a <b>local anaesthetic</b>. This is a medicine used to numb a specific area of your body, so it is pain free. The biopsy is usually carried out as a day case, which means you will be able to come to hospital, have the biopsy and leave on the same day. About 30 minutes before your prostate biopsy, you will be given some antibiotic tablets or injections to help prevent infection.</p>
<p>Once in the biopsy room, you will be asked to take off your trousers and pants and then lie on your left-hand side with your knees tucked up against your chest.</p>
<p>The ultrasound probe (about the size of a large finger) is inserted into your rectum/back passage and local anaesthetic injection is given by a fine needle under <b>ultrasound guidance</b>. You may feel a small stinging sensation while this liquid is being injected. This will help to reduce discomfort during the biopsy.</p>
<p>The prostate biopsy is taken with a device that contains a spring-loaded needle. The needle is inserted into the prostate gland and removes a tissue sample very quickly. Usually 12 biopsy samples are collected, although this may be more if the doctor or specialist nurse wants to take additional samples of a lump or nodule. The whole procedure takes around 5 to 10 minutes.</p>
<p>When the samples have been taken, a small antibiotic suppository will be inserted into your rectum.</p>
<p>You will be asked to rest for about four hours at home after this. Before you leave, we will give you further antibiotic tablets to prevent infection.</p>
<p>When you are at home You may have mild discomfort in the biopsy area for one or two days after the <b>biopsy</b>. You may also notice some blood in your urine for up to three weeks and blood in your stools for up to two weeks. Your semen may be discoloured (pink or brown) for up to six weeks after the biopsy.</p>
<p>You should:</p>
<ul className='common_list'>
    <li>avoid alcohol for 24 hours, as this interacts with the general anaesthetic and suppository given at the end of the procedure</li>
    <li>drink plenty of non-alcoholic fluids while you have blood in your urine.</li>
</ul>
<p>If any of the following happen, please go contact the urologist or his team immediately</p>
<ul className='common_list'>
    <li>your pain increases</li>
    <li>you have a temperature higher than 100.4&deg;F (38&deg;C)</li>
    <li>you do not pass urine for eight hours</li>
    <li>you start to pass large clots of blood</li>
    <li>you have persistent bleeding</li>
</ul>
</div>

        </div>
    </section>
  )
}
