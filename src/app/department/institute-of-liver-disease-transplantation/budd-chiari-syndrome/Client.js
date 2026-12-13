import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import Accordion from '@/app/components/DepartmentComponents/Accordion/Accordion'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'budd-chiari-syndrome'
const PAGE_NAME = 'Institute of Liver Disease & Transplantation'

const faqData = [
    {
        title: "What is the life expectancy with Budd-Chiari?",
        content: "If left untreated, a complete blockage of the hepatic vein can lead to liver failure, with most patients not surviving beyond three to five years. A liver transplant can help you live longer. Research indicates that people generally survive longer when their veins are partially obstructed rather than completely blocked. However, with prompt diagnosis and treatment, the 5-year survival rate can be as high as 90%. Factors like the extent of vein blockage and the presence of underlying conditions significantly influence long-term prognosis."
    },
    {
        title: "Is Budd-Chiari syndrome curable?",
        content: "Budd-Chiari syndrome is potentially curable, especially when diagnosed and treated early. While it can be a chronic condition, effective treatments like anticoagulants, angioplasty, shunting, and in severe cases, liver transplantation, can significantly improve outcomes and even lead to a cure in some instances."
    },
    {
        title: "What genders are predominantly affected by Budd-Chiari syndrome?",
        content: "Budd-Chiari syndrome affects both males and females, but the gender distribution varies by geographical location. In Western countries, it is more commonly diagnosed in females, while in Asian countries, it is more common in males."
    },
    {
        title: "What is the difference between portal vein thrombosis and Budd-Chiari syndrome?",
        content: "Portal vein thrombosis (PVT) and Budd-Chiari syndrome (BCS) are both conditions involving blood clots in the liver's veins, but they affect different vessels. PVT involves a clot in the portal vein, which carries blood from the digestive system to the liver, while BCS involves a clot in the hepatic veins, which carry blood away from the liver. This leads to different clinical presentations and management strategies."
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
<h2 className={style.subHeading}>Budd Chiari Syndrome</h2>

{/* page contents here  */}
<p>A rare condition that affects just one in every million adults, <b>Budd-Chiari syndrome</b> results from blood clots that partially or completely block blood flow out of the liver. This blockage could occur anywhere from the small or large veins that transport blood from the hepatic veins to the inferior vena cava. It is also known as <b>Hepatic Vein Thrombosis (HVT)</b>.</p>

<h3>Causes</h3>
<p><b>Budd Chiari Syndrome</b> can be due to genetic reasons, diseases or medication. Whatever causes blood clotting in the liver&apos;s veins causes HVT.</p>
<p>Its most common causes are:</p>
<ul className='common_list'>
    <li>Congenital blood disorders</li>
    <li>Vein inflammation</li>
    <li><Link href="/department/institute-of-liver-disease-transplantation/liver-cancer">Liver cancer</Link> and trauma</li>
    <li>Autoimmune disorders</li>
    <li>Infections</li>
    <li>Pregnancy</li>
    <li>Inflammatory disorders</li>
    <li>Birth control pills</li>
    <li>Connective tissue disorders</li>
    <li>Immunosuppressant drugs</li>
</ul>

<h3>Symptoms</h3>
<ul className='common_list'>
    <li><Link href="/articles/nausea-causes-symptoms-treatment-prevention/">Nausea</Link></li>
    <li>Jaundice</li>
    <li>Fatigue</li>
    <li><Link href="/articles/abdominal-pain-causes-types-and-treatment/">Abdominal pain</Link></li>
    <li>Fluid accumulation in the abdomen</li>
    <li>Enlarged spleen</li>
    <li>Severe bleeding in the oesophagus</li>
    <li>Narrow or blocked veins</li>
</ul>

<h3>Types</h3>
<p>Budd-Chiari syndrome (BCS) can be classified in several ways, including by disease duration, location of obstruction, and whether it&apos;s primary or secondary. Acute, subacute, and chronic are common classifications based on disease duration. Primary BCS results from hepatic vein blockage, while secondary BCS involves external compression or invasion.</p>
<p>Here&apos;s a detailed breakdown:</p>
<p><b>1. By Duration/Onset:</b></p>
<ul className='common_list'>
    <li><b>Acute BCS:</b> Symptoms develop rapidly (over weeks) and can include severe abdominal pain, ascites, and liver failure.</li>
    <li><b>Subacute BCS:</b> Symptoms develop more gradually (over months) and can include less severe ascites and portal hypertension.</li>
    <li><b>Chronic BCS:</b> Symptoms develop slowly over a long period, potentially leading to cirrhosis and its complications.</li>
</ul>
<p><b>2. By Location of Obstruction:</b></p>
<ul className='common_list'>
    <li><b>Hepatic vein occlusion:</b> Blockage of one or more hepatic veins.</li>
    <li><b>Inferior vena cava (IVC) occlusion:</b> Blockage of the IVC, sometimes with involvement of the hepatic veins.</li>
    <li><b>Mixed type:</b> Involves a combination of hepatic vein and IVC obstruction.</li>
</ul>
<p><b>3. By Cause:</b></p>
<ul className='common_list'>
    <li><b>Primary BCS:</b> The obstruction originates from within the hepatic veins, often due to thrombosis or a membrane.</li>
    <li><b>Secondary BCS:</b> The obstruction is caused by something outside the veins, such as tumours, cysts, or external compression.</li>
</ul>
<p><b>4. Other Classifications:</b></p>
<ul className='common_list'>
    <li><b>Fulminant BCS:</b> A rare, severe form characterised by hepatic encephalopathy and rapid liver failure.</li>
    <li><b>Acute on chronic BCS:</b> An acute exacerbation of chronic BCS, often triggered by a new event.</li>
</ul>

<h3>Diagnosis</h3>
<p>Budd-Chiari syndrome (BCS) diagnosis is based on clinical findings, imaging, and sometimes liver biopsy.</p>
<p>Diagnostic Steps:</p>
<p><b>1. Clinical Suspicion:</b></p>
<p>Doctors suspect BCS in patients with symptoms like abdominal pain, ascites (fluid buildup in the abdomen), jaundice, and an enlarged liver, especially when these occur without a clear cause. Conditions that predispose to blood clots are also considered.</p>
<p><b>2. Initial Imaging: Doppler Ultrasound:</b></p>
<p>This test is usually the first step and can reveal abnormalities in the hepatic veins, like narrowed or blocked vessels, abnormal blood flow, and signs of portal hypertension.</p>
<p><b>3. Further Imaging: CT and MRI:</b></p>
<ul className='common_list'>
    <li><b>CT scans:</b> can show an enlarged liver, ascites, and signs of hepatic vein obstruction.</li>
    <li><b>MRI scans</b> are valuable for assessing liver morphology, detecting subtle changes, and differentiating BCS from other liver conditions. MRI can also evaluate the extent of liver damage and identify complications.</li>
</ul>
<p><b>4. Liver Biopsy:</b></p>
<p>If non-invasive imaging is inconclusive or if the thrombosis is limited to small intrahepatic veins, a liver biopsy may be necessary. The biopsy can reveal signs of blood outflow obstruction, such as congestion, necrosis, or fibrosis.</p>
<p><b>5. Laboratory Tests:</b></p>
<p>Blood tests are done to assess liver function and rule out other potential causes of liver disease. Tests for thrombophilia (tendency to clot) are also important.</p>
<p><b>6. Venography (If Needed):</b></p>
<p>In some cases, venography (X-ray of veins) may be used to visualise the hepatic veins and confirm the diagnosis, especially if other tests are inconclusive.</p>

<h3>Treatment</h3>
<p>Treatment for Budd-Chiari syndrome focuses on dissolving clots or widening narrowed hepatic veins or the IVC to reduce liver swelling and prevent scarring. Treatments will manage the underlying condition that caused you to develop clots. Issues like portal hypertension, characterised by elevated blood pressure in the portal vein, require careful management.</p>
<h4>Medications</h4>
<p>Doctors may prescribe anticoagulants, like heparin or warfarin, to help break down blood clots.</p>
<h4>Nonsurgical Procedures</h4>
<p>Your doctor might perform a procedure to reroute blood flow and reduce pressure in your vessels. These procedures include:</p>
<ul className='common_list'>
    <li><b>Transjugular intrahepatic portosystemic shunt (TIPS):</b> The doctor makes a tunnel through your liver with a needle. These procedures link the portal vein, which brings blood to the liver, with one of the hepatic veins, which carries blood away from the liver. Using X-ray guidance, a stent (a small metal tube) is inserted into the tunnel to keep it open.</li>
    <li><b>Percutaneous transluminal angioplasty:</b> A catheter (a thin, hollow tube with a balloon at the tip) is inserted through your skin and into a blood vessel. They will guide the catheter to the clot or the narrowed area. When the catheter arrives at the targeted area, the doctor inflates a balloon to expand the vein. A stent can be inserted at the location to maintain the vein&apos;s openness.</li>
</ul>
<h4>Liver Transplant</h4>
<p>If treatments haven&apos;t helped or aren&apos;t an option, you may need a liver transplant. This is particularly necessary if you have liver failure, cirrhosis, or complications like variceal bleeding or ascites that don&apos;t respond to medication.</p>

<h3>Risk Factors</h3>
<p>Several risk factors have been linked to Budd-Chiari Syndrome, which may raise the chances of developing the disorder. Some of them include:</p>
<ul className='common_list'>
    <li><b>Oral contraceptives administration:</b> The use of estrogen-containing oral contraceptives increases the risk of developing Budd-Chiari syndrome twofold. If you have thrombogenic diseases, oral contraceptives seem to increase the risk of thrombosis.</li>
    <li><b>Trauma:</b> If there is severe trauma, the veins over the liver may burst, and this may result in a dramatic consequence of developing a syndrome (group of symptoms).</li>
    <li><b>Inflammatory diseases:</b> Anyone with inflammatory disorders such as inflammatory bowel disease or Behcet&apos;s disease is at a greater risk for developing thromboembolic complications, which may eventually lead to Budd-Chiari syndrome.</li>
    <li><b>Coronavirus disease (COVID-19):</b> A study done in 2023 demonstrated that inflammatory and coagulation disorders associated with coronavirus disease 2019 (COVID-19) can cause Budd-Chiari syndrome.</li>
    <li><b>Cancers:</b> Several cancers, such as hepatocellular carcinoma, may have the tendency to cause Budd-Chiari syndrome through invasion of venous outflow.</li>
</ul>

<h3>Complications</h3>
<p>Budd-Chiari syndrome, characterised by the obstruction of hepatic venous outflow, can lead to several serious complications. These include portal hypertension, hepatic encephalopathy, variceal haemorrhage, hepatorenal syndrome, bacterial peritonitis, and hepatocellular carcinoma. Untreated, it can result in progressive liver failure and death.</p>
<p>Untreated Budd-Chiari syndrome generally may have complications such as:</p>
<ul className='common_list'>
    <li>Hepatic encephalopathy (the loss of brain function resulting from the liver&apos;s inability to eliminate toxins from the blood)</li>
    <li>Variceal haemorrhage (rupture of blood vessels located all over the digestive system)</li>
    <li>Hepatorenal syndrome (Kidney failure due to liver dysfunction)</li>
    <li>Portal hypertension (increased blood pressure in the vein that carries deoxygenated blood to the liver from the intestines)</li>
    <li>Bacterial peritonitis (infection of abdominal fluid) in the presence of ascites</li>
    <li><Link href="/department/institute-of-liver-disease-transplantation/primary-hcc-hepatocellular-carcinoma">Hepatocellular carcinoma</Link> (liver cancer)</li>
</ul>

<h3>Prevention</h3>
<p>To prevent this disorder, it is important to manage the risk factors that give rise to Budd-Chiari Syndrome. You could focus on:</p>
<ul className='common_list'>
    <li><b>Thrombosis risk management:</b> Taking care of diseases that raise the risk of thrombosis is essential since Budd-Chiari syndrome is frequently brought on by blood clots in the hepatic veins.</li>
    <li><b>Oral Contraceptives and Pregnancy:</b> In women, particularly those of childbearing age, careful consideration of oral contraceptive use and monitoring during pregnancy is important due to the increased risk of blood clots.</li>
    <li><b>Surveillance throughout the pregnancy:</b> Many women of childbearing age suffer from Budd-Chiari syndrome. If you have an underlying prothrombotic disease, pregnancy can exacerbate your condition and lead to Budd-Chiari syndrome. Additional prothrombotic disease screening must be conducted for these women.</li>
    <li><b>Drug use monitoring:</b> Certain drugs may make clotting more likely. Use of them should only be done under medical supervision.</li>
    <li><b>Lifestyle modifications:</b> Obesity caused by a lack of exercise is causing a rise in thrombotic illnesses such as venous thromboembolism. Since thrombotic diseases can cause blockages in blood vessels, it is highly recommended to maintain a healthy weight.</li>
    <li><b>Inflammatory Bowel Disease (IBD):</b> IBD can increase the risk of blood clots, so managing IBD effectively can be a preventative measure.</li>
</ul>

</div>

        </div>
    </section>

<Accordion AccordionData={faqData} title={"Frequently Asked Questions"} text="" bg={`gray_bg`} />

    </>
  )
}
