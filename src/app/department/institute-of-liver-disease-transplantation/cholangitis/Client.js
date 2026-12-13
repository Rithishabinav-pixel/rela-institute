import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'cholangitis'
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
<h2 className={style.subHeading}>Cholangitis</h2>

{/* page contents here  */}
<p>Inflammation in the bile duct system causes Cholangitis. The <Link href="/department/institute-of-liver-disease-transplantation/bile-duct-tumors">bile duct system</Link> is responsible for carrying bile from the liver and gall bladder into the duodenum.</p>
<p>Generally, it is caused by a bacterial infection and occurs suddenly. However, in other cases, it could be long-term and chronic. Another section of people develops inflammation and cholangitis due to an autoimmune condition.</p>

<h3>Types</h3>
<p>There are four types of cholangitis:</p>
<ul className='common_list'>
    <li>Acute cholangitis or ascending cholangitis</li>
    <li>Primary sclerosing cholangitis (PSC)</li>
    <li>Secondary sclerosing cholangitis (SSC)</li>
    <li>Recurrent pyogenic cholangitis (RPC)</li>
</ul>

<h3>Signs and Symptoms</h3>
<p>Early symptoms of chronic cholangitis are:</p>
<ul className='common_list'>
    <li>Exhaustion</li>
    <li>Dry mouth</li>
    <li>Itchy skin</li>
    <li>Dry eyes</li>
</ul>
<p>The symptoms of long-term chronic cholangitis are:</p>
<ul className='common_list'>
    <li>Swollen ankles and feet</li>
    <li>Pain in the upper right side</li>
    <li>Hyperpigmentation</li>
    <li>Muscle pain</li>
    <li>Night sweats</li>
    <li>Pain in the joints or bones</li>
    <li>Bloating</li>
    <li>Fat deposits in the skin near the eyes and eyelids</li>
    <li>Fat deposits in the palms, knees, elbows, and soles of the feet</li>
    <li>Weight loss</li>
    <li>Greasy, clay-coloured bowels</li>
    <li>Mood swings and problems with memory</li>
</ul>

<h3>Causes</h3>
<p>There are several causes for the development of cholangitis. Sometimes, the cause is unknown. When diagnosed as chronic, cholangitis could be an autoimmune disease that results in inflammation.</p>
<p>Over a period, the inflammation can cause scars or the development of hard tissue within the bile ducts. This narrows and hardens the ducts and blocks smaller ducts.</p>
<p><b>Acute cholangitis is caused by:</b></p>
<ul className='common_list'>
    <li>A tumour</li>
    <li>Bacterial infection</li>
    <li>Blockages</li>
    <li><Link href="/department/institute-of-liver-disease-transplantation/gall-stone-disease">Gallstones</Link></li>
</ul>
<p>Cholangitis can also develop due to environmental causes, such as:</p>
<ul className='common_list'>
    <li>Bacterial, fungal, viral, or parasitic infections</li>
    <li>Chemicals</li>
    <li>Smoking</li>
</ul>

<h3>Risk Factors</h3>
<p>If you already suffer from gallstones, your risk for cholangitis is greater. Other risk factors are:</p>
<ul className='common_list'>
    <li>Suffering from inflammatory bowel disease, such as Crohn&rsquo;s disease or ulcerative colitis</li>
    <li>Having had medical procedures in the region of the bile duct</li>
    <li>Being diagnosed with human immunodeficiency virus (HIV)</li>
    <li>Travelling to areas with high exposure to parasites or worms</li>
</ul>

<h3>Prevention</h3>
<p>Generally, it is not possible to prevent cholangitis. However, since this condition is largely caused due to the presence of gallstones in the bile ducts, it could be possible to prevent the development of gallstones.</p>
<p>To prevent gallstones from developing, the following can be done:</p>
<ul className='common_list'>
    <li>Eat a healthy diet comprising sufficient soluble and insoluble amounts of fibre</li>
    <li>Exercise</li>
    <li>Quit smoking</li>
</ul>

<h3>Diagnosis</h3>
<p>Your doctor can test for cholangitis by performing certain scans and tests. The blood tests include:</p>
<ul className='common_list'>
    <li>Complete Blood Count (CBC)</li>
    <li>Blood culture</li>
    <li>Kidney function tests</li>
    <li>Liver function tests</li>
</ul>
<p>Through scans, the blood flow inside the liver and other parts of the abdomen show up. These scans are:</p>
<ul className='common_list'>
    <li>X-ray</li>
    <li>MRI scan</li>
    <li>Ultrasound</li>
    <li>CT scan</li>
