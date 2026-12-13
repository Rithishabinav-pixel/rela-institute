import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'liver-cirrhosis'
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

<h2 className={style.subHeading}>Liver Cirrhosis</h2>

<p>Cirrhosis is a chronic condition of scarring of the liver tissues that impairs blood supply to the liver and hampers vital liver functions. Liver cirrhosis is primarily caused by infections, hepatitis, and alcohol abuse.</p>
<p>In cirrhosis, the scar tissues stop blood flow in the liver and makes it incapable of processing natural fluids and nutrients, hampering the body&rsquo;s overall detox mechanism. It slowly stops liver protein, hormone, and other vital nutrient production as well.</p>

<h3>Signs and Symptoms</h3>
<p>Liver cirrhosis initially may not have any visible symptoms. However, with liver dysfunction advancement, the signs and symptoms that may be seen include:</p>
<ul className='common_list'>
    <li>Weakness and excessive fatigue</li>
    <li>Loss of appetite and acute weight loss</li>
    <li>Yellow eyes and pale, dull body skin</li>
    <li>Bruises and skin rashes</li>
    <li>Dark colored urine</li>
    <li>White stools</li>
    <li>Upper abdominal pain</li>
    <li>Fever</li>
    <li>Vomiting and nausea</li>
</ul>

<h3>Symptoms of Advancing Cirrhosis</h3>
<p>It is common for cirrhosis to advance undetected until liver damage is severe. When they do show up, symptoms could include:</p>
<ul className='common_list'>
    <li>Loss of energy and persistent fatigue</li>
    <li>Poor appetite and unintended weight loss</li>
    <li>Nausea or discomfort in the upper abdomen</li>
    <li>Visible red, spider-like blood vessels on the skin</li>
    <li>Swelling in the legs (edema) or abdomen (ascites)</li>
    <li>Yellowing of the skin and eyes (jaundice)</li>
    <li>Redness on the palms of the hands</li>
    <li>Easy bruising and bleeding</li>
    <li>Mental confusion, forgetfulness, or difficulty concentrating (hepatic encephalopathy)</li>
    <li>Light-colored or pale stools</li>
    <li>Bleeding in the digestive tract</li>
    <li>Pale fingernails</li>
    <li>Clubbing of the fingers</li>
    <li>For women: missed or absent menstrual periods not related to menopause</li>
    <li>Slurred speech or drowsiness</li>
</ul>

<h3>Causes</h3>
<p>There can be multiple health issues that cause liver cirrhosis &ndash; liver infections, hepatitis, prolonged drug and alcohol abuse are some of the known reasons; other underlying causes may include:</p>
<ul className='common_list'>
    <li>Acute Alcoholism</li>
    <li>Cystic Fibrosis</li>
    <li>Sugar metabolism or Glycogen storage disorder</li>
    <li>Uncontrolled iron accumulation in the body</li>
    <li>Copper buildup in the body</li>
    <li>Bile duct dysfunction</li>
    <li>Fatty liver</li>
    <li>Dysfunctional immune system</li>
    <li>Drug and medical reactions</li>
</ul>

<h3>Risk Factors of Treatment</h3>
<p>Risks associated with the treatment of liver cirrhosis in India include:</p>
<ul className='common_list'>
    <li>Excessive alcohol consumption leads to rapid liver damage</li>
    <li>Excessive body fat and fatty liver, due to unhealthy food habits and lifestyle</li>
    <li>Improper treatment of jaundice and <Link href="/department/institute-of-liver-disease-transplantation/hepatits-b">Hepatitis B</Link> can lead to chronic liver infections.</li>
</ul>

<h3>Types</h3>
<ul className='common_list'>
    <li>Hepatitis C-infected liver cirrhosis</li>
    <li>Alcohol abuse-related liver cirrhosis</li>
    <li>Primary Sclerosing Cholangitis-related cirrhosis that blocks and damages the bile ducts</li>
</ul>

<h3>Complications</h3>
<p>Cirrhosis can result in a variety of major health consequences, including:</p>
<ul className='common_list'>
    <li>Varices form when elevated pressure in the portal vein forces blood to flow through smaller veins in the esophagus or stomach.</li>
    <li><b>Fluid Accumulation:</b> Increased pressure can cause fluid to build in the legs (edema) and abdomen (ascites). A shortage of proteins produced by the liver, such as albumin, can also contribute to edema.</li>
    <li><b>Splenomegaly:</b> When there is high pressure in the portal vein, the spleen retains more white blood cells and platelets, causing it to grow. A lower blood count of these cells may be an early indicator of cirrhosis.</li>
    <li><b>Varices:</b> Due to high pressure in the portal vein, blood is diverted into smaller veins in the esophagus or stomach, leading to the formation of varices. These delicate veins have the potential to burst under stress, which might result in a potentially fatal internal hemorrhage. If liver disease lowers the synthesis of clotting factors, the risk is increased.</li>
    <li><b>Infections:</b> Cirrhosis impairs the immune system, which makes it more difficult to fight infections.</li>
    <li><b>Malnutrition:</b> Malnutrition can cause weight loss and physical weakness because the weakened liver may find it difficult to process nutrients.</li>
    <li><b>Hepatic Encephalopathy:</b> When the liver can&rsquo;t effectively remove toxins, they may accumulate in the brain. If left untreated, this might progress to confusion, memory problems, and finally coma.</li>
    <li><b>Jaundice:</b> Dark urine and yellowing of the skin and eyes are symptoms of poor liver function.</li>
    <li><b>Bone Weakening:</b> Cirrhosis increases the risk of fractures by decreasing bone density.</li>
    <li><b>Liver Cancer:</b> People with cirrhosis have a significantly increased risk of developing liver cancer.</li>
    <li><b>Acute-on-Chronic Liver Failure:</b> Cirrhosis can occasionally result in abrupt, serious organ failure. Although the precise reason is unknown, this complication has the potential to be fatal.</li>
