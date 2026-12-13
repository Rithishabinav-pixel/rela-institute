import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'intrauterine-insemination-iui-treatment'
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
<h2 className={style.subHeading}>Intrauterine Insemination (IUI) Treatment</h2>

{/* page contents here  */}
<p>Intrauterine Insemination also known as artificial insemination, is a simple procedure that is usually recommended for those women with healthy, patent fallopian tubes but unable to conceive due to various reasons.</p>

<h3>IUI Procedure</h3>
<p>In IUI, the procedure typically starts from the Day 2 or Day 3 of menstrual period. In this the follicles get stimulated to increase egg production to improve the chances of pregnancy and a regular ultrasound will give an idea of follicle growth. While the follicles reach certain size, the hormone Human Chorionic Gonadotropin (HCG) is administered in the form of injection for the follicles to rupture and release the egg. On the day of procedure, the semen sample of the partner is washed to separate it from seminal fluid. The processed sperm is then taken in a catheter and injected directly into the uterus. Since, the sperm with good motility gets placed into the uterus, it has an advantage of moving forward and reach the egg. However, it has to fertilize with the egg on its own.</p>
<p>IUI is a simple, OPD procedure and causes very minimal or no discomfort. The patient can leave the hospital soon after it is done. The positive signs and symptoms of pregnancy, a fortnight or a little later undoubtedly signify the positive news.</p>

<h3>Who needs IUI?</h3>
<p>IUI is usually recommended if one of the partners is diagnosed with following conditions:</p>

<h4>Male Infertility</h4>
<ul className='common_list'>
    <li>Subnormal semen parameters</li>
    <li>Anatomical abnormalities like hypospadias &ndash; It is a condition the opening of the penis is on the underside rather than the tip</li>
    <li>Retrograde ejaculation- In this condition semen enter into the bladder instead of emerging through the penis during orgasm</li>
    <li>Decreased sperm motility</li>
    <li>Requirement of donor sperm</li>
    <li>Ejaculation dysfunction</li>
</ul>

<h4>Female Infertility</h4>
<ul className='common_list'>
    <li>A hostile cervical condition, such as cervical mucus that is too thick</li>
    <li>Cervical scar tissue from past procedures or endometriosis</li>
    <li>Unexplained infertility</li>
</ul>

<h3>What is the success rate of IUI?</h3>
<p>The global success rate from IUI procedure is about 15 ~ 20%, but our infertility experts have been consistently achieving about 30% success, thanks to the advanced techniques, persistent monitoring of the follicle growth and accurate timing of the procedure.</p>
<p>At our center we do this procedure under USG guidance to the patients who have difficulty to place the IUI catheter into the uterine cavity to avoid reflux of semen sample.</p>
</div>

        </div>
    </section>
  )
}
