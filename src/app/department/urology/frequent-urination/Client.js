import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'frequent-urination'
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
<h2 className={style.subHeading}>Frequent Urination</h2>

{/* page contents here  */}
<p><Link href="/department/urology/frequent-urination"><b>Frequent urination </b></Link>also called frequency means having an urge to pass urine more often than usual. It can disrupt one&rsquo;s normal routine, interrupt the sleep cycle, and it can be a sign of an underlying medical condition.It is normally only a problem if it affects a person&rsquo;s quality of life or interferes with your routine work.</p>
<p>Frequency usually refers to day time frequency and nocturia refers to frequency during night time.</p>
<p>There are no strict criteria for frequency and the frequency varies between individuals depending on their fluid intake. It is what the individual perceives as frequency that matters. Most will agree that voiding more than 7 times in a period of 24 hours while drinking about 2 litres of fluid.</p>
<p><b>Frequent urination</b> can be associated with the following complaints also:</p>
<ul className='common_list'>
    <li><b>Urgency:</b> It is the complaint of a sudden, compelling desire to pass urine which is difficult to postpone.</li>
    <li><b>Urge incontinence:</b> It is the complaint of involuntary leakage of urine accompanied by or immediately preceded by urgency</li>
    <li><b>Nocturia:</b> Getting up more than once to pass urine after one goes to sleep.</li>
</ul>

<h3>Possible causes</h3>
<ul className='common_list'>
    <li><b>Kidney or ureter problems</b></li>
    <li>Bladder or kidney stones</li>
    <li>Urinary bladder problems including bladder cancer, overactive bladder, Interstitial cystitis etc</li>
    <li>Urinary tract infection including sexually transmitted infection (STI)</li>
    <li>Urinary incontinence</li>
    <li>Prostate gland problems</li>
    <li><b>Urethral stricture</b></li>
    <li>Diabetes mellitus</li>
    <li>Diabetes insipidus</li>
    <li>Pregnancy</li>
    <li>Anxiety</li>
    <li>Medication, for example, diuretics that make you urinate fluid from your body</li>
    <li>Stroke and other brain or nervous system conditions</li>
    <li>Tumour or mass in the pelvic area</li>
    <li>Radiation of the pelvis, such as during cancer treatment</li>
    <li>Colon diverticulitis</li>
</ul>

<h3>Tests</h3>
<ul className='common_list'>
    <li>May include</li>
    <li>Urine analysis to identify any abnormality in the urine</li>
    <li>Ultrasound, for a visual image of the kidneys</li>
    <li>A plain film <b>X-ray or CT scan</b> of the abdomen and pelvis</li>
    <li><b>Neurological </b>tests to detect any nerve disorder</li>
    <li>Testing for STIs</li>
    <li>A man or woman may be referred to a urologist, or a woman may be referred to a gynaecologist.</li>
    <li>Urodynamic tests</li>
</ul>

<h3>Treatment</h3>
<p><b>General treatment</b></p>
<ul className='common_list'>
    <li><b>Kegel exercises:</b> Regular daily exercises, often done around pregnancy, can strengthen the muscles of the pelvis and urethra and support the bladder. For best results, perform Kegel exercises 10 to 20 times per set, three times a day, for at least 4 to 8 weeks</li>
    <li><b>Biofeedback:</b> Used alongside Kegel exercises, this enables the patient to become more aware of how their body functions. This increased awareness can help the patient improve their control of their pelvic muscles</li>
    <li><b>Bladder training:</b> This involves training the bladder to hold urine longer. Training usually lasts 2 to 3 months</li>
    <li><b>Monitoring fluid intake:</b> This may show that drinking a lot at certain times is the main cause of frequent urination</li>
</ul>

<h3>Specific treatment</h3>
<p>Treatment will depend on the underlying cause</p>
</div>

        </div>
    </section>
  )
}
