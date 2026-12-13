import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'embryo-donation-and-surrogacy'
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
<h2 className={style.subHeading}>Embryo Donation And Surrogacy</h2>

{/* page contents here  */}
<p>It is natural for all couples to have a child of their own but in a very few instances, <b>fertilization</b> attempts may not yield desired results. In such cases, <b>embryo donation</b> is an exciting new option that is being made available in <b>modern infertility treatments</b>.</p>
<p>It is strongly recommended in case of both partners dealing with serious infertility or other health conditions. Men with absolutely no sperm or azoospermia, testicular cancer, undergoing <b>chemotherapy</b> etc and female with poor egg quality, <b>advanced reproductive</b> age or premature menopause, can opt for <b><Link href="/department/institute-of-reproductive-medicine/donor-program">donor embryo</Link></b> that is fertilized with the use of donor sperm or donor eggs.</p>

<h3>SURROGACY (ONLY FOR INDIAN CITIZENS)</h3>
<p><b>Surrogacy</b> is not an alien term in India anymore. It has become quite popular in the last few years and has come like a boon for countless number of childless couples. <Link href="/department/institute-of-reproductive-medicine/embryo-donation-and-surrogacy">Surrogacy</Link> or being a surrogate mother is an arrangement in which a healthy woman carries and delivers a child for another couple or person.</p>
<p>As per the law of the land, India strictly allows only <b><Link href="/department/institute-of-reproductive-medicine/embryo-donation-and-surrogacy">gestational surrogacy</Link></b> and is strictly monitored by laws.</p>
<p>Under this procedure, the embryo created through <b><Link href="/department/institute-of-reproductive-medicine/in-vitro-fertilization-ivf-treatment">IVF</Link></b> or <b><Link href="/department/institute-of-reproductive-medicine/intracytoplasmic-sperm-injection-icsi">ICSI</Link></b> using intended parents&rsquo; egg and sperm is placed into the uterus of the surrogate. This means the child is genetically unrelated to the surrogate or <b>gestational</b> carrier.</p>
<p>In few cases, the donor sperm, eggs, embryo may also be used based on the requirements only after getting a due consent from the intending parents.</p>
<p>Dr Rela Hospital strictly adheres to the guidelines as defined in The Assisted Reproductive Technologies (Regulation) Bill &ndash; 2010 issued by <b>Indian Council of Medical Research (ICMR)</b>, New Delhi.</p>
<ul className='common_list'>
    <li>The pre-requisite for the <b>surrogate</b> is to be between the age of 23 to 35 years of age, already with a child as it helps the surrogate understand the challenges faced in the pregnancy.</li>
    <li>The newly drafted policy clearly mentions that the surrogate must be the close relative of the intending parents like sister-in-law, etc.</li>
    <li>The surrogate must undergo basic <b>screening tests</b> as well as screening for infectious diseases and <b>Thalassemia</b>.</li>
    <li>The first step involved is to undergo the <b>IVF</b> cycle for the embryo implantation in the surrogate.</li>
    <li>The intended parents can visit the hospital during the expected date of confirmation of pregnancy of the surrogate.</li>
    <li>The commissioned parents-to-be will be updated about the progress of <b>surrogate</b> mother on a regular basis and will be under the care of efficient doctors.</li>
    <li>The baby will be handed over to the genetic parents immediately after the birth.</li>
</ul>
<p>Foreign Nationals please note as per the directive of <b>ICMR</b>, New Delhi dated 27 Oct 2015, all Infertility Centres in India have been asked to stop providing <b><Link href="/department/institute-of-reproductive-medicine/embryo-donation-and-surrogacy">Surrogacy Services</Link></b> to any Foreign Nationals with immediate effect.</p>

<h4>For more details read: The Surrogacy Regulation Bill, 2019.</h4>
</div>

        </div>
    </section>
  )
}
