import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'liver-adenoma'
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
<h2 className={style.subHeading}>Hepatocellular Adenoma (Hepatic Adenoma)</h2>

{/* page contents here  */}
<p>A rare and benign liver tumour, <b>Hepatocellular or Hepatic Adenoma</b>, is also called <b>Liver Adenoma</b> or <b>liver cell adenoma</b>. It usually affects women and is said to be caused by birth control pills.</p>

<h3>Types</h3>
<p>Hepatic adenomas are classified into four primary types. Although each has different features, they are treated the same way.</p>
<p><b>Inflammatory</b> – These are usually found in women and make up more than half of the cases.</p>
<p><b>HNF1A-mutated</b> – Mostly seen in women, HNF-1 inactivated adenomas usually don&apos;t have complications. Over 35%-40% of all hepatic adenomas have this.</p>
<p><b>Beta-catenin activated</b> – Usually, men get this kind of adenoma.</p>
<p><b>Unclassified</b> – These are 10% to 25% of hepatic adenomas.</p>

<h3>Causes</h3>
<p>The most common cause of Hepatocellular Adenoma is using oestrogen-based oral contraceptive pills. When this use is prolonged and is given with high doses of oestrogen, it can lead to Liver Adenoma.</p>
<p>Pregnancy can also cause this condition as it encourages the release of some hormones that could cause these tumours.</p>
<p>Lesser-known causes are:</p>
<ul className='common_list'>
    <li>Use of steroids and barbiturates</li>
    <li>Type 1 diabetes</li>
    <li>Excessive iron in the blood</li>
    <li>Type 1 Von Gierke disease (due to glycogen storage) and Type 3 Cori or Forbes disease</li>
    <li>Obesity</li>
    <li>Metabolic syndrome</li>
</ul>

<h3>Symptoms</h3>
<p>Not often does Hepatocellular Adenoma cause symptoms, but when it does, the symptoms are mild and include nausea, pain and a feeling of fullness. Typically, this happens when the tumour has grown so large that it puts pressure on the tissues and organs nearby.</p>
<p>One might not be aware of the liver adenoma till it ruptures. In this condition, the tumour is serious as it can lead to:</p>
<ul className='common_list'>
    <li>Sudden stomach ache</li>
    <li>Low blood pressure</li>
    <li>Internal bleeding</li>
    <li>At times, it could be life-threatening</li>
</ul>

<h3>Diagnosis</h3>
<p>If the doctor suspects a tumour, he will ask for tests to be done to identify the presence of a tumour and ascertain its cause. Other tests could include an ultrasound, CT scans, MRI and a liver biopsy.</p>

<h3>Treatment</h3>
<p>When a tumour is under two inches in length, it&apos;s hardly ever considered complicated. For a small tumour, the doctor could suggest observing it for some time before treatment can begin. The doctor could suggest that the patient stop taking birth control pills to retard the progress of the tumour.</p>
<p>When kept under observation, usually tumours disappear. Using an ultrasound to check the size of the tumour will help at this stage.</p>
<p>Large tumours are generally removed by liver resection surgery, as otherwise it could lead to complications like bleeding and sudden rupture.</p>
<p>When the Hepatocellular Adenoma is over two inches long, or when patients cannot stop taking birth control pills or when men are diagnosed with liver adenomas, surgery is the best solution.</p>
<p>If left untreated, Hepatocellular Adenoma can turn cancerous.</p>

<h3>Complications</h3>
<p>If untreated, hepatic adenomas can rupture, causing abdominal pain and internal bleeding. A ruptured hepatic adenoma requires immediate medical treatment.</p>
<p>In rare cases, untreated hepatic adenomas can become cancerous. This is more likely when the tumour is large. Hepatic adenomas develop into liver cancer in approximately 5% of cases. This happens more often in men, as well as those with larger or beta-catenin-activated tumours.</p>
</div>

        </div>
    </section>
  )
}
