import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'uterine-transplants-utx'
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
<h2 className={style.subHeading}>Uterine Transplants (UTx)</h2>

{/* page contents here  */}
<p><b>Uterine Transplantation</b> is a very recent breakthrough in the world of <Link href="/department/institute-of-reproductive-medicine">reproductive medicine</Link> and organ transplant, a boon for those girls who have not attained puberty in their life and are not having menstruation (medically called primary and secondary Amenorrhea). Absence of menstruation could be due to the underdeveloped or absence of the secondary reproductive organs. In certain cases, the periods may not start at all, despite the normal presence and functioning of secondary sexual organs in those hormonal evaluation and medical therapy can help to overcome the problem.</p>
<p>There are various causes that can lead to Amenorrhea including disorders of the outflow tract related to uterus, vagina, ovaries, anterior pituitary and even problems related to <b>Central Nervous System.</b></p>
<p>One in 500 women suffer from absolute uterine factor infertility.</p>
<p>In around 20% of the cases, anatomical abnormalities can cause <b>Amenorrhea </b>while surgical correction and intervention would help them in achieving the desired results. In case of issues with the pituitary gland, hormonal therapy is suggested to get the desired results.</p>
<p>However, in severe cases like a patient diagnosed with rare Mullerian agenesis Mayer Rokitansky K&uuml;ster Hauser Syndrome which affects 1 in every 4500 females during birth is a <b>congenital disorder</b>. These women are born without uterus and vagina, but ovaries are well developed and mostly normal ovulation occurs. Diagnosis is done through karyotyping and ultrasound. The treatment will start only after the patient attains the age of commencing sexual activity. <b>Vaginoplasty </b>is usual first line of treatment whereas non-surgical procedures like vaginal dilators can be done if there is enough vaginal length.</p>
<p>In such cases, uterine transplant remains the most viable option for having baby in which a healthy uterus from the donor can be transplanted into the patient&rsquo;s body and the embryo is transferred to the transplanted uterus in a women. It is generally advised after marriage to facilitate conception. The women should be in legal relation with partner before going into such major program. The donor should be less than 55yrs, healthy and with no comorbidities. As of today relative Donor is encouraged. The program consists of following steps</p>
<ul className='common_list'>
    <li>Evaluation of infertile couple</li>
    <li><b>IVF</b>/ICSI to create an embryo and freeze the same</li>
    <li>Donor selection and evaluation</li>
    <li><b>Uterus transplantation</b></li>
    <li><b><Link href="/articles/immunosuppressants-and-their-role-in-organ-transplantation">Immune suppression</Link> therapy</b></li>
    <li><b>Embryo Transfer</b></li>
    <li>Follow up for rejection</li>
</ul>
<p>This program is a lengthy process and takes at least 4 to six months min from IVF to go for embryo transfer. Women and family are given multiple counselling to understand and always adoption and surrogacy options were discussed.</p>
<p><b>Uterine transplant</b> is also considered for women who have lost their uterus during delivery due to excessive postpartum bleeding, asherman syndrome where endometrium is scarred, and lost uterus for gynecological emergency or cancer.</p>
<p>For more information, call us on <a href="tel:+914466667777">+919384681770</a></p>
</div>

        </div>
    </section>
  )
}
