import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'advanced-assisted-reproductive-techniques'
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
<h2 className={style.subHeading}>Advanced Assisted Reproductive Techniques (ERA | PRP | SCT)</h2>

{/* page contents here  */}
<h3>Endometrial Receptivity Array (ERA)</h3>
<p><b>Endometrial Receptivity</b> Array is a genetic testing that is done by retrieving a small sample of endometrial lining from a woman&rsquo;s uterus to determine the correct day for facilitating an embryo transfer during an IVF cycle.</p>

<h3>Ovarian Rejuvenation &ndash; Platelet Rich Plasma (PRP)</h3>
<p>A very advanced technology, during <b>Ovarian Rejuvenation</b>, <b>Platelet Rich Plasma</b> gets injected into the woman&rsquo;s ovaries to stimulate proteins that can enhance growth factors. This will enable the woman to get pregnant with her own eggs instead of depending on donors.</p>

<h3>Stem Cell Therapy (SCT)</h3>
<p><b>Stem Cell Therapy</b> is a popular method in which stem cells will be collected at the time of birth. Also known as regenerative medicine, these stem cells can be used to prevent or treat various conditions and is extensively used in bone marrow, neurological conditions, spinal cord injuries etc.</p>

</div>

        </div>
    </section>
  )
}
