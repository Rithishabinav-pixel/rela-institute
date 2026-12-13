import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'laser-assisted-hatching-lah'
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
<h2 className={style.subHeading}>Laser Assisted Hatching (LAH)</h2>

{/* page contents here  */}
<p>The laser assisted hatching is an advanced and sophisticated additional lab technique designed to improve the efficiency of assisted reproductive technology procedures such as <b>IVF</b>/<b>ICSI</b>.</p>

<p>Usually, women older than 37 years and above tend to produce eggs with a harder <b>Zonapellucida</b> than younger women. The same can be implied in the case of women treated with higher doses of <b>Follicle Stimulating Hormone (FSH)</b>. After fertilization of the egg, during the cleavage stage of an embryo (embryo&rsquo;s progression through 2-cell, 4-cell, 8-cell and 16-cell stages), Zonapellucida hardens. This development is normal to keep the cells in the egg together. Cryo preserved embryos also have hard Zonapellucida.</p>

<p>However, to implant into the <b>endometrium</b> lining of the uterus, the embryo must break out of zona pellucida through a process known as hatching.</p>

<p>The above procedure happens in about 2 to 3 days of embryo transfer, at blastocyst stage. It is possible for zona pellucida to harden at a faster pace when cultured in <b>IVF</b> laboratory. In order to provide conducive environment for the embryo to hatch from its protective outer shell &ndash; zona pellucida and to ensure implantation, laser-assisted hatching technique is used.</p>

<p>This <b>cutting-edge Laser technology</b> from Hamilton Thorne, USA, with the <b>LYKOS</b> or <b>ZILOS</b>-T uses focusses infrared laser beam to remove the <b>Zonapellucida</b> in very precise increments and facilitates hatching.</p>

<h4>What is the success rate of IVF/ICSI with the help of laser assisted hatching?</h4>
<p>Using <b>Laser Assisted Hatching</b> increases the chances of embryo hatching and implantation by many folds, making <b>IVF/ICSI</b> successful.</p>

</div>

        </div>
    </section>
  )
}
