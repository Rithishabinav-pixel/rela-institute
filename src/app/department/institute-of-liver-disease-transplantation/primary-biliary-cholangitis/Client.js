import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import Accordion from '@/app/components/DepartmentComponents/Accordion/Accordion'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'primary-biliary-cholangitis'
const PAGE_NAME = 'Institute of Liver Disease & Transplantation'

const faqData = [
    {
        title: "How does primary biliary cholangitis affect my body?",
        content: "When you have chronic inflammation, it degrades your body’s tissues over time. Having constant inflammation causes scarring. Scarring of the bile ducts, which causes them to narrow and become distorted, blocks the normal flow of bile. When bile backs up into your liver, it causes inflammation and eventually, scarring (cirrhosis)."
    },
    {
        title: "Is primary biliary cholangitis serious?",
        content: "Yes, Primary Biliary Cholangitis (PBC) is a serious, chronic, and progressive liver disease. Without treatment, the condition may cause serious complications, including liver failure, which can be life-threatening without a transplant. While the disease progresses slowly in many cases, it can advance more rapidly in others, potentially causing significant liver damage and scarring (cirrhosis). Timely diagnosis and treatment are essential to control the disease and avoid severe health complications."
    },
    {
        title: "Difference between primary biliary cholangitis and primary sclerosing cholangitis.",
        content: "Primary biliary cholangitis and primary sclerosing cholangitis are liver conditions that cause bile duct inflammation and damage, but they affect different ducts and occur in different patient groups. PBC mainly targets the small bile ducts inside the liver (intrahepatic), whereas PSC involves all bile ducts, including those outside the liver (extrahepatic). PBC predominantly affects women, while PSC is more common in men."
    },
    {
        title: "How long can you live with primary biliary cholangitis?",
        content: "With primary biliary cholangitis (PBC), life expectancy varies, but many individuals can live for many years, even decades, with appropriate management. The disease progresses at different rates, and some people may live for 10 to 20 years or more with PBC. However, for those with advanced PBC or those who don’t respond well to treatment, liver transplantation may be necessary for survival. For individuals who undergo a successful liver transplant, the 10-year survival rate is approximately 65%."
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
<h2 className={style.subHeading}>Primary Biliary Cholangitis</h2>

{/* page contents here  */}
<p>The disease, <b>Primary Biliary Cholangitis</b> (PBC) or <b>Primary Biliary Cirrhosis,</b> results when the liver&rsquo;s bile ducts are damaged. Through these outlets, bile pours into the small intestine. Here, bile breaks down fats and helps absorb vitamins soluble in fat. It also absorbs other vitamins.</p>
<p>When <b><Link href="/department/institute-of-liver-disease-transplantation/bile-duct-tumours/">bile ducts</Link></b> are damaged, bile accumulates in the liver. When this happens over a protracted period, the bile build-up harms the liver and could cause cirrhosis and permanent scarring.</p>
<p>Though people suffering from PBC do not generally display its symptoms for a 10-year period, once the symptoms are displayed, the individual&rsquo;s life expectancy rarely exceeds 10 years.</p>

<h3>Stages of PBC</h3>
<p>There are four stages in the development of PBC. They depend on how far this organ has been damaged.</p>
<ul className='common_list'>
    <li>Middling-sized bile ducts display damage and signs of inflammation.</li>
    <li>Tiny bile ducts are blocked.</li>
    <li>Scarring begins in this stage.</li>
    <li>The development of <Link href="/department/institute-of-liver-disease-transplantation/liver-cirrhosis">cirrhosis</Link> is seen in this stage. This proves that the liver has received permanent and severe scarring.</li>
</ul>

<h3>Signs and Symptoms</h3>
<p>The progression of PBC is so slow that one may not have symptoms for many years after a diagnosis is made. The initial symptoms are dry eyes and mouth, fatigue, and itchy skin.</p>
<p>Later, other symptoms develop, such as:</p>
<ul className='common_list'>
    <li>Stomach ache</li>
    <li>Skin darkening</li>
    <li>Loss of appetite</li>
    <li>Dry mouth</li>
    <li>Dry eyes</li>
    <li>Pain in the muscles, joints, and bones</li>
    <li><Link href="/articles/nausea-causes-symptoms-treatment-prevention/">Nausea</Link></li>
    <li>White or yellow bumps developing below the skin</li>
    <li><Link href="/articles/jaundice-causes-types-treatment-prevention-tips/">Jaundice</Link></li>
    <li>Swollen stomach due to fluid accumulation</li>
    <li>Oedema</li>
    <li>Fractures due to weak bones</li>
    <li><Link href="/articles/diarrhoea-causes-symptoms-treatment-prevention/">Diarrhoea</Link></li>
</ul>
<p>With time, PBC can cause increasing liver damage when the bile and other substances lie trapped in the organ. With the bile accumulated in the liver, very little of it can be used for digestion. In the absence of bile, the body cannot absorb sufficient nutrients from food.</p>

<h3>Causes</h3>
<p>PBC is a disease that makes the body&rsquo;s immune system produce antibodies to destroy normal body tissues. The body&rsquo;s immune system&rsquo;s T cells make the mistake of assaulting the liver and damaging the bile duct&rsquo;s cells.</p>
<p>Though doctors aren&rsquo;t sure of the cause of the attack by the immune system, they feel it might be due to environmental and genetic factors. Women are far more likely to suffer from PBC than men.</p>

<h3>Risk Factors</h3>
<p>The risk factors of PBC include:</p>
<ul className='common_list'>
    <li>Being between 30 and 60 years old</li>
    <li>Having a parent or member of the family already suffering from PBC</li>
    <li>Smoking</li>
    <li>Having high exposure to some chemicals</li>
</ul>
<p><b>Complications</b></p>
<p>As liver damage worsens, primary biliary cholangitis can cause serious health problems, including:</p>
<ul className='common_list'>
    <li><b>Cirrhosis (liver scarring):</b> Scarring makes it harder for the liver to function, potentially leading to liver failure and other complications.</li>
    <li><b>Portal hypertension:</b> Scar tissue in the liver slows blood flow through the portal vein, increasing pressure and preventing proper toxin filtration.</li>
    <li><b>Varices (enlarged veins):</b> Blood may back up into veins in the stomach and esophagus, which can rupture and cause life-threatening bleeding.</li>
    <li><b>Splenomegaly (enlarged spleen):</b> Toxin buildup can cause the spleen to swell with white blood cells and platelets.</li>
    <li><b><Link href="/department/institute-of-liver-disease-transplantation/liver-cancer">Liver cancer</Link>:</b> Scarring increases the risk, requiring regular screening.</li>
    <li><b><Link href="/department/institute-of-liver-disease-transplantation/gall-stone-disease">Gallstones</Link> and bile duct stones:</b> Blocked bile flow can form stones, causing pain and infection.</li>
    <li><b>Vitamin deficiencies:</b> When bile flow is impaired, the body may not absorb vitamins A, D, E, and K properly, which can result in issues like night blindness and bleeding problems.</li>
    <li><b>Osteoporosis (weak bones):</b> People with PBC are prone to brittle bones that break easily.</li>
    <li><b>High cholesterol:</b> Elevated cholesterol levels are common in PBC.</li>
    <li><b>Hepatic encephalopathy (reduced mental function):</b> Advanced disease can cause memory, concentration, and personality changes.</li>
    <li><b>Increased risk of other diseases:</b> PBC may be linked to additional health conditions due to impaired liver function.</li>
</ul>

<h3>Prevention</h3>
<p>Causes of PBC are unknown; however, you can do the following to reduce the extent of liver damage:</p>
<ul className='common_list'>
    <li>Eat nutritious food that has an abundance of Vitamins A, D, E, and K. By taking foods rich in Vitamin D and calcium, you could prevent osteoporosis.</li>
    <li>Avoid shellfish and foods rich in salt, carbs, and fats.</li>
    <li>Exercise regularly, particularly walking.</li>
    <li>Give up bad habits like smoking, drinking, and doing drugs.</li>
    <li>Take medicines regularly as instructed by your doctor.</li>
</ul>

<h3>Diagnosis</h3>
<p>The early stages of PBC do not show any definite symptoms, so this condition is best diagnosed during a blood test. This is usually done by a hepatologist or liver specialist. The specialist will ask you about your personal health history, your family history, and your symptoms. You will also need to go through a physical medical test.</p>
<p>To diagnose PBC, the tests you will be advised to undergo are:</p>
<ul className='common_list'>
    <li>Blood tests to determine the functioning of the liver and liver enzymes</li>
    <li>AMA tests to check for autoimmune disease</li>
    <li>Liver biopsy to check for cirrhosis or abnormal cells, such as cancer</li>
    <li>Imaging tests like CT scan, ultrasound, X-rays, and MRI scans will also be performed</li>
</ul>

<h3>Treatment</h3>
<p>There is no known cure for PBC, though there are medications that can retard its progress. Since bad habits usually harm the functioning of the liver, one way of treating this condition is to get rid of habits like smoking, drinking and using drugs.</p>
<p>Choosing low-sodium foods can also help. When medications don&rsquo;t help, your doctor may suggest a liver transplant.</p>
<h4>Preparing for Your Appointment</h4>
<p>To be prepared for your <Link href="/doctor/prof-dr-mohamed-rela">appointment</Link>, arrive on time. Bring with you a list of all the medications you take, the symptoms you experience, your personal information, and any questions you would like to ask your doctor. Take along with you a family member or close friend who can fill in the gaps of information you would like your doctor to have. If you think of anything to say to your doctor or ask him, do so at the appointment.</p>

<h3>Management</h3>
<h4>Medical Management</h4>
<p>Doctors manage this condition with the help of specific medication. If one&rsquo;s condition worsens despite this treatment, a liver transplant is suggested. The patient may undergo severe itching, which may be cured with specific medication.</p>
<h4>Lifestyle & Others</h4>
<ul className='common_list'>
    <li>Avoid alcohol and tobacco completely</li>
    <li>Exercise regularly</li>
    <li>Eat low-sodium foods</li>
    <li>Avoid eating shellfish and oysters</li>
</ul>

<h3>WHY Rela Hospital</h3>
<h4>Advantages/Expertise</h4>
<p>With the setting up of <b>Dr.Rela Hospital, Chrompet, Chennai,</b> India, liver disease treatment isn&rsquo;t difficult. World-renowned expert Dr.Rela and his team of specialists are at your service here, round-the-clock. So, whether you want primary biliary cirrhosis treatment or any other liver disease, the experts here will attend to you using state-of-the-art equipment and medical techniques.</p>
<p>Already, they have built up a reputation for themselves in the niche field as being experts in <b>cholangitis treatment in Chennai,</b> India. But you can also expect to experience their expertise as Liver Cirrhosis specialists in India. Of course, in the event that you need liver transplantation in end-stage liver disease, you can expect the finest treatment from them.</p>
</div>

        </div>
    </section>

<Accordion AccordionData={faqData} title={"Frequently Asked Questions"} text="" bg={`gray_bg`} />

    </>
  )
}
