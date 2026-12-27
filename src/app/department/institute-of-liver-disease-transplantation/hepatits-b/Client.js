import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import Accordion from '@/app/components/DepartmentComponents/Accordion/Accordion'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'hepatits-b'
const PAGE_NAME = 'Institute of Liver Disease & Transplantation'

const faqData = [
    {
        title: "How long are you contagious with hepatitis B?",
        content: "As long as the virus is active in your body, you are contagious. For instance, acute hepatitis B can last for up to six months, and you can spread the virus that entire time. If you have active chronic hepatitis B, you will be contagious for the rest of your life. The risk would be lower if you have inactive chronic hepatitis B."
    },
    {
        title: "How Common Is Hepatitis B in India?",
        content: "Hepatitis B is a significant public health issue in India, with an estimated 40 million infected people. In addition, India has one of the highest rates of Hepatitis B infection in the world, with an estimated 3-4% of the population infected."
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
<h2 className={style.subHeading}>What is Hepatitis B?</h2>

{/* page contents here  */}
<p>Hepatitis B is a serious public health issue affecting millions of people worldwide. This viral infection can cause acute and chronic liver disease, leading to severe complications if left untreated. Therefore, it is essential to thoroughly understand the disease, its causes, and how it can be prevented.</p>
<p>Hepatitis B is a viral infection that attacks the liver and can cause acute or chronic disease. The Hepatitis B virus (HBV) is spread through contact with infected bodily fluids such as blood, semen, and vaginal secretions. HBV can also be transmitted from mother to child during childbirth.</p>

<h3>Symptoms</h3>
<p>The symptoms of Hepatitis B can vary from person to person. Some people may not experience any symptoms, while others may develop symptoms such as</p>
<ul className='common_list'>
    <li>Fatigue</li>
    <li><Link href="/articles/abdominal-pain-causes-types-and-treatment/">Abdominal pain</Link></li>
    <li>Nausea</li>
    <li>Vomiting</li>
    <li>Joint pain</li>
    <li>Dark urine</li>
</ul>
<p>Some people may also develop jaundice, a yellowing of the skin and eyes.</p>

<h3>Risk Factors and Causes</h3>
<p>Risk factors for Hepatitis B include:</p>
<ul className='common_list'>
    <li>Being born to a mother who is infected with Hepatitis B</li>
    <li>Being sexually active with an infected partner</li>
    <li>Sharing needles or other drug-injecting equipment</li>
    <li>Having a job that involves contact with human blood</li>
    <li>Living in or travelling to regions with high rates of Hepatitis B, such as Asia, Africa, or the Pacific Islands</li>
</ul>
<p>The virus is spread through contact with infected blood or bodily fluids, such as during unprotected sex, sharing needles, or from mother to baby during childbirth.</p>

<h3>Types of Hepatitis</h3>
<p>There are several types of hepatitis, each caused by a different virus. The most common types of hepatitis are:</p>
<ul className='common_list'>
    <li><b>Hepatitis A:</b> This type of hepatitis is caused by the Hepatitis A virus and is usually spread through contaminated food or water or close contact with an infected person. Hepatitis A typically causes acute (short-term) infection, and most people recover fully without treatment.</li>
    <li><b>Hepatitis B:</b> This type of hepatitis is caused by the Hepatitis B virus and is usually spread through contact with infected blood or other bodily fluids, such as semen or vaginal secretions. Hepatitis B can cause acute or chronic (long-term) infection, leading to liver damage, <Link href="/department/institute-of-liver-disease-transplantation/liver-cirrhosis">cirrhosis</Link>, and liver cancer.</li>
    <li><b><Link href="/department/institute-of-liver-disease-transplantation/hepatitis-c">Hepatitis C</Link>:</b> This type of hepatitis is caused by the Hepatitis C virus and is usually spread through contact with infected blood. Hepatitis C can cause acute or chronic infection, leading to liver damage, cirrhosis, and liver cancer.</li>
    <li><b>Hepatitis D:</b> This type of hepatitis is caused by the Hepatitis D virus and can only occur in people already infected with Hepatitis B. Hepatitis D can cause acute or chronic infection, leading to more severe liver damage than Hepatitis B alone.</li>
    <li><b>Hepatitis E:</b> This type of hepatitis is caused by the Hepatitis E virus and is usually spread through contaminated food or water. Hepatitis E typically causes acute infection; most people recover fully without treatment.</li>
</ul>

<h3>Diagnosis</h3>
<p>Hepatitis B is diagnosed through blood tests, imaging methods such as elastography to check for cirrhosis, or a liver biopsy if your doctor requires more detailed information than blood tests and imaging can provide.</p>

<h3>Treatment</h3>
<p>Acute hepatitis B infection does not have a specific treatment. Any treatment aims to maintain good health but cannot cure the illness.</p>
<p>Treatment for chronic hepatitis B depends on your symptoms and overall health. Treatment options are:</p>
<ul className='common_list'>
    <li><b>Surveillance</b> - This means that your healthcare provider will keep an eye on your overall health. You will have to meet them at regular intervals. Your doctor may do blood and imaging tests to look for signs of the virus.</li>
    <li><b>Medication</b> - Your doctor may prescribe antiviral drugs or immunomodulators. These drugs reduce the risk of you spreading hepatitis B to anyone else. You will have to take these drugs for the rest of your life.</li>
    <li><b>Surgery</b> - If hepatitis B results in liver cancer, your healthcare provider might recommend partial liver removal surgery, and a liver transplant may be necessary if the entire liver must be removed.</li>
</ul>

<h3>Complications</h3>
<p>Any complications arising from hepatitis B infection will depend on the age of the infected person.</p>
<p>Infected infants are likely to develop long-term (chronic) infection and can get complications, such as scarring of the liver (cirrhosis), liver cancer, or liver failure (when the liver stops working). About 9 in 10 infants and 3 in 10 children have a chance of developing a chronic, lifelong infection.</p>
<p>Teenagers or adults are likely to become unwell with symptoms (acute hepatitis), but they have a smaller chance of developing a chronic infection.</p>
<p>Almost all adults (approximately 95 in 100) clear the virus from the body within 6 months. They develop immunity to future hepatitis B infections and do not develop long-term liver damage.</p>
<p>However, about 1 in 20 adults cannot eliminate the virus and go on to develop chronic hepatitis B. They are at risk of developing complications such as cirrhosis and liver cancer in the long term.</p>
<h4>Hepatitis B and Pregnancy</h4>
<p>Pregnant women infected with Hepatitis B can pass the virus on to their babies during childbirth. However, steps can be taken to reduce the risk of transmission, including a vaccine for the newborn and administering hepatitis B immune globulin (HBIG) to the infant.</p>

<h3>Prevention</h3>
<ul className='common_list'>
    <li>Get vaccinated against Hepatitis B.</li>
    <li>Practice safe sex by using condoms.</li>
    <li>Avoid sharing needles or other drug-injecting equipment.</li>
    <li>Ensure that all medical equipment is properly sterilised.</li>
    <li>Use only sterile instruments for tattoos, piercings, and other body modifications.</li>
    <li>Wash your hands thoroughly with soap and water before eating or preparing food.</li>
    <li>Avoid contact with the bodily fluids of someone infected with Hepatitis B.</li>
    <li>Do not share personal items such as toothbrushes, razors, or nail clippers with someone infected with Hepatitis B.</li>
    <li>Be cautious when travelling to countries with high rates of Hepatitis B, and avoid consuming food or beverages that may have been contaminated with the virus.</li>
    <li>If you are pregnant and have Hepatitis B, talk to your doctor about steps to reduce the risk of transmission to your baby during childbirth.</li>
</ul>

<h3>Who to consult for HBV?</h3>
<p>If you suspect that you may have Hepatitis B or have been diagnosed, you should consult a healthcare professional. A primary care physician or a specialist in infectious diseases or <b><Link href="/department/hepatology-medical-gastroenterology">gastroenterology</Link></b> can help diagnose and manage Hepatitis B. In addition, a <Link href="/department/hepatology-medical-gastroenterology/team"><b>hepatologist</b></Link>, a physician specialising in liver diseases, may also be involved in caring for people with Hepatitis B. It&apos;s crucial to find a healthcare professional who has experience and expertise in managing Hepatitis B to ensure that you receive the appropriate care and treatment.</p>

</div>

        </div>
    </section>

<Accordion AccordionData={faqData} title={"Frequently Asked Questions"} text="" bg={`gray_bg`} />

    </>
  )
}
