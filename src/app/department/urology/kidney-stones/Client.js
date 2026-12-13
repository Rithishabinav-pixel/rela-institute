import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'kidney-stones'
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
<h2 className={style.subHeading}>Kidney Stones</h2>

{/* page contents here  */}
<p><b>Kidney stones in the urinary tract</b> are common, between 8-15% of people will get a kidney stone in their lifetime. They can occur at any point along the urinary tract, but they are most commonly found in the kidney, ureter and bladder. <b><Link href="/department/urology/ureteric-stones">Ureteric stones</Link></b> are discussed differently under ureteric stones.</p>
<p>Stones are formed in the kidney. From the <b>kidney </b>they may gradually grow and then move from the kidney into the ureter (pipe connecting the kidney to the bladder).</p>
<p>Once someone has had a kidney stone there is a 50% chance they will form a further stone within five-ten years.</p>

<h3>How do kidney stones form?</h3>
<p>The <b>kidneys&rsquo; function</b> is to filter the blood and remove unwanted chemicals. These chemicals are passed out in the urine, and some are able to form crystals. The crystals grow to become stones. Crystals, and indeed stones, form more readily when the urine is very concentrated (golden in colour).</p>

<h3>Types of stones</h3>
<p>The main composition of stones is calcium oxalate. Sometimes uric acid stones or phosphate stones form and very rarely cystine stones form.</p>

<h3>Symptoms of kidney stones</h3>
<p><b>Small stones</b> in the kidney may give rise to no symptoms at all. However, kidney stones may grow up to several centimetres in size and give rise most commonly to pain, recurrent urine infections and <b>blood in the urine.</b></p>

<h3>Diagnosing kidney stones</h3>
<p>The diagnosis of stones is normally made based on the symptoms outlined above. To confirm the presence of a kidney stone, urine is taken to look for blood and to exclude a urine infection. We will usually arrange a <b>CT scan</b>. This will identify the site and size of the stone, which dictates how the kidney stone is then treated.</p>

<h3>Investigating kidney stone formers</h3>
<p>Most patients if they have a <b>single stone</b> episode only require a simple blood test to check the calciumandurate in the blood. However, if the stones have come back, there is more than one stone, there is a family history of stone formation or an underlying medical condition that predisposes to stone formation, then a more extensive investigation called a 24-hour metabolic stone screen will be arranged. This involves collecting urine over a 24-hour period and then the chemicals within the urine can be measured to see if there is an underlying cause for the stone formation.</p>

<h3>Kidney Stone Treatment</h3>
<h4>Medical Treatment for Kidney Stone</h4>
<p>Only <b>uric acid stones</b> can be treated with oral medications to dissolve it. There are no oral medicines to dissolve <b>calcium oxalate stones</b>.</p>

<h4>Surgical Treatment for Kidney Stone</h4>
<p>The main kidney stone treatment options are <b>Flexible ureteroscopy </b>and laser stone fragmentation, ESWL and PCNL/Mini PCNL for stones in the kidney. The urologist will determine which is the right kidney stone treatment for you based on the size, position and likely composition of the stone</p>
<p><Link href="/department/urology/team">Urology Hospital near me</Link> | <Link href="/department/urology/team">Urology Doctor near me</Link> | <Link href="/department/urology/team">Urologist near me</Link></p>
</div>

        </div>
    </section>
  )
}
