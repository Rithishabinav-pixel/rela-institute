import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import Accordion from '@/app/components/DepartmentComponents/Accordion/Accordion'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'portal-hypertension'
const PAGE_NAME = 'Institute of Liver Disease & Transplantation'

const faqData = [
    {
        title: "1. What are the 3 categories of portal hypertension?",
        content: "Portal hypertension is classified into three types: prehepatic, intrahepatic, and posthepatic."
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
<h2 className={style.subHeading}>Portal Hypertension: Common Symptoms &amp; Treatment</h2>

{/* page contents here  */}
<p>Portal hypertension refers to the <b>elevated blood pressure</b> within the <b>portal venous system</b>, which includes the portal vein and its tributaries. The portal vein carries nutrient-rich blood from the digestive organs to the liver for processing. When the blood flow encounters resistance or obstruction in the liver, it increases pressure within the portal system, leading to portal hypertension.</p>

<h3>Who gets portal hypertension?</h3>
<p>Portal hypertension can occur in individuals of any age, but it is commonly associated with certain underlying liver diseases. Chronic liver conditions such as <Link href="/department/institute-of-liver-disease-transplantation/liver-cirrhosis">cirrhosis</Link>, hepatitis B and C, alcoholic liver disease, and <Link href="/department/institute-of-liver-disease-transplantation/non-alcoholic-fatty-liver-disease">non-alcoholic fatty liver disease (NAFLD)</Link> are common causes of portal hypertension. Other factors contributing to its development include blood clots in the portal vein (portal vein thrombosis), schistosomiasis (a parasitic infection), and genetic disorders affecting the liver.</p>

<h3>How serious is portal hypertension?</h3>
<p>Portal hypertension is a serious medical condition that can lead to various complications. Increased pressure within the portal system can cause the development of varices, which are dilated veins in the oesophagus, stomach, and rectum. These varices are prone to bleeding, and severe bleeding can be life-threatening.</p>
<p>Additionally, portal hypertension can lead to ascites (fluid accumulation in the abdomen), hepatic encephalopathy (brain dysfunction due to liver failure), and hepatorenal syndrome (kidney dysfunction associated with liver disease).</p>

<h3>Symptoms</h3>
<ul className='common_list'>
    <li><b>Variceal bleeding:</b> One of the primary symptoms of portal hypertension is bleeding from the varices. This can manifest as vomiting blood, passing black tarry stools (melena), or having bright red blood in the stool (hematochezia).</li>
    <li><b>Ascites:</b> Fluid accumulation in the abdominal cavity can cause bloating, abdominal distension, and weight gain.</li>
    <li><b>Splenomegaly:</b> Enlargement of the spleen is a common finding in portal hypertension. It may cause discomfort or pain in the left upper abdomen.</li>
    <li><b>Hepatic encephalopathy:</b> This condition results in cognitive and neurological abnormalities, including confusion, forgetfulness, personality changes, and even coma.</li>
    <li><b>Jaundice:</b> In advanced cases of portal hypertension, yellowing of the skin and eyes (jaundice) may occur due to impaired liver function.</li>
</ul>

<h3>Causes</h3>
<p>The main cause of portal hypertension is liver disease. Chronic liver conditions such as cirrhosis, which can be caused by excessive alcohol consumption, viral hepatitis, autoimmune diseases, or metabolic disorders, are the leading contributors to portal hypertension. Other causes include blood clots in the portal vein, which can occur spontaneously or due to certain medical conditions, and schistosomiasis, a parasitic infection commonly found in some regions.</p>

<h3>What are the clinical signs of portal hypertension?</h3>
<p>Clinical signs of portal hypertension may include:</p>
<ul className='common_list'>
    <li><b>Enlarged spleen (splenomegaly):</b> The spleen often becomes enlarged due to portal hypertension. It can be detected during a physical examination as an enlargement of the left upper abdomen.</li>
    <li><b>Ascites:</b> Fluid accumulation in the abdominal cavity leads to swelling and distension. The presence of ascites can be confirmed by physical examination or imaging studies.</li>
    <li><b>Jaundice:</b> When liver function is compromised, bilirubin, a yellow pigment, accumulates in the body. This can cause yellowing of the skin and eyes (jaundice), a sign of advanced liver disease.</li>
    <li><b>Palmar erythema:</b> In some cases, the palms of the hands may exhibit a reddish colouration, known as palmar erythema. This is caused by increased blood flow to the skin due to altered circulation in the liver.</li>
    <li><b>Spider angiomas:</b> Spider angiomas are small, spider-like blood vessels that appear on the skin. They are caused by increased pressure in the blood vessels and are commonly found on the face, chest, and upper extremities.</li>
</ul>

<h3>What tests will be done to diagnose this condition?</h3>
<p>To diagnose portal hypertension, a comprehensive evaluation is necessary. To diagnose portal hypertension, your healthcare provider may order the following tests:</p>
<ul className='common_list'>
    <li><b>Blood tests:</b> Liver function tests and coagulation studies can assess liver function and detect any abnormalities.</li>
    <li><b>Imaging studies:</b> Ultrasound, CT scan, or MRI can provide detailed images of the liver, portal vein, and other abdominal structures. Doppler ultrasound is particularly useful in evaluating blood flow within the portal system. Doppler ultrasound can evaluate blood flow within the portal system and detect any obstructions or abnormalities.</li>
    <li><b>Upper gastrointestinal endoscopy:</b> This procedure allows direct visualisation of the oesophagus, stomach, and upper part of the small intestine. It is used to detect and grade oesophageal varices, dilated veins prone to bleeding.</li>
    <li><b>Liver biopsy:</b> In some cases, a small sample of liver tissue may be obtained through a biopsy to assess the severity of liver damage and determine the underlying cause.</li>
    <li><b>Hepatic venous pressure gradient (HVPG) measurement:</b> This invasive procedure measures the pressure within the portal vein to assess the severity of portal hypertension. It can also help guide treatment decisions.</li>
</ul>

<h3>Prevention</h3>
<p>Prevention of portal hypertension primarily involves addressing the underlying causes, particularly liver diseases. Some preventive measures include:</p>
<ul className='common_list'>
    <li><b>Limiting alcohol consumption:</b> Excessive alcohol intake can cause liver damage and increase the risk of developing portal hypertension. Moderation or abstinence is advised.</li>
    <li><b>Vaccinations:</b> Immunisations against hepatitis A and B can reduce the risk of viral hepatitis, a common cause of liver disease.</li>
    <li><b>Safe sex practices:</b> Practising safe sex and avoiding risky behaviours like sharing needles can help prevent viral hepatitis and other sexually transmitted infections.</li>
    <li><b>Maintaining a healthy weight:</b> Obesity and non-alcoholic fatty liver disease (NAFLD) can contribute to the development of liver disease. Adopting a healthy lifestyle with regular exercise and a balanced diet can help prevent these conditions.</li>
    <li><b>Taking precautions against liver toxins:</b> Avoiding exposure to substances that can harm the liver, such as certain medications, chemicals, and toxins, can reduce the risk of liver damage.</li>
    <li><b>Dietary guidelines</b>, such as eating a low-sodium (salt) diet, are important. You cannot consume more than 2 grams of sodium per day. You may be recommended a reduced protein intake if confusion is a symptom.</li>
</ul>

<h3>Who to Consult?</h3>
<p>If you suspect you may have portal hypertension or are at risk due to underlying liver disease, it is essential to consult a healthcare professional. A <Link href="/department/hepatology-medical-gastroenterology/team/"><b>gastroenterologist</b> &amp; <b>hepatologist</b></Link> specialises in diagnosing and treating liver diseases and portal hypertension. They can provide an accurate diagnosis, develop a suitable treatment plan, and offer guidance on lifestyle modifications to manage the condition effectively.</p>

<h3>When Should I Call my Healthcare Provider?</h3>
<p>Portal hypertension is a serious condition that can lead to life-threatening complications. Call your healthcare provider immediately if you notice any of these symptoms:</p>
<ul className='common_list'>
    <li>Skin turning yellow</li>
    <li>Unusual abdominal swelling</li>
    <li>Sudden, unexplained weight loss</li>
    <li>Vomiting blood or material resembling coffee grounds</li>
</ul>

</div>

        </div>
    </section>

<Accordion AccordionData={faqData} title={"Frequently Asked Questions"} text="" bg={`gray_bg`} />

    </>
  )
}
