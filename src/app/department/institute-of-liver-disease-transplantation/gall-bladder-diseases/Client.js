import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'gall-bladder-diseases'
const PAGE_NAME = 'Institute of Liver Disease & Transplantation'

export default function Client() {
  return (
    <section className={`common_section ${style.treatmentPage}`}>
        <div className={`container section_container ${style.container}`}>
            <TreatmentSidebar
                mode="links"
                items={treatmentLinks}
                deptSlug="institute-of-liver-disease-transplantation"
                currentSlug={CURRENT_SLUG}
                title="Treatments & Procedures"
            />

<div className={style.content}>

{/* back to main department CTA  */}
<BackToDepartmentCTA pageName={PAGE_NAME} link="/department/institute-of-liver-disease-transplantation" />


{/* page heading here  */}
<h1 className={style.pageHeading}>Institute of Liver Disease Transplantation</h1>

{/* sub heading here  */}
<h2 className={style.subHeading}>Gall Bladder Diseases</h2>

{/* page contents here  */}
<p>Doctors in the Division of <b>Hepatopancreatico Biliary surgery</b> form a diverse team of deeply experienced specialists to care for people with Liver, Pancreas and <b>Gall Bladder disorders.</b></p>
<p>They provide patients with the most advanced level of medical and surgical care, primarily focused on the safe and proven treatment of Hepatopancreatico Biliary diseases</p>
<p>With 13 specialty groups and more than 140 HPB specialists on staff, the Division of <b>Hepatopancreatico Biliary surgery</b> at <Link href="/"><b>Rela Isntitute</b></Link> is one of the largest and most experienced in the world</p>
<p>We&rsquo;ve designed our services so that all of the specialists you need &ndash; including <b>Hepatologists</b>, <b>Gastroenterologists</b>, Radiologists, <b><Link href="/department/institute-of-cancer-centre/team/">Oncologists</Link></b>, Liver and Transplant Surgeons, and Specialized nurse coordinators &ndash; work together as a team. One call puts you in touch with our multidisciplinary team that works with patients who have either cancerous and benign liver, pancreas and <b>gall bladder tumor</b>s to develop the appropriate treatment plan, aimed at preserving liver function and the quality of life. Patients come to our centre from all over India and abroad.</p>

<h3>About the Centre</h3>
<p>Hepatopancreatico biliary program is headed by Prof Mohamed Rela Known for his expertise in <b><Link href="/department/institute-of-liver-disease-transplantation/">liver transplantation</Link></b> and hepatopancreatico Biliary suregry . The Program is located at the Rela institute with a facility of 450 beds inclusive of 130 critical care beds, 14 operating rooms, contemporary reference laboratories and radiology services.</p>
<p>Our physicians are not only skilled clinicians, but also aim to sustain and improve the lives of those with Hepato pancreatico biliary diseases through advances in research, innovation, and education.</p>

<h3>Gallbladder Disorders</h3>
<ul className='common_list'>
    <li><Link href="/department/institute-of-liver-disease-transplantation/gall-stone-disease">Gallstone Disease</Link></li>
    <li><Link href="/department/institute-of-liver-disease-transplantation/gallbladder-polyps">Gallbladder Polyps</Link></li>
    <li><Link href="/department/institute-of-liver-disease-transplantation/choledocholithiasis/">Choledocholithiasis</Link></li>
</ul>
</div>

        </div>
    </section>
  )
}
