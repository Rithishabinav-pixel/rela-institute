import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'split-liver-transplantation'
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


<h1 className={style.pageHeading}>Institute of Liver Disease Transplantation</h1>

<h2 className={style.subHeading}>Split Liver Transplantation</h2>

<h3>Overview</h3>
<p>The liver is a powerful organ in the human body, performing over 500 functions that keep us alive. It has the distinction of being the only organ in the human body that can be regrown after it is cut or damaged. In fact, this can happen within just a few months.</p>
<p>While it is true that you cannot live without a liver, you can certainly consider having a <Link href="/department/institute-of-liver-disease-transplantation/liver-transplantation">liver transplant</Link>, particularly if you have been diagnosed with a diseased liver.</p>

<h3>The Split Liver Transplant Process</h3>
<p>Split liver transplant refers to the removal of a liver from a recently dead person which is divided into two. Each part is transplanted into a child and the other to an older child or adult. The cadaver liver is cut into two parts—right lobe and left lobe.</p>
<p>The right lobe, comprising 60% of the cadaver liver, is transplanted into the body of the adult recipient while the remaining 40% is transplanted into the body of the child recipient. In time, these liver sections will grow to normal size. This surgical technique, entirely innovative, gives the highest level of benefit to each organ recipient, who get a second lease of life through this. Because it can regrow to its original size, the liver is called a regenerative organ.</p>
<p>From this, two lives are saved using one organ, thereby shortening the waiting period for people desperate for a transplant. This option gives patients with a terminal liver disease an option to save themselves.</p>

<h3>The Recovery Phase</h3>
<p>When children undergo this surgery, they are asked to stay at the hospital for 10-15 days after surgery. After this, a certified <Link href="/department/institute-of-liver-disease-transplantation/paediatric-liver-transplantation">pediatric transplant</Link> hepatologist will visit him twice a week until he reaches full recovery.</p>
<p>Full recovery normally takes about four to six weeks, after which they can lead a normal life. Despite this, the <b>transplant</b> team will continue to see him periodically over the year to find out if he is in good health. Post-operation, the child will eat, play and go to school as before, besides participating in his favourite sports and activities.</p>

<h3>A Child&rsquo;s New Liver</h3>
<p>It&rsquo;s not uncommon for children with liver disease to have livers that are smaller in size than normal. Often, they don&rsquo;t function as well, either. A child&rsquo;s new liver will be as close to the size required. It will regrow and reach the optimal size.</p>
<p>Those who have undergone this procedure will tell you that it uses the highest quality of grafts and almost closes the gap between the demand for liver transplant and its availability. This <b>transplantation</b> is a highly challenging procedure and calls for great technical skills to do a first-class job entirely safely.</p>

<h3>Innovative Surgical Therapy</h3>
<p>A Wonderful Option. Apart from the above, there are two surgical options too for a split liver transplant. They are:</p>
<ul className='common_list'>
    <li><b>Ex vivo:</b> Here, the liver is removed from the donor&rsquo;s body, and flushed and cooled outside the donor&rsquo;s body. Then, it is divided into two parts and is ready for transplantation.</li>
    <li><b>In situ:</b> When the liver is split inside the donor&rsquo;s body, it is called in situ.</li>
</ul>
<p>It is critical that the <Link href="/department/institute-of-liver-disease-transplantation/team/">surgical team</Link> performing an in situ procedure work in harmony together. The decision to proceed with this option of split liver transplantation should be based largely on the donor&rsquo;s stable condition and those conditions of the recipients. Using either approach, successful outcomes can be expected.</p>

<h3>What to Expect Post-Operation</h3>
<p>It is necessary for medical staff to keep a close eye on the recipients after the surgery is performed. This is because it has been proved that split-liver transplantation usually has a higher chance of haemorrhage, non-function, biliary strictures and biloma. The re-transplantation rate for adults after split-liver transplantation is generally 13% while for standard donors it is barely seven percent.</p>
<p>Post-Operative Care. <b>Post-operative care for split liver donors</b> isn&rsquo;t different from that of standard donors. For better regeneration of the liver, dosages of immunosuppressants can be reduced. Overall, patients recover well and are discharged quickly.</p>

<h3>WHY Rela Hospital</h3>
<h4>Advantages/Expertise</h4>
<p>The <b><Link href="/">Rela Hospital,</Link></b> Chennai, is among the <b>top liver transplant facilities</b>, having successfully accomplished many liver transplants. The best surgeons, state-of-the-art infrastructure and dedicated support staff are responsible for making this hospital among the leading facilities for comprehensive transplant procedures in India.</p>
<p>This institute has already successfully undertaken a vast range of <Link href="/department/institute-of-liver-disease-transplantation/liver-diseases"><b>liver diseases</b></Link> and transplants, such as cadaver donor liver transplants and living donor liver transplants. Our Team at Rela Hospital are recognized to be among the first to perform <b>split liver transplant surgery in India</b> and known to have one of the <b>best split liver transplantation success rate</b> among medical centres in India.</p>
<p>In fact, we are happy to announce that we have had remarkable success with split liver transplantation in adults. Overall, our standard of <b>split liver transplantation in Chennai</b> is not just dependable but outstanding. That&rsquo;s because we are home to specialists who have had honed their skills in renowned medical centres in different parts of the globe.</p>
<p>Our medical centre in Chrompet, Chennai, is built on a 36-acre estate and has 450 beds, 130 critical care beds, an ultra-modern diagnostic centre and specialists who care for you.</p>
<p>For an appointment with our specialists or to know more about what we can do for you, call us on +91 44 6666 7777</p>
</div>

        </div>
    </section>
  )
}
