import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'urinary-tract-infections'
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
<h2 className={style.subHeading}>Urinary Tract Infections</h2>

{/* page contents here  */}
<p><b><Link href="/department/urology/urinary-tract-infections">Urinary tract infection (UTI)</Link></b> is an infection from microbes. These are organisms that are too small to be seen without a microscope. Most UTIs are caused by bacteria, but some are caused by fungi and in rare cases by viruses. UTIs are among the most common infections in humans.</p>
<p>A <b>UTI </b>can happen anywhere in your urinary tract. Most UTIs only involve the urethra and bladder, in the lower tract. However, <b>UTIs </b>can involve the ureters and kidneys, in the upper tract. Although upper tract UTIs are more rare than lower tract UTIs, they&rsquo;re also usually more severe.</p>

<h3>What are the symptoms?</h3>
<p><b>Symptoms of a UTI </b>depend on what part of the urinary tract is infected.</p>
<p><b>Lower tract UTIs</b> affect the urethra and bladder.</p>
<p><b>Symptoms of a lower tract UTI include</b></p>
<ul className='common_list'>
    <li>Burning with urination</li>
    <li>Increased frequency of urination without passing much urine</li>
    <li>Increased urgency of urination</li>
    <li><b>Bloody urine</b></li>
    <li>Cloudy urine</li>
    <li>Urine that looks like cola or tea</li>
    <li>Urine that has a strong odor</li>
    <li><b>Pelvic pain in women</b></li>
    <li><b>Rectal pain in men</b></li>
</ul>
<p><b>Upper tract UTIs</b></p>
<p>They affect the <b>kidneys</b>. These can be potentially life threatening if bacteria move from the infected kidney into the blood. This condition, called <b>urosepsis</b>, can cause dangerously low blood pressure, shock, and death.</p>
<p><b>Symptoms of an upper tract UTI include</b></p>
<ul className='common_list'>
    <li>Pain and tenderness in the upper back and sides</li>
    <li>Chills</li>
    <li>Fever</li>
    <li>Nausea</li>
    <li>Vomiting</li>
</ul>

<h3>What are the Causes and risk factors of an UTI</h3>
<ul className='common_list'>
    <li>Age &mdash; older adults are more likely to get UTIs</li>
    <li>Reduced mobility after surgery or prolonged bed rest</li>
    <li>Kidney stones</li>
    <li>A previous UTI</li>
    <li><b>Urinary tract obstructions</b> or blockages, such as an enlarged prostate, kidney stones, and certain forms of cancer</li>
    <li>Prolonged use of urinary catheters, which may make it easier for bacteria to get into your bladder</li>
    <li>diabetes, especially if poorly controlled, which may make it more likely for you to get a UTI</li>
    <li>Pregnancy</li>
    <li>Abnormally developed <b>urinary structures</b> from birth</li>
    <li>A weakened immune system</li>
    <li>Additional risk factors in women include naturally shorter urethra and decrease in estrogen levels. However, UTIs happen much more frequently in women than in men. The ratio is 8:1. This means that for every eight women who have <b>UTIs</b>, only one man does</li>
</ul>

</div>

        </div>
    </section>
  )
}
