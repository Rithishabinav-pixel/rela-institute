import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'obstetrics-services'
const PAGE_NAME = 'Obstetrics and Gynaecology'

export default function Client() {
  return (
    <section className={`common_section ${style.treatmentPage}`}>
        <div className={`container section_container ${style.container}`}>
            <TreatmentSidebar
                mode="links"
                items={treatmentLinks}
                deptSlug="obstetrics-and-gynaecology"
                currentSlug={CURRENT_SLUG}
                title="Treatments & Procedures"
            />

<div className={style.content}>

{/* back to main department CTA  */}
<BackToDepartmentCTA pageName={PAGE_NAME} link="/obstetrics-and-gynaecology" />


{/* page heading here  */}
<h1 className={style.pageHeading}>Obstetrics and Gynaecology</h1>

{/* sub heading here  */}
<h2 className={style.subHeading}>Obstetrics Service</h2>

{/* page contents here  */}
<p>Obstetrics is the field of study pertaining to pregnancy, childbirth and postpartum. It is a crucial phase in a woman&rsquo;s life and our specialized obstetricians and gynaecologists ensure the mother and the baby receive the best treatment, in the most memorable phase of a woman&rsquo;s life.</p>
<p>Some of our specialties include managing high risk pregnancies like placenta previa, preeclampsia, multiple pregnancies, intrauterine growth restriction, pregnancies complicated by medical illness like hypertension, diabetes, anaemia, advanced age, etc.</p>
<p>Regular antenatal classes are conducted, where we counsel our pregnant women about the importance of proper nutrition and exercise. We provide the best care tailor-made to an individual mother&rsquo;s clinical needs.</p>
<p>We get started as early as preconception planning and go all the way till you carry home your bundle of joy.</p>
<p>Our obstetricians are well-experienced and skilled in handling:</p>
<ul className='common_list'>
    <li>Normal Delivery</li>
    <li>Caesarean Delivery</li>
    <li>Vaginal Birth After Caesarean (VBAC)</li>
</ul>
<p>We are known as the hospital that gives preference for normal delivery in Chennai. The soon-to-be-mother is clearly explained about what to expect during labour and delivery. Some women opt for epidurals to alleviate the pain and the soon-to-be-father is allowed to stay with the patient during the event to give her moral support.</p>

<h3>Our Facilities</h3>
<p>We are well supported by medical and surgical intensive units with 24-hour blood banking services, imaging (ultrasound, CT, MRI), laboratories, and state-of-the-art ORs.</p>
<p>We also house a tertiary level neonatal intensive care unit, which deals with extreme prematurity and difficult problems in the new-born, making us the Best Maternity Hospital in Chennai.</p>

</div>

        </div>
    </section>
  )
}
