import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'chronic-liver-disease'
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
<h2 className={style.subHeading}>Chronic Liver Disease</h2>

{/* page contents here  */}
<p>Here, the liver is damaged over a prolonged period by continued and repeated injury. The cause of injury could be chronic viral infections such as hepatitis C or hepatitis B infection, or prolonged abuse of alcohol. Recently, fatty liver disease has been on the rise due to unhealthy dietary habits and a sedentary lifestyle. Over a period of time, fatty liver disease can lead to inflammation (damage) of the liver, and this can also cause chronic liver disease. Long-term diabetes is another cause of chronic liver disease due to fat accumulation in the liver.</p>
<p>Uncommon causes of chronic liver disease are primary biliary cirrhosis, primary sclerosing cholangitis, and autoimmune liver disease, where the own cells damage the liver due to their inability to recognise the liver as their own.</p>
<p>The chronically damaged liver goes through the stages of fibrosis and cirrhosis, during which the liver becomes hard and shrunken. This affects the liver function, causing jaundice, encephalopathy (confusion, forgetfulness, slowing of thought process), swelling of the abdomen and feet and abnormalities in the ability of blood to clot. The hardened liver increases the resistance to blood flow through the liver, causing complications, such as blood vomiting, blood in the stools and fluid in the abdomen. The third serious problem with cirrhosis is the development of liver cancer. Liver transplantation cures all these problems of cirrhosis by replacing the damaged liver with a new healthy liver.</p>

<h3>Severity of Chronic Liver Disease</h3>
<p>Not all patients with cirrhosis need transplantation. Liver transplantation is only advised when the risk of serious complications and death is high enough to justify a major operation such as liver transplantation. In most instances, a careful history, clinical examination and standard blood tests can help in estimating the severity of liver disease and the risk of complications. Symptoms of end-stage liver disease include:</p>
<ul className='common_list'>
    <li>Accumulation of fluid in the abdomen (Ascites). Infection of this abdominal fluid, called Spontaneous Bacterial Peritonitis, is even more ominous.</li>
    <li>Deteriorating kidney function along with liver function (Hepatorenal Syndrome)</li>
    <li>Vomiting of blood or passage of black stools is suggestive of bleeding from the stomach and intestine.</li>
    <li>Altered consciousness, confusion or slow mentation (<Link href="/department/institute-of-liver-disease-transplantation/hepatic-encephalopathy">Hepatic encephalopathy</Link>)</li>
</ul>
<p>Scoring system to assess the need for <b>Liver Transplantation</b>:</p>
<p>Child Pugh score (CPT) and the Model for End-Stage Liver Disease score (MELD score). As a general rule, patients with a MELD score greater than 15 have a survival benefit with transplantation. In addition, the presence of liver cancer on a background of cirrhosis is a strong indication for liver transplantation, provided the tumour stage fits into internationally recognised criteria.</p>

<h3>Causes</h3>
<p>Chronic liver disease is one of the important causes of morbidity and mortality around the world. Excess alcohol consumption, chronic viral infection and obesity are the <b>leading causes of chronic liver disease</b>. The liver is a unique organ that regenerates quickly; however, progressive long-term damage leads to scarring and eventually to cirrhosis. In patients with cirrhosis, the liver is stiff, shrunken and nodular. Cirrhosis leads to complications such as jaundice, bloody vomiting, poor nutrition, confusion, fluid accumulation and liver cancer. Once patients develop symptoms of severe cirrhosis, less than one-third of patients will survive for one year.</p>

<h3>Signs and Symptoms</h3>
<p>The liver is a fairly large organ with a versatile function. Therefore, the diseases affecting the liver may not cause any symptoms until late in the illness, when most of the cells are damaged. Some people may feel tired, but being a non-specific symptom, one may not think about liver disease.</p>

<h3>Symptoms of chronic liver disease</h3>
<ul className='common_list'>
    <li>Loss of appetite</li>
    <li>Fatigue &amp; weakness</li>
    <li>Jaundice</li>
    <li>Blackening of skin</li>
    <li>Leg swelling</li>
    <li>Abdominal distension</li>
    <li>Increased bleeding tendency</li>
    <li><Link href="/articles/hematemesis-vomiting-blood-causes-symptoms-and-treatment/">Blood vomit</Link></li>
    <li>Black stool</li>
    <li>Slow speech, Confusion episodes</li>
    <li>Abdominal pain, fever and vomiting due to infection</li>
</ul>