</ul>

<h3>TREATMENT</h3>
<p>Treatment given for acute and chronic cholangitis varies because their causes are different. Treatment also varies upon how early the diagnosis is made. If untreated, both these kinds of cholangitis can cause serious complications.</p>
<p>If treating acute cholangitis, it is important to undergo treatment as early as possible. For this, your doctor may advise a 10-day course of antibiotics.</p>
<p>Procedures to be done in the hospital may also be advised, such as:</p>
<ul className='common_list'>
    <li>Intravenous fluids</li>
    <li>Bile duct drainage</li>
</ul>
<p>To treat chronic cholangitis, however, no medications are available, except for the drug ursodeoxycholic acid, which protects the liver by enhancing bile flow. However, it does not treat cholangitis.</p>
<p>Treating chronic cholangitis includes:</p>
<ul className='common_list'>
    <li>Management of Symptoms</li>
    <li>Monitoring Liver Function</li>
    <li>Procedures that Open Blocked Bile Ducts</li>
</ul>
<p>Common procedures for both acute and chronic cholangitis are:</p>
<ul className='common_list'>
    <li>Liver transplant</li>
    <li>Endoscopic therapy</li>
    <li>Surgery</li>
    <li>Percutaneous therapy</li>
</ul>
<p>If you suffer from the side effects of cholangitis, they can be treated in these ways:</p>
<ul className='common_list'>
    <li>Take Vitamins A, D, E, and K supplements</li>
    <li>Take Vitamin D and calcium supplements for osteoporosis</li>
    <li>Your doctor will monitor your high blood pressure reading and treat it</li>
</ul>

<h3>Preparing for Your Appointment</h3>
<p>There&rsquo;s a lot of ground to cover during your first appointment with your doctor, so it would help if you go well-prepared.</p>
<p>You can do this in these ways:</p>
<ul className='common_list'>
    <li>Write down the symptoms you&rsquo;ve been experiencing, any stresses you&rsquo;ve had, and any important personal information</li>
    <li>List out all the medications you&rsquo;re on and the supplements you take</li>
    <li>Take along with you a family member or friend who will provide the necessary information you might forget to provide</li>
    <li>List the questions you want to ask the doctor</li>
</ul>

<h3>Management</h3>

<h3>Medical Management</h3>
<p>In the absence of a cure for primary biliary cholangitis, there are medications that can retard the progression of this disease and lead to further complications. They are:</p>
<ul className='common_list'>
    <li><b>Ursodeoxycholic acid (UDCA): </b>This is the generally used first. It helps reduce liver scarring and overall liver function.</li>
    <li><b>Obeticholic acid (Ocaliva):</b> When given by itself or in combination with Ursodeoxycholic acid, it aids in improving liver function.</li>
    <li><b>Fibrates:</b> When taken with Ursodeoxycholic acid, they work to get rid of itching and liver inflammation.</li>
    <li><b>Liver transplant: </b>When all medications fail, a liver transplant is the last recourse a specialist takes for a successful long-term outcome.</li>
</ul>

<h3>Lifestyle &amp; Others</h3>
<p>Though medications may help you improve, there are certain lifestyle changes you should incorporate now to prevent any further complications. These are: opting for low-sodium foods, excluding raw shellfish from your diet, exercising so that you don&rsquo;t have bone loss, and giving up alcohol.</p>

<h3>Complications</h3>
<p>Cholangitis, if not treated, can lead to serious health problems. Potential complications include:</p>
<ul className='common_list'>
    <li><b>Liver problems:</b> Cholangitis can cause scarring of the liver (cirrhosis). Your liver function can become slow or even fail. It may lead to liver swelling, high blood pressure, and a greater risk of liver cancer.</li>
    <li><b>Gallstones:</b> Pain and infections can be caused by gallstones. Blocked bile may harden into gallstones.</li>
    <li><b>Enlarged spleen:</b> When the liver isn&rsquo;t working properly, it can&rsquo;t filter out wastes and toxins. This causes worn-out blood cells to accumulate in the spleen, making it enlarge.</li>
    <li><b>Enlarged veins:</b> Increased pressure in the liver can strain the veins in the stomach. This may result in enlarged, ruptured veins and can also trigger bleeding.</li>
    <li><b>Blood infection:</b> Acute cholangitis can lead to sepsis (a blood infection). This may be life-threatening if not treated.</li>
</ul>
</div>

        </div>
    </section>
  )
}
