import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'pre-genetic-diagnosis-pgd-and-pre-genetic-screening-pgs'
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
<h2 className={style.subHeading}>Pre-Genetic Screening (PGD)</h2>

{/* page contents here  */}
<p><b>PGD</b> is a technique of taking biopsy from embryo and send to a lab to identify inherited disorders in the embryo before transfer.</p>

<h3>Who needs PGD?</h3>
<p>Couples with a history of serious diseases and high possibility of transmitting the same disease to their sibling&rsquo;s offspring. For example, <b>cystic fibrosis</b>, sickle cell anaemia, <b>sex linked disorders</b>, <b>thalassemia</b>.</p>

<h3>Pre-Genetic Diagnosis (PGS)</h3>
<p><b><Link href="/department/institute-of-reproductive-medicine/pre-genetic-diagnosis-pgd-and-pre-genetic-screening-pgs">PGS </Link></b>is used to find out whether the cells in an embryo contain the normal number of chromosomes, which is 46 xx</p>

<h3>Who needs PGS?</h3>
<ul className='common_list'>
    <li>Elderly women</li>
    <li>Couple undergoing <Link href="/department/institute-of-reproductive-medicine/in-vitro-fertilization-ivf-treatment"><b>IVF</b></Link>/<b><Link href="/department/institute-of-reproductive-medicine/intracytoplasmic-sperm-injection-icsi">ICSI</Link></b> because they have severe male factor infertility</li>
    <li>Women with history of multiple miscarriages</li>
    <li>Fetal death in previous pregnancy</li>
    <li>Baby born with <b>abnormalities</b> in previous pregnancy</li>
</ul>
<p>This test is performed before embryo transfer</p>
</div>

        </div>
    </section>
  )
}