<h3>Signs of liver disease that you may see</h3>
<ul className='common_list'>
    <li>Muscle wasting</li>
    <li><Link href="/articles/jaundice-causes-types-treatment-prevention-tips/">Jaundice</Link></li>
    <li>Ascites</li>
    <li>Scratch marks</li>
    <li>Enlarged liver</li>
    <li>Enlarged spleen</li>
    <li>Leg oedema</li>
    <li>Prominent blood vessels on the skin</li>
    <li>Endoscopy to look for oesophageal varices</li>
    <li>Hyperpigmentation</li>
    <li>Low blood sugar</li>
</ul>

<h3>Stages</h3>
<p>Chronic liver disease typically progresses through four main stages:</p>

<h4>Stage 1: Hepatitis (Inflammation)</h4>
<ul className='common_list'>
    <li><b>What it is:</b> The liver&apos;s initial response to injury or toxicity, causing inflammation.</li>
    <li><b>How it progresses:</b> Chronic inflammation from various causes leads to hyperactive healing and eventual scarring.</li>
    <li><b>Symptoms:</b> May not be present in the early stages.</li>
</ul>

<h4>Stage 2: Fibrosis (Scarring)</h4>
<ul className='common_list'>
    <li><b>What it is:</b> Scar tissue, made of collagen, begins to build up, stiffening the liver and gradually replacing healthy tissue.</li>
    <li><b>How it progresses:</b> Reduced blood flow and oxygen to the liver begin to impair its function.</li>
    <li><b>Reversibility:</b> Some amount of fibrosis can be reversible if the underlying damage slows down, allowing the liver to regenerate.</li>
</ul>

<h4>Stage 3: Cirrhosis (Severe, Permanent Scarring)</h4>
<ul className='common_list'>
    <li><b>What it is:</b> The liver becomes severely and permanently scarred, with irreversible damage.</li>
    <li><b>How it progresses:</b> The liver lacks enough healthy cells to function properly or to regenerate effectively.</li>
    <li><b>Symptoms:</b> More noticeable symptoms appear, including jaundice, fatigue, weakness, appetite loss, weight loss, and abdominal bloating.</li>
</ul>

<h4>Stage 4: End-Stage Liver Disease (ESLD)</h4>
<ul className='common_list'>
    <li><b>What it is:</b> The liver&apos;s functions are severely disrupted, and it can no longer heal or function on its own.</li>
    <li><b>How it progresses:</b> Symptoms worsen, leading to physical and mental impairment.</li>
    <li><b>Treatment:</b> Often, a liver transplant is the only option.</li>
</ul>

<h3>Complications</h3>
<ul className='common_list'>
    <li><b>Hepatic Encephalopathy:</b> Brain dysfunction caused by toxin buildup, leading to confusion, coma, or rarely seizures. Often triggered by infection, constipation, or medications, hospitalisation is frequently required.</li>
    <li><b>Portal Hypertension:</b> High pressure in the portal vein may result in varices, abdominal fluid accumulation, and hepatic encephalopathy.</li>
    <li><b>Ascites:</b> Fluid accumulation in the abdomen, often with leg swelling and abdominal discomfort. Managed with salt restriction, diuretics, fluid drainage, or liver transplantation in advanced cases.</li>
    <li><b>Varices:</b> Veins in the esophagus or stomach that become enlarged from portal hypertension and may rupture, causing serious bleeding.</li>
    <li><b>Gastrointestinal Bleeding:</b> Usually from esophageal or gastric varices. Managed with endoscopic procedures (band ligation, cyanoacrylate injection), medications, and antibiotics. Nonselective beta blockers are used for prevention.</li>
    <li><b>Acute Kidney Injury (AKI):</b> Common in cirrhosis, worsens prognosis, and may lead to chronic kidney disease. Requires regular monitoring of kidney function.</li>
</ul>

<h3>Risk Factors</h3>

<h4>Lifestyle Factors:</h4>
<ul className='common_list'>
    <li><b>Alcohol:</b> Heavy drinking can cause fatty liver, hepatitis, and cirrhosis.</li>
    <li><b>Obesity &amp; Metabolic Syndrome:</b> Increases risk of NAFLD/NASH and liver damage.</li>
    <li><b>Diet:</b> Low fruits, vegetables, fibre; high sugar and processed meats raise risk.</li>
    <li><b>Tobacco Use:</b> Chewing tobacco contributes in some populations.</li>
</ul>

<h4>Viral Infections:</h4>
<ul className='common_list'>
    <li><b>Hepatitis B &amp; C:</b> Major causes of CLD and cirrhosis.</li>
    <li><b>Other Viruses:</b> Epstein-Barr, CMV, and herpes simplex may also harm the liver.</li>
</ul>

