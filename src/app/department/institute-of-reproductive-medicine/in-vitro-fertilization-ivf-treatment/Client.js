import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'in-vitro-fertilization-ivf-treatment'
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
<h2 className={style.subHeading}>In Vitro Fertilization (IVF) Treatment</h2>

{/* page contents here  */}
<p><b><Link href="/department/institute-of-reproductive-medicine/in-vitro-fertilization-ivf-treatment">In Vitro Fertilization</Link></b> or <b>IVF</b> is recommended if the expert doctor rules out the possibility of conception through natural or IUI procedures. The very popular, colloquial name for the babies born through <b>IVF</b> is &lsquo;test tube babies&rsquo;.</p>

<h3>IVF Procedure</h3>
<p><b>IVF</b> is a slightly lengthy procedure and it involves monitoring of egg maturation and egg pickup followed by <b>fertilization</b> with sperms outside the body in petri dishes under microscope. To improve the number and maturation of eggs daily Gonadotropin injections should be administered. Soon after follicles reach desired size injection HCG should be given for final maturation of eggs 35 to 36 hours after <b>HCG</b> injection Egg pickup has to be done from ovaries under mild sedation. The healthy eggs are then chosen and are then allowed to fertilize with sperm in laboratory in the petri dishes. The good fertilized eggs, i.e., embryos are transferred into the patient uterus. The patient would be advised complete rest and to lead to stress-free fortnight to get the desired results.</p>

<h3>Who needs IVF?</h3>
<p><b>IVF</b> is strongly referred for those women who have not conceived after 2 years of regular, unprotected sexual intercourse with unexplained infertility. IVF is also advised in the following scenarios.</p>

<h4>Male Infertility</h4>
<ul className='common_list'>
    <li>sperm count &lt; 10 million and total motile sperms &gt;1 %</li>
    <li>Issues with ejaculation (Non correctable)</li>
</ul>

<h4>Female Infertility</h4>
<ul className='common_list'>
    <li>Unable to conceive after 2 years of regular, unprotected sex with unexplained infertility</li>
    <li>Tubal Pathology (Severe, Non repairable )</li>
    <li><b>Fertility preservation</b> in cancer patients</li>
    <li>Poor ovarian reserve and planning for donor oocyte</li>
    <li>Patients suffering from genetically transmitted diseases (Who needs PGD)</li>
    <li>Moderate to severe <a href="https://en.wikipedia.org/wiki/Endometriosis" target="_blank" rel="noopener">endometriosis</a></li>
    <li>Patients without functional uterus</li>
    <li>Failure to conceive after 6 cycles of IUI</li>
</ul>

<h3>What Is the success rate of IVF?</h3>
<p>Since <b>IVF</b> is a slightly expensive procedure, it is done only after other simple options of <b>infertility treatments</b> are ruled out. The success rate depends on various factors like age of the woman, quality of the eggs, quality of the sperm. It should be noted that success rates decline as the women ages above 35 years and there is a higher risk of miscarriage. However, chances of successful pregnancies are high for the women without any <b>uterine abnormalities</b>.</p>
</div>

        </div>
    </section>
  )
}