</ul>

<h3>Prevention</h3>
<p>Prevent and reduce further deterioration of liver cirrhosis by following these methods:</p>
<ul className='common_list'>
    <li>Avoid alcohol completely; consumption of alcohol may further deteriorate the liver cells by scarring the liver tissues.</li>
    <li>Watch your weight and food intake, having a lot of natural and healthy diet helps fat reduction and controls cirrhosis effectively.</li>
    <li>Be careful with medication and drugs; consult your doctor before administering any new medicine.</li>
    <li>Get treatment from the best liver hospital in India for Hepatitis B and C. Take hepatitis vaccines to ensure maximum protection from liver infections.</li>
    <li>Do not share needles with others, and never have unprotected sex.</li>
    <li>Consult a medical expert for a liver cirrhosis screening test if you are diagnosed with hepatitis B and C infections</li>
</ul>

<h3>Diagnosis</h3>
<p>Infections of the liver, tumors, and hepatitis often exhibit nonspecific symptoms; they are diagnosed only after liver screening tests.</p>
<ul className='common_list'>
    <li><b>Blood tests:</b> These tests are primary to detect liver functions, and levels of blood components known to be tumor markers.
        <ul className='common_list'>
            <li>Increased liver enzymes</li>
            <li>Increased bilirubin</li>
            <li>Decrease in blood protein</li>
            <li>Acute imbalance in blood count</li>
            <li>Viral infections</li>
            <li>Abnormal Antibody Detection</li>
        </ul>
    </li>
    <li><b>CT Scanning and Ultrasound tests:</b> Doctors advise abdominal imaging tests to understand the causes, stage, and type of liver cirrhosis.
        <ul className='common_list'>
            <li>CT scan accurately determines tumors.</li>
            <li>MRI and ultrasound aid in determining damage and planning further treatment.</li>
        </ul>
    </li>
    <li><b>Biopsy tests:</b> A small sample of the liver tissue is taken and tested in the laboratory to decide the type of treatment to be administered to the patient.</li>
</ul>

<h3>Treatment</h3>
<p>Depending on the cause and type of liver cirrhosis, the treatment options include:</p>
<ul className='common_list'>
    <li><b>Treatment through Medication:</b> Certain drugs are administered to patients who do not respond well to non-invasive treatment methods.</li>
    <li><b>Treatment through Surgery:</b> The extent of damage caused by liver cirrhosis determines whether liver transplant surgery will cure the patient. Cirrhotic tumors in early stages are best eradicated through surgical methods and liver transplant.</li>
    <li><b>Treatment through non-surgical methods:</b> In advanced stages of liver;
        <ul className='common_list'>
            <li><b>Endoscopy</b> is administered to stop internal bleeding and blood in the stools.</li>
            <li><b>Treatment through Banding:</b> To stop the bleeding, a rubber band is tightly placed around the base of the varices.</li>
            <li><b>Injection Sclerotherapy:</b> A fluid component is injected into varices to form scar tissue and induce blood clotting, which stops the bleeding by a stemming method.</li>
            <li><b>Antibiotic Therapy:</b> In case infection levels are high, antibiotic therapy is introduced during non-surgical treatment methods.</li>
        </ul>
    </li>
</ul>
<h4>Management</h4>
<p>If you are referred to a cirrhosis specialist in Rela Hospital, Chennai, you will get the best customized treatment to fully manage your health condition.</p>
<h4>Medical management</h4>
<p>Timely check-ups and medical help will ensure your optimum health. Our experts are updated with new medical advancements in medicine and provide the latest international drug therapy for patients with liver cirrhosis.</p>
<h4>Lifestyle and others</h4>
<ul className='common_list'>
    <li>Have a low-sodium diet.</li>
    <li>Avoid artificial food supplements.</li>
    <li>Do not consume alcohol.</li>
    <li>Keep a balanced body weight.</li>
    <li>Have a healthy and low-fat diet.</li>
    <li>Avoid over-the-counter drugs.</li>
    <li>Get medical help for infections.</li>
</ul>
<h4>Preparing for your Appointment</h4>
<p>To get an appointment with an expert doctor in the best hospital for the treatment of liver cirrhosis in Chennai &ndash; Rela Hospital, fill the request form with patient details and contact information. All appointments are made through the Digital OP scheduling system, which ensures a call back from a patient associate within 48 hours of the enquiry.</p>
<p>Our Patient Associate will help you in case of any financial emergency. There are many health insurance companies available for deserving patients in the hospital.</p>

<h3>WHY Rela Hospital</h3>
<h4>The Rela Hospital Advantage</h4>
<p><b>Expert Doctors:</b><br />Rela Hospital&rsquo;s expert medical panel consists of the <Link href="/hospitals-chennai/institute-liver-diseases-and-transplantation/team">top liver cirrhosis doctor in India</Link> and is undoubtedly the best hospital for the treatment of liver cirrhosis in Chennai. In case of any complication in liver cirrhosis, you can trust Rela Hospital for timely guidance and treatment.</p>
<p>The state-of-the-art building is well equipped with all modern medical amenities and infrastructure according to the World Medical Council standards.</p>
<p><b>Patient Testimonials:</b><br />As Rela Hospital believes in the privacy of its esteemed patients&rsquo; health issues, you may request a patient referral or feedback. Rela Hospital has treated international patients too, at par with world standards, and has a huge satisfied and happy patient community.</p>
<p>Best Liver Cirrhosis Specialists in Chennai are eager to help and treat you!</p>
</div>

        </div>
    </section>
  )
}