<h4>Medical Conditions:</h4>
<ul className='common_list'>
    <li><b><Link href="/articles/autoimmune-diseases-types-symptoms-diagnosis-and-treatment/">Autoimmune Diseases</Link>:</b> Autoimmune hepatitis, primary biliary cholangitis.</li>
    <li><b>Genetic Disorders:</b> Hemochromatosis, alpha-1 antitrypsin deficiency.</li>
    <li><b>Medications &amp; Toxins:</b> Certain drugs and environmental toxins.</li>
    <li><b>Pregnancy Complications:</b> Acute fatty liver, preeclampsia, HELLP syndrome.</li>
</ul>

<h4>Other Factors:</h4>
<ul className='common_list'>
    <li><b>Environmental Exposure:</b> Chemicals and toxins can contribute to liver damage.</li>
    <li><b>Age &amp; Family History:</b> Elderly and those with liver disease in the family are at higher risk.</li>
</ul>

<h3>Diagnosis and Tests</h3>
<p>Initially, doctors will do a physical examination, look at symptoms, diet, lifestyle, and health history. Finally, laboratory tests and imaging studies will be used to evaluate liver health. These may include:</p>
<ul className='common_list'>
    <li><b>Blood tests:</b> Liver function tests can indicate the presence of liver disease, its severity, and the risk of liver failure. These tests measure liver products like liver enzymes, proteins and bilirubin levels in your blood. Blood tests can also reveal inflammation, specific liver conditions, or complications such as impaired blood clotting.</li>
    <li><b>Imaging tests:</b> You might also be advised to undergo an abdominal ultrasound, CT scan, or MRI. These imaging tests help assess the liver&apos;s size, shape, and texture, and can detect inflammation, swelling, growths, or fibrosis.</li>
    <li><b>Elastography:</b> Elastography utilizes ultrasound or MRI to assess liver stiffness and detect the degree of fibrosis.</li>
    <li><b>Endoscopy:</b> Endoscopy involves passing a tiny camera (endoscope) through your upper GI tract to see inside your biliary tract.</li>
    <li><b>Nuclear medicine imaging:</b> This scan employs a gamma camera to track a safe radioactive tracer injected into your body, highlighting areas of the liver that are not functioning properly.</li>
    <li><b>Liver biopsy:</b> A liver biopsy involves taking a small sample of liver tissue so it can be analyzed in a lab. This is usually done through a hollow needle. The biopsy will check for cancer or confirm cirrhosis and help determine the cause.</li>
</ul>

<h3>Management and Treatment</h3>
<p>Certain types of liver diseases have specific medical treatments. For instance, viral hepatitis is treated with antivirals, and autoimmune diseases are treated with corticosteroids and immunosuppressants. It&apos;s important to recognize that lifestyle modifications are the main approach to treating liver disease. You must reduce the toxic load on your liver if you have any type of liver disease.</p>
<p>Early recognition can help to treat liver disease effectively before permanent damage is done. Unfortunately, liver disease is often detected late, when it is too late to reverse its course. If cirrhosis or liver failure is present, additional treatments may be required for complications such as portal hypertension or liver cancer. In severe cases, the liver may not recover, and a liver transplant could become necessary.</p>

<h3>Prevention</h3>
<p>You can help prevent liver disease by:</p>
<ul className='common_list'>
    <li><b>Getting vaccinated:</b> Vaccines can prevent viral hepatitis A and B.</li>
    <li><b>Practicing good hygiene:</b> Practicing good hygiene like washing hands after using the restroom, handling food safely, and using needles properly can help prevent the spread of infections.</li>
    <li><b>Limit alcohol intake</b> and take medications exactly as prescribed. If you have a substance use disorder (SUD), seek treatment to reduce the risk of toxic hepatitis.</li>
    <li>It&apos;s important to <b>manage metabolic factors</b> like blood sugar and cholesterol levels.</li>
</ul>

<h4>Living with Liver Disease</h4>
<p>If you&apos;re living with liver disease, you can protect your liver by:</p>
<ul className='common_list'>
    <li><b>Maintaining a healthy diet:</b> Eat more whole foods, with plenty of vegetables and lean protein.</li>
    <li><b>Maintaining a healthy BMI (body mass index):</b> Take advice from experts on how to achieve this.</li>
    <li><b>Avoiding alcohol, tobacco and nonprescription drug use:</b> Take help and look for resources to help you quit.</li>
    <li><b>Use medications exactly as prescribed</b> and consult your doctor before starting any new ones.</li>
    <li><b>Prevent infections</b> by maintaining good hygiene and practicing safe sex to reduce stress on your liver.</li>
    <li><b>Stay on top of your healthcare</b> by attending regular check-ups and screenings to detect complications early.</li>
</ul>
</div>

        </div>
    </section>
  )
}
