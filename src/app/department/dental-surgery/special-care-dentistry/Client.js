import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'special-care-dentistry'
const PAGE_NAME = 'Dental Surgery'

export default function Client() {
  return (
    <section className={`common_section ${style.treatmentPage}`}>
        <div className={`container section_container ${style.container}`}>
            <TreatmentSidebar
                mode="links"
                items={treatmentLinks}
                deptSlug="dental-surgery"
                currentSlug={CURRENT_SLUG}
                title="Treatments & Procedures"
            />

<div className={style.content}>

{/* back to main department CTA  */}
<BackToDepartmentCTA pageName={PAGE_NAME} link="/department/dental-surgery" />


{/* page heading here  */}
<h1 className={style.pageHeading}>Department of Dental Surgery</h1>

{/* sub heading here  */}
<h2 className={style.subHeading}>Special Care Dentistry</h2>

{/* page contents here  */}
<p>At Rela Hospital, our team of dentists take special care and caution in providing dental treatment to patients with medical disorders.</p>
<ul className='common_list'>
    <li>Liver failure, kidney failure, malignancies, neurological problems, gastrointestinal problems, endocrine problems, haemotological problems &amp; syndromes- Their oral health status is recorded and oral hygiene counselling is provided. Dental procedures are carried out with advice from their concerned physicians</li>
    <li>Hospital dentistry – It is available for severely ill patients where they are hospitalized specially for their dental ailments and treated after medical intervention. At Rela Hospital, we have dental oncology services where malignancies are diagnosed with help from oral pathologists and managed as a multidisciplinary team approach where general dentist, oral &amp; maxillofacial surgeons, plastic surgeons, prosthodontist, oncologist, radiation oncologist and psychologist step in to provide a comprehensive care and good quality of life to such patients.</li>
    <li>Pregnancy Oral Care- Pregnant women often omit oral problems. They are prone to gum bleeding and cavities due to their increased hormone levels. It is essential, they have a dental check up and maintain good oral hygiene. The dental team at Rela Hospital take part in ante natal classes to create awareness about oral hygiene during pregnancy. We also offer dental treatment and counselling to pregnant women in conjunction with gynaecologist.</li>
</ul>

</div>

        </div>
    </section>
  )
}
