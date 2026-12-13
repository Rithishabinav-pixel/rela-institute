import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'intracytoplasmic-sperm-injection-icsi'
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
<h2 className={style.subHeading}>Intracytoplasmic Sperm Injection (ICSI)</h2>

{/* page contents here  */}
<p><b>Intracytoplasmic sperm injection</b> known as <b>ICSI</b> in its short form is a procedure in which each single sperm is directly injected into the egg, for fertilization. ICSI is a further advanced technique when compared to <b>IVF</b>. In IVF, the sperm sample and eggs are placed in a glass dish and are allowed to fertilize. If the sperm fails to be motile and do not fuse with the egg, doctors opt for ICSI to ensure desired results. In ICSI, a well-trained <b>embryologist</b> injects a single sperm into the egg with a hollow needle.</p>

<h3>Who needs ICSI?</h3>
<p><b>ICSI</b> primarily deals with male infertility</p>

<h4>Male Infertility</h4>
<ul className='common_list'>
    <li>Total motile sperm count less than 5 million with less than 4% normal <b>Morphology</b></li>
    <li>Low sperm motility</li>
    <li>No or poor fertilization in two <b>IVF</b> cycle when total motile sperm count &gt;10 million</li>
    <li>Ejaculation problems, in which the sperm is collected surgically from the testicles.</li>
    <li>Nil sperms due to blockage somewhere in the reproductive tract &ndash; In this condition surgically sperms will be retrieved and use for <b>ICSI</b>.</li>
</ul>
<p>At our center we have efficient cryopreservation of small number of retrieved spermatozoa from men suffering from non &ndash; obstructive azoospermia by which we can avoid repeated <b>surgical procedures for retrieval of sperms</b>.</p>

<h4>Female Infertility</h4>
<ul className='common_list'>
    <li>Failure to produce enough eggs, even after stimulation</li>
    <li>Unsuccessful IUI, IVF</li>
</ul>

<h3>What is the success rate of ICSI?</h3>
<p>Infertility experts strongly vouch by the success rate of <b>ICSI</b> when compared to conventional <b>IVF</b> and it is rated more than 70% to 80%.</p>

<h3>What is PICSI?</h3>
<p>PICSI is a method of selecting the <b>best quality sperm for fertilization</b> before injection into the egg.</p>

<h4>Who needs PICSI?</h4>
<ul className='common_list'>
    <li>Who has failure or <b>low fertilization with ICSI method</b>.</li>
    <li>Repeated miscarriages</li>
    <li>Who has high DFI levels in semen (high level of DFI has shown less chances of fertilization, poor embryo quality, and less implantation chances).</li>
</ul>

<h4>Advantages of PICSI</h4>
<ul className='common_list'>
    <li>Quality of embryo will be more with this method</li>
    <li>Better chances of implantation and pregnancy</li>
</ul>
</div>

        </div>
    </section>
  )
}
