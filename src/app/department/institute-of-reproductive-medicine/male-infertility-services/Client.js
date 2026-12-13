import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'male-infertility-services'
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
<h2 className={style.subHeading}>Male Infertility Services (TESA | PESA | CASA)</h2>

{/* page contents here  */}
<h3>Andrology</h3>
<p><b>Andrology </b>deals with male reproductive health besides <b>urological problems</b>. The specialist in this area will perform corrective surgeries related to connective tissues of male genitalia, vasectomy, vasovasostomy etc. It also primarily deals with male infertility, sexual dysfunction etc.</p>

<h3>Testicular Sperm Aspiration (TESA)</h3>
<p><b>Testicular Sperm Aspiration</b> is performed on those male patients who have azoospermia (no sperm) to ejaculate. Under this procedure, the sperm will be directly retrieved from testis or epididymis. It is usually done under local anesthesia.</p>

<h3>Percutaneous Epididymal Sperm Aspiration (PESA)</h3>
<p><b>Percutaneous Epididymal Sperm Aspiration</b> is done to take count of sperm in those patients suffering from blockage often caused due to previous vasectomy or infection.</p>

<h3>Computer Assisted Semen Analysis (CASA)</h3>
<p>Also known as <b>Seminogram, Computer Assisted Semen</b> Analysis gives a detailed information about various parameters like volume of sperm during ejaculation, motility and concentration, pH, appearance of the sperm. In this procedure, the sperm specimen attached to microscope under high-definition videos feeds data into the computer for better and accurate analysis which in turn helps the specialist in devising treatment plan.</p>

</div>

        </div>
    </section>
  )
}
