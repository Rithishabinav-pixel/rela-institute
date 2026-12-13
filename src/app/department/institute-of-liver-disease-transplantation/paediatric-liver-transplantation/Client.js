import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'paediatric-liver-transplantation'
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
<h2 className={style.subHeading}>Paediatric Liver Transplantation</h2>

{/* page contents here  */}
<p>It has been nine years since the inception of <b>Paediatric Liver Transplantation </b>Program at Chennai by Prof. Rela and his team, and over these years, what it garnered is beaming smiles on tender faces and trust of numerous parents. With the increasing need for intensive care beds, Prof. Rela and his team moved to a brand new facility. Dr Rela Hospital, which hosts one of the largest Liver intensive care units in the world.</p>
<p>With more than sixty Paediatric transplants per year, it is the largest Paediatric Liver Transplant Centre in South Asia. So far, more than 300 children have undergone liver transplantation in our centre. But 300 is not just a number; it is the quantum of hope that has been instilled in these children and their loving families, the hope of a better life and a brighter future.</p>
<p>The Liver Transplant program at Dr Rela Hospital is spearheaded by <b><Link href="/doctor/prof-dr-mohamed-rela">Prof Mohamed Rela</Link></b>, World Renowned Transplant Surgeon, who performed a successful Liver Transplant on a 5-day-old child, which earned him a place in the Guinness Book of World Records in 2000. With over 25 years of experience and 3000 Liver transplants, he is considered a true pioneer and an authority in this challenging field of surgery. Top Master&rsquo;s in Healthcare Administration recognised him as one of the 20 most innovative Paediatric Surgeons Alive. He is an academic powerhouse and has published over 500 original articles and reviews in the subject of liver transplantation &amp; HPB in international peer-reviewed journals &amp; 19 book chapters, including a chapter in the prestigious &ldquo;Grey&rsquo;s Anatomy&rdquo;. He is the first clinician of Indian origin who is the Chairman of the Paediatric Committee in the International Liver Transplantation Society (ILTS) and also a council member of the <b>Living Donor Liver Transplantation</b> Study Group.</p>
<p><b><Link href="/about-us/">Dr Rela Hospital</Link></b>, an International medical facility, is a quaternary care hospital dedicated to fostering and responding to the needs of a diverse patient population. The hospital provides the highest quality healthcare in India, as well as access to cutting-edge technology and experienced, caring medical professionals. The hospital is committed to being an internationally significant health care system with state-of-the-art infrastructure facilities.</p>
<p>Rela Hospital is designed to provide highly specialised care in all specialities with special focus on care of the critically ill and multi-organ transplantation patients. Established under the formidable leadership of Prof. Mohamed Rela, a World-renowned Surgeon in the field of <b><Link href="/department/institute-of-liver-disease-transplantation/liver-transplantation">Liver Surgery and Transplantation</Link></b>, this hospital houses one of the World&rsquo;s Largest Dedicated Liver Intensive Care Units. In addition to the quality of the quaternary care in all specialities, the hospital is committed to providing day-to-day primary and secondary care to the local population on par with international standards, which may be even a notch higher.</p>
<p><b>Rela Hospital</b>, one of the finest liver hospitals in Chennai, has the <b>best paediatric liver transplantation program in India</b> for treatment of children with advanced liver diseases and other metabolic diseases / conditions that require an immediate liver transplantation. Rela Hospital offers the most advanced treatments in a multidisciplinary approach.</p>
<p>Headed by none other than <b>Prof. Mohamed Rela</b>, who has been voted among the 20 Most Innovative Paediatric Surgeons Alive Today; the Liver Transplantation Centre at Rela Hospital in Chennai is the most sought after Paediatric Liver Transplant Centre in India, and in fact in the world.</p>
<p>We care for every child&rsquo;s health, because we believe that every child deserves a better quality and healthy life. Every child matters!</p>
<p>Call us today, we are here to help you!</p>
<p>A pediatric liver transplant is a life-saving surgery in which a child receives a healthy liver (or part of one) from a donor. Because the liver can regenerate, children often receive a segment from a living adult donor or a whole liver from a deceased donor. This procedure is typically recommended when a child&rsquo;s liver can no longer function well enough to support their growth, development, and overall health.</p>

<h3>Why Would a Child Need a Liver Transplant?</h3>
<p>Doctors may consider a liver transplant for several reasons, most commonly:</p>
<ul className='common_list'>
    <li><b>Biliary Atresia:</b> A condition where bile ducts are blocked or missing, leading to liver damage in infancy.</li>
    <li><b>Metabolic or Genetic Disorders:</b> Conditions that interfere with how the liver processes nutrients or toxins.</li>
    <li><b><Link href="/department/institute-of-liver-disease-transplantation/acute-liver-failure">Acute Liver Failure</Link>:</b> A rapid and serious decline in liver function, usually caused by infections or unexpected complications.</li>
    <li><b>Chronic Liver Disease and Cirrhosis:</b> Long-term conditions that cause scarring and reduced liver performance.</li>
    <li><b>Liver Tumors:</b> When surgery alone cannot remove the tumor safely.</li>
</ul>
<p>The goal is always the same: to give the child a chance to grow, thrive, and live a healthier life.</p>

