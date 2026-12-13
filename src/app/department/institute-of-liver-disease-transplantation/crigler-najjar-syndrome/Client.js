import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import Accordion from '@/app/components/DepartmentComponents/Accordion/Accordion'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'crigler-najjar-syndrome'
const PAGE_NAME = 'Institute of Liver Disease & Transplantation'

const faqData = [
    {
        title: "Can Crigler-Najjar syndrome be prevented?",
        content: "Crigler-Najjar syndrome cannot be prevented because it is a genetic condition. If you plan on becoming pregnant, you can talk to your healthcare provider about genetic testing. This will help you understand your risk of having a child with a genetic condition."
    },
    {
        title: "How can I care for my child during Crigler-Najjar syndrome treatment?",
        content: "The primary treatment for Crigler-Najjar syndrome is phototherapy, where special lights help the body eliminate excess bilirubin. Children usually need to spend several hours under these lights, ranging from a few times per week to a few times per month. Since sleeping under bright lights can be uncomfortable, even with protective eye coverings, you can help by comforting your child through gentle touch or talking to them until they adjust. Ensuring your child stays well-hydrated is also an important part of their care."
    }
];

export default function Client() {
  return (
    <>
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
<h2 className={style.subHeading}>Crigler-Najjar Syndrome</h2>

{/* page contents here  */}
<p>A rare congenital disease among children, <b>Crigler-Najjar Syndrome</b> is identified by a substance that the liver processes called bilirubin. It cannot be altered to its water-soluble state or conjugated bilirubin.</p>
<p>The unconjugated bilirubin accumulates in the child&apos;s spleen and liver and then enters the child&apos;s circulatory system and builds up in the child&apos;s skin and eyes, causing jaundice, brain and nerve damage.</p>

<h3>Types</h3>
<p>There are two types of Crigler-Najjar Syndrome that children experience. They are:</p>
<ul className='common_list'>
    <li><b>Type 1:</b> Here, children suffer a deficiency of glucoronyl transferase, a liver enzyme. It is a very serious and life-threatening form of Crigler-Najjar Syndrome. It starts early in a child&apos;s life.</li>
    <li><b>Type 2:</b> Children suffering from this type of Crigler-Najjar Syndrome have an insufficient quantity of this enzyme. However, this type can be managed using phototherapy along with the medication phenobarbital, which brings about sufficient glucuronyl transferase production. Due to this, the child does not need a liver transplant. This disease develops late in a child&apos;s life.</li>
</ul>

<h3>Causes</h3>
<p>The liver enzyme glucoronyl transferase converts bilirubin into a form that the body can easily expel. However, <b>Crigler-Najjar syndrome</b> occurs when the body cannot work in this manner. Without the help of this enzyme, the bilirubin content can build up in the body and cause:</p>
<ul className='common_list'>
    <li><Link href="/articles/jaundice-causes-types-treatment-prevention-tips/">Jaundice</Link></li>
    <li>Nerve, brain and muscle damage</li>
</ul>
<p>This is a congenital disease, which a child inherits from their parents. Parents who may be carriers of this disease have just half the enzyme activity a normal adult has, but do not display any symptoms.</p>

<h3>Symptoms</h3>
<p>This condition develops soon after birth. The child is diagnosed with jaundice, and he may display the following symptoms:</p>
<ul className='common_list'>
    <li>Physical exhaustion</li>
    <li>Abdominal pain caused by biliary stones</li>
</ul>
<p>When the child reaches an acute stage of this disease, there is an increase in the amount of unconjugated bilirubin. This condition is seen as a medical emergency, and he may suffer these symptoms:</p>
<ul className='common_list'>
    <li>Fever</li>
    <li><Link href="/articles/diarrhoea-causes-symptoms-treatment-prevention/">Diarrhea</Link></li>
    <li>Seizures</li>
    <li>Vomiting</li>
    <li>Confusion</li>
    <li>Difficulty swallowing</li>
    <li>Slurred speech</li>
    <li>Change in manner of walking, frequent falling and staggering</li>
</ul>

<h3>Diagnosis</h3>
<p>In the initial stages of this disease, the child will suffer from jaundice, though his spleen and liver will not be enlarged, as revealed by an abdominal exam. In a chronic stage, the child will have an increased heart rate, poor fluid circulation through perfusion, and misalignment of the eyes and muscle spasms.</p>
<p>Lab tests show raised levels of unconjugated bilirubin, low levels of albumin, and normal levels of transaminases, among others. The specialist may also ask for an MRI and an EEG.</p>

<h3>Treatment</h3>
<p>This condition is basically treated by phototherapy. This method involves blue LED light being shone on the child in an apparatus resembling a tanning bed. This goes on for about 10-12 hours per day. In this method, the blue light breaks down the unconjugated bilirubin into benign compounds. Since the child is exposed to this light for many hours, their skin thickens, and the phototherapy routine is increased. This is not advised as it hampers the child&apos;s quality of life.</p>
<p>The child is also given medications, apart from vitamins, creatine, coenzyme Q and L-carnitine. If the unconjugated bilirubin reaches a toxic level, the child is given intravenous fluid.</p>
<p>Another important form of treatment is liver transplantation. By infusing a new liver into the child&apos;s system, unconjugated bilirubin can be converted into the required conjugated bilirubin. By giving the child immunosuppressants, the liver is accepted by the child&apos;s body. By putting a child through <Link href="/department/institute-of-liver-disease-transplantation/paediatric-liver-transplantation">liver transplantation</Link>, he does not need to go through phototherapy and need not worry about any neurological problems or death due to poisonous unconjugated bilirubin levels.</p>

<h3>Side Effects of the Treatment</h3>
<p>It is important to note that Crigler-Najjar syndrome is treated very effectively by exposing your skin to fluorescent light or sunlight. However, such a treatment can increase your risk of being exposed to ultraviolet radiation that can lead to skin cancer. A new technology that uses LED blue lights (similar to the light that emits from your phone screen) is the safest treatment option because it reduces your exposure to ultraviolet radiation.</p>
<p>Phototherapy might become ineffective as you age and grow, to treat Crigler-Najjar syndrome. As your body mass increases, it causes your skin to thicken. This makes it difficult for light to reach bilirubin molecules.</p>

</div>

        </div>
    </section>

<Accordion AccordionData={faqData} title={"Frequently Asked Questions"} text="" bg={`gray_bg`} />

    </>
  )
}
