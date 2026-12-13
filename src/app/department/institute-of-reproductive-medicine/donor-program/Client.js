import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'donor-program'
const PAGE_NAME = 'Reproductive Medicine'

export default function Client() {
  return (
    <section className={`common_section ${style.treatmentPage}`}>
        <div className={`container section_container ${style.container}`}>
            <TreatmentSidebar
                mode="links"
                items={treatmentLinks}
                deptSlug="institute-of-reproductive-medicine"
                currentSlug={CURRENT_SLUG}
                title="Treatments & Procedures"
            />

<div className={style.content}>

{/* back to main department CTA  */}
<BackToDepartmentCTA pageName={PAGE_NAME} link="/department/institute-of-reproductive-medicine" />


{/* page heading here  */}
<h1 className={style.pageHeading}>Institute of Reproductive Medicine</h1>

{/* sub heading here  */}
<h2 className={style.subHeading}>Donor Program</h2>

{/* page contents here  */}
<h3>Donor Oocyte for IVF or ICSI</h3>
<p><b><Link href="/department/institute-of-reproductive-medicine/in-vitro-fertilization-ivf-treatment">IVF</Link></b> with donor eggs is procedure of collection of eggs from other women instead of collecting from female partner of infertile couple and these eggs will be used for <b>IVF</b> or <b><Link href="/department/institute-of-reproductive-medicine/intracytoplasmic-sperm-injection-icsi">ICSI</Link></b>. This procedure usually referred if there are any physiological or pathological factors associated with ovaries.</p>

<h3>Donor Sperms for IVF or ICSI</h3>
<p>While donor sperms are commonly utilized for <b>intrauterine insemination</b>, concomitant female factor such as tubal disease or diminished ovarian reserve may require donor sperms for <b>IVF</b> or <b>ICSI</b>.</p>

<h3>Egg Donation</h3>
<p>Poor egg quality is one of the major reasons in <b>female infertility</b>. There could be various reasons behind this condition, and it is possible for a woman to enjoy motherhood by accepting donated eggs.</p>
<p>Donating eggs has become quite common in the recent years and if you wish to donate your eggs and bring smiles to another woman, read the following: &ndash;</p>
<p>A woman willing to donate eggs should be</p>
<ul className='common_list'>
    <li>Between the age group of 21 to 28 years</li>
    <li>Well-groomed with fair complexion</li>
    <li>No medical history of <b>chronic ailments</b> and <b>life-threatening conditions</b>.</li>
    <li>If married and is already a mother, the kids should be bereft of any physical and psychological condition.</li>
    <li>Willingness to undergo all medical examination and execute needful documentation as instructed by the centre.</li>
</ul>
<p>The centre provides egg donors handsome remuneration for their services.</p>
</div>

        </div>
    </section>
  )
}