<h3>Types of Paediatric Liver Transplantation</h3>
<ul className='common_list'>
    <li>Live-related donor</li>
    <li>Cadaver Transplant (Split liver transplant)</li>
    <li>Combined liver-kidney transplant</li>
    <li>Auxiliary liver transplant</li>
    <li>Monosegmental Liver Transplant (for Babies less than 5 KG)</li>
</ul>

<h3>Preparing for a Pediatric Liver Transplant Surgery</h3>
<p>Preparing for transplant surgery is a team effort involving the child&rsquo;s family, medical specialists, and support services. Preparation usually includes:</p>
<ul className='common_list'>
    <li>Comprehensive medical evaluations to assess the child&rsquo;s overall health.</li>
    <li>Diagnostic tests such as bloodwork, imaging scans, and heart or lung assessments.</li>
    <li>Nutritional support is necessary because many children with liver disease have difficulty gaining weight.</li>
    <li>Emotional and psychological preparation helps both the child and family understand the process.</li>
    <li>Education sessions that explain what to expect before, during, and after surgery.</li>
    <li>Families are encouraged to ask questions, participate actively, and build a strong partnership with their care team.</li>
</ul>

<h3>Where Will the New Liver Come From?</h3>
<p>When a child is scheduled for a liver transplant, one of the first questions families ask is:</p>
<p>&ldquo;Where will the donor liver come from?&rdquo; There are two main possibilities:</p>
<ul className='common_list'>
    <li><b>Deceased-donor liver:</b> In this scenario, the child receives a liver (or part of one) from someone who has passed away and whose organs were donated. In many cases, the entire liver from a deceased donor is transplanted into the child, or a portion may be used if size and anatomy require it.</li>
    <li><b>Living-donor liver:</b> A living person often a close family member may donate part of their healthy liver. That portion can be transplanted into the child, while the donor&rsquo;s remaining liver regenerates and grows. This option can shorten the wait time and align more closely with the child&rsquo;s size or growth needs. The transplant team evaluates many factors to determine which route is most suitable: the child&rsquo;s size, the urgency of the transplant, donor compatibility (including blood type and size), and overall medical condition. Families are encouraged to ask about both donor paths, how they work, and how the centre manages each process.</li>
</ul>

<h3>Process</h3>
<p><b>The Liver Transplantation Process at Rela Hospital</b></p>
<p>The patient and the family would be seen and counselled by a multidisciplinary team consisting of a Paediatric hepatologist, a transplant surgeon, an anaesthetist and a transplant coordinator.</p>
<p>Recipient evaluation consists of a blood test, a CT scan of the liver, an echocardiogram and a specialist consult (if needed). Donor should be between 18 and 50 years of age with a BMI&lt;30 and no co-morbid illness like diabetes, hypertension, etc. The donor would undergo blood test, CT &amp; MRI scan of liver and would be seen by specialists like cardiologist, pulmonologist, etc. to make sure they do not have any co-morbid illness. Once the evaluation is completed, the donor and recipient will be discussed in a multidisciplinary transplant meeting, and then clearance will be given. Some cases might require special clearance from the Government. Once the whole process is complete, the patient could be posted for liver transplant.</p>

<h3>Recovery and Rehabilitation</h3>
<p>After surgery, the child is monitored in an intensive care unit to ensure the new liver functions properly. Early recovery focuses on:</p>
<ul className='common_list'>
    <li>Stabilizing vital signs</li>
    <li>Preventing infection</li>
    <li>Managing pain</li>
    <li>Starting medications to protect the new liver</li>
</ul>
<p>As the child improves, they transition to a regular hospital room. Rehabilitation includes gentle physical activity, nutrition support, and learning about long-term care routines. Most children begin feeling stronger within weeks, though full recovery can take several months.</p>

<h3>What Happens After My Child&rsquo;s Surgery?</h3>
<p>Once the transplant surgery is complete, the recovery journey begins and though it varies for every child, here&rsquo;s a general roadmap of what to expect:</p>
<p><b>Immediately after surgery</b>: Your child will typically be closely monitored in a pediatric intensive care setting. Medical staff will watch vital signs, manage pain, and check that the new liver is functioning well.</p>
<p><b>Hospital stay</b>: The length of time in the hospital depends on how your child responds some children stay longer than others. As they stabilize, they move from intensive care to a regular hospital unit.</p>
<p><b>Early healing</b>: During the first days to weeks, the team will focus on managing fluid balance, nutrition (sometimes via tube or IV until eating is safe), mobilizing gently (such as helping the child sit up, walk short distances), and tracking lab tests to monitor liver function.</p>
<p><b>Going home &amp; &ldquo;near-hospital&rdquo; phase</b>: Even after discharge, many families stay close to the transplant center for a couple of weeks to allow for frequent check-ups, adjustments, and monitoring.</p>
<p><b>Long-term recovery</b>: At home, the child will learn new routines taking daily medications to prevent rejection, attending follow-up visits, doing blood tests, and gradually returning to regular activities and perhaps school or play. Healing may take months, but with support and care, many children resume much of their normal life.</p>
<p>Throughout the process, the transplant team remains your partner: dietitians, physical therapists, nurses, transplant coordinators, and specialists all play a role.</p>
<p>Communication with your care team, watching for changes in your child&rsquo;s health, and following their guidance are key to a successful recovery.</p>
</div>

        </div>
    </section>
  )
}
