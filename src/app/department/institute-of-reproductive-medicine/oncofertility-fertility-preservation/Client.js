import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'oncofertility-fertility-preservation'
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
<h2 className={style.subHeading}>OncoFertility & Fertility Preservation</h2>

{/* page contents here  */}
<p>Getting diagnosed with cancer at a younger age should never serve as a deterrent for becoming a parent and making a dream into reality. <b>Oncofertility </b>and fertility preservation are designed, taking into consideration of the <b>reproductive </b>desire of cancer patients who come out cured after treatment. In case, of female cancer patient or a survivor, the oocytes will be preserved and even ovarian tissues in certain cases.</p>
<p>Similarly, in the case of a male patient healthy sperm will be preserved before they venture into further <b>treatment for cancer</b>. The thus preserved oocytes and sperm will be used in the <b>fertility treatments</b> later.</p>
<p><b>Fertility preservation</b> is also recommended for the patients who had undergone multiple surgeries, <b>endometriosis</b>, exposed to gonadotoxic chemicals, getting treated for autoimmune disorders, suffering from various critical blood disorders, cancer or surgery involving reproductive organs, severe trauma caused due to accident, delay in marriage or postponement in having children, transgender planning surgery, undergoing hormone therapy.</p>
<p>The success depends on the age of patient at diagnosis, type of cancer and its survival rate.</p>
<p>Either oocytes or embryos freezing requires <b>IVF </b>hormonal stimulation and egg retrieval under anesthesia. It requires min 12 to 14 days for the adequate stimulation. In the advent of recent protocols any day treatment can be started as these patients have very little time before surgery or chemoradiation.</p>
<p>For sperm or testicular biopsy in men, even 24 hrs to 48 hrs for elective freezing is enough or as an emergency procedure it can be carried out intraoperatively.</p>
<p>Younger children also need to think of freezing and saving their reproductive materials. This needs counselling and parental support.</p>
<p>At <b><Link href="/">Dr. Rela institute</Link></b> we run a Oncofertility clinic weekly where <b>IVF specialists</b> along with oncologists consult, discuss and provide you the best fertility preservation options.</p>
</div>

        </div>
    </section>
  )
}
