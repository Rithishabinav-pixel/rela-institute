import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'management-of-chronic-liver-disease'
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
<h2 className={style.subHeading}>Management of Chronic Liver Disease</h2>

{/* page contents here  */}
<p><b>Chronic liver disease </b>is defined as when symptoms of liver disease, like <Link href="/articles/jaundice-causes-types-treatment-prevention-tips/">jaundice</Link>, tiredness, abdominal distention, leg swelling, vomiting blood or altered behaviour, are present for more than 6 months. Management of chronic liver diseases consists of identifying the possible cause of liver disease and stopping or treating it. At RILDT, we are adept at managing any kind of chronic liver disease. In order to manage any liver disease, we advise our patients to completely abstain from alcohol, and medical treatment of viral infections causing the liver disease is an example of a medically treatable cause of chronic liver disease. Patients with chronic liver disease can become seriously ill even with minor infections. Problems like infection of the fluid in the abdomen, bleeding from engorged veins in the food pipe can lead to serious problems like kidney failure, encephalopathy (altered sensorium) and shock. Identification of complications of chronic liver disease, like oesophagal varices (abnormal swelling of blood vessels in the food pipe), infection in abdominal fluid, kidney injury due to liver disease (hepatorenal syndrome) and liver tumours, is another major priority in managing these patients. In case of serious liver disease and transplantation, timely identification of severe complications of liver disease that need liver transplantation is also important, as transplantation in the right time is likely to give the best outcomes. These patients should be treated in an intensive care facility with specialists from hepatology, intensive care and nephrology for stabilisation of their condition and for recovery.</p>
<p>Chronic liver disease (CLD) describes long-term damage to the liver that, over time, can impair its ability to function. Managing CLD well involves early diagnosis, ongoing treatment, and careful monitoring. Below is a guide to what that looks like in practice and where the field may be headed.</p>

<h3>Diagnosis</h3>
<p>To manage CLD effectively, the first step is getting a clear diagnosis. Here&rsquo;s how doctors typically do it:</p>
<ul className='common_list'>
    <li><b>Medical history &amp; physical exam:</b> Your care team will ask about symptoms, any history of liver-related conditions, alcohol use, medications, and more.</li>
    <li><b>Blood tests:</b> Liver function tests are key. These include enzymes that show how well the liver is working, along with other markers like bilirubin and clotting function.</li>
    <li><b>Imaging:</b> Ultrasound, CT scans, or MRI can reveal liver size, texture, and signs of scarring or fat buildup.</li>
    <li><b>Elastography (FibroScan):</b> This non-invasive test measures liver stiffness, which helps assess how much scarring (fibrosis) has occurred.</li>
    <li><b>Biopsy:</b> In some cases, doctors may take a tiny tissue sample to precisely determine the extent of damage and figure out the underlying cause.</li>
</ul>
<p>With all this information, doctors can diagnose CLD, evaluate its stage, and plan the most effective treatment.</p>

<h3>Treatment Approaches</h3>
<p>Treatment depends heavily on what caused the liver damage and how advanced it is. The goals are to slow or halt further damage, treat symptoms, and prevent complications.</p>

<h4>Lifestyle Changes</h4>
<ul className='common_list'>
    <li><b>Avoiding toxins:</b> For many people, quitting alcohol is essential.</li>
    <li><b>Healthy diet:</b> A low-salt diet that includes plenty of vegetables, lean protein, and whole grains can help ease the load on your liver.</li>
    <li><b>Weight management:</b> Losing weight (if overweight) can significantly improve liver health, especially for fatty liver disease.</li>
    <li><b>Exercise:</b> Regular physical activity supports metabolic health and helps reduce fat buildup in the liver.</li>
</ul>

<h4>Medications</h4>
<p>Depending on the type of liver disease, doctors may prescribe:</p>
<ul className='common_list'>
    <li><b>Antivirals:</b> For viral causes like hepatitis B or C.</li>
    <li><b>Immunosuppressants:</b> If the liver disease is autoimmune in nature.</li>
    <li><b>Bile-flow medications:</b> Such as ursodiol, for diseases that block bile ducts.</li>
    <li><b>Symptom-relief drugs:</b> To manage itching, fatigue, or fluid buildup.</li>
    <li><b>Diuretics:</b> To help your body clear excess fluid, especially if there is swelling or ascites.</li>
    <li><b>Blood-pressure medicines:</b> To reduce pressure in the liver&rsquo;s blood vessels and prevent bleeding from enlarged veins (varices).</li>
</ul>

<h4>Managing Complications</h4>
<p>Long-term liver disease can lead to complications such as fluid accumulation, varices, infections, or even liver cancer. Managing these involves regular monitoring and targeted treatments:</p>
<ul className='common_list'>
    <li><b>Procedures:</b> To remove trapped fluid or reduce bleeding risk from varices.</li>
    <li><b>Vaccinations:</b> To help prevent infections that can be more dangerous when the liver is damaged.</li>
    <li><b>Frequent screening:</b> Blood tests and imaging to check for cancer or other serious changes.</li>
</ul>

<h4>Liver Transplant</h4>
<p>In advanced disease where the liver is failing, a liver transplant may become the only viable option. Transplant teams evaluate whether a patient is a candidate, and if so, begin work-up and listing for transplantation.</p>

<h3>Potential Future Treatments</h3>
<p>Research in liver disease is advancing fast, and there are promising developments on the horizon:</p>
<ul className='common_list'>
    <li><b>Antifibrotic therapies:</b> Scientists are working on drugs that specifically target liver scarring (fibrosis), aiming to halt or reverse this damage.</li>
    <li><b>Cell-based therapies:</b> New approaches could help regenerate liver tissue by stimulating liver cells to grow back healthy.</li>
    <li><b>Metabolic-targeted drugs:</b> For <Link href="/articles/fatty-liver-disease-causes-symptoms-and-treatment/">fatty liver disease</Link>, newer medications focus on improving metabolic health, reducing fat accumulation in the liver, and controlling inflammation.</li>
    <li><b>Gene-based treatments:</b> Inherited liver diseases may one day be treated with gene therapy, correcting the genetic defects that cause liver injury.</li>
</ul>
<p>While many of these are still under development, they bring hope for more effective and less invasive options in the future.</p>
</div>

        </div>
    </section>
  )
}
