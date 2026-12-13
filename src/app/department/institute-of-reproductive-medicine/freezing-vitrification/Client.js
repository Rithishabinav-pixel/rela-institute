import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'freezing-vitrification'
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
<h2 className={style.subHeading}>Freezing & Vitrification</h2>

{/* page contents here  */}
<h3>Freezing Oocyte & Sperm</h3>
<p>Under this technique, the women&rsquo;s mature eggs or oocytes will be preserved by using either a controlled-rate or slow-cooling method known as <b>vitrification</b>. Similarly, a man&rsquo;s sperm cells can also be frozen and preserve them for using in future. In fact, both oocytes and sperm can be frozen for longer periods, without compromising on the quality and it is recommended for the single people or couples, who want to postpone pregnancy by few years.</p>

<h3>Frozen Embryo Transfer (FET)</h3>
<p><b>Frozen Embryo Transfer</b> is a procedure under which a <b>cryopreserved </b>embryo gets thawed and transferred into a woman&rsquo;s uterus as a part of <b>IVF</b>. It is usually recommended if there are extra <b>healthy embryos</b> available during the treatment and if the couple opts to go for another baby at a later stage. It is also done in the case of failure of previous <b>IVF </b>cycles.</p>

<h3>Social Freezing</h3>
<p><b>Social freezing</b> is a method which allows a woman of healthy, reproductive age, to freeze eggs with an idea to postpone motherhood to a later stage of life, owing to personal reasons like education, career growth etc. The cryopreserved oocytes will be thawed and get transferred during an <b>IVF </b>procedure.</p>

</div>

        </div>
    </section>
  )
}
