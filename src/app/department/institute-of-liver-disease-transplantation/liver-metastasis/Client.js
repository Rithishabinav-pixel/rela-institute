import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'liver-metastasis'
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
<h2 className={style.subHeading}>Liver Metastasis</h2>

{/* page contents here  */}
<p><b>Liver metastasis </b>is also known as <b>secondary liver cancer</b> or <b>stage IV cancer of the liver</b>. In this condition, the cancer spreads to the liver from another part of the body. Liver metastasis is the most common type of liver cancer. In metastatic liver, the tumor cells found are the cancer cells from the primary site of cancer.</p>
<p>Cancer cells, having the tendency to spread aggressively, travel through the bloodstream or lymphatic system and attack nearby tissues or other regions of the body. Because of the liver&rsquo;s rich blood supply and body fluids promoting cell growth, the liver provides a platform for metastatic spread.</p>

<h3>Causes</h3>
<p>Whether cancer spreads to the liver largely depends on the site of the original tumor. The cancers most likely to spread to the liver are those that begin in the;</p>
<ul className='common_list'>
    <li>breast</li>
    <li>colon</li>
    <li>rectum</li>
    <li>kidney</li>
    <li>oesophagus</li>
    <li>lung</li>
    <li>skin</li>
    <li>ovaries</li>
    <li>uterus</li>
    <li>pancreas</li>
    <li>stomach</li>
</ul>
<p>Liver metastasis may develop years after the primary cancer has been treated or removed.</p>

<h3>Types</h3>
<p><b>Metastasis of liver </b>can spread to any region of the liver. People can get any number of liver metastases in the lobes of the liver; sometimes, only one liver metastasis may be present. The most common types of cancer that cause liver metastasis are:</p>
<ul className='common_list'>
    <li>Colon Cancers</li>
    <li>Cancer of the Rectum</li>
    <li>Pancreatic Cancers</li>
    <li>Stomach Cancers</li>
    <li>Esophagus Cancers</li>
    <li>Breast Cancers</li>
    <li>Lung Cancers</li>
    <li>Melanoma</li>
    <li>Ovarian Cancers</li>
    <li>Neuroendocrine Cancers</li>
</ul>
<p>The risk of metastatic spread depends on the actual site of the cancer. Gastrointestinal cancers usually spread to the liver because the blood supply from the intestine directly drains through the liver.</p>

<h3>Process of Metastasis</h3>
<p>The metastasis is a six-step process, which includes:</p>
<ul className='common_list'>
    <li><b>Local invasion:</b> Cancer cells from the site of origin grow and attack nearby healthy tissues.</li>
    <li><b>Intravasation:</b> In this step, the cancer cells proceed through the walls of nearby lymph nodes and blood vessels.</li>
    <li><b>Circulation:</b> Cancer cells travel through the lymphatic system and the bloodstream to other regions of the body.</li>
    <li><b>Arrest and Extravasation:</b> At the distant location, the cancer cells stop moving and attack nearby tissues through small blood vessels.</li>
    <li><b>Proliferation:</b> The cancer cells create tumors, which are small in size, called micrometastasis.</li>
    <li><b>Angiogenesis:</b> The small tumor triggers the development of new blood vessels, supplying oxygen and nutrients for tumor growth.</li>
</ul>

<h3>Symptoms</h3>
<p><b>Liver metastasis</b> may not show any noticeable symptoms in the beginning, as the liver can function normally even if it contains cancer. Symptoms of metastasis spread differ depending on the location and number of <Link href="/department/institute-of-liver-disease-transplantation/liver-tumours"><b>tumors in the liver</b></Link>. When the tumor advances in the liver, there is inflammation of the liver causing obstruction to the blood and bile flow. At this stage, an individual may have symptoms such as:</p>
<ul className='common_list'>
    <li>Loss of appetite</li>
    <li>Nausea/Vomiting</li>
    <li>Fatigue</li>
    <li>Weight loss</li>
    <li>Fever</li>
    <li>Yellow skin and eyes</li>
    <li>Dark colored urine</li>
    <li>Itchy skin</li>
    <li>Pain in the abdomen</li>
    <li>Ascites</li>
    <li>Swelling of the ankles</li>
</ul>

<h3>Diagnosis</h3>
<p>In order to diagnose secondary liver cancer and understand how far the cancer has spread, the doctor may recommend one or more of the following tests:</p>
<ul className='common_list'>
    <li>Blood tests</li>
    <li>Imaging tests</li>
    <li>Biopsy</li>
</ul>
<p>1. Blood tests may be done for tumor markers, which are substances that cancer cells produce. Liver enzyme levels will also be checked because abnormally high enzyme levels can indicate that there has been injury to cells in the liver.</p>
<p>2. Imaging tests help identify the precise location of the tumor and assess the health of the organ, nearby tissues, and blood vessels.</p>
<p>Imaging tests allow doctors to anticipate how a tumor may respond to various treatments and assist surgeons and interventional radiologists during procedures.</p>
<p>To diagnose liver metastases, doctors may use the following imaging tests alone or in combination:</p>
<ul className='common_list'>
    <li>MRI</li>
    <li>CT scan</li>
    <li>ultrasound test</li>
    <li>PET scan</li>
</ul>
<p>3. A biopsy is very important because it tells how extensive your tumor is and what types of cells it contains. In a biopsy, cells or tissues are taken out to be examined under a microscope. A core needle biopsy involves using a large, hollow needle to extract a cylindrical tissue sample from a tumor or abnormal growth. This is the most commonly used biopsy.</p>
<p>A laparoscopic biopsy may also be used.</p>

<h3>Treatment</h3>
<p>In liver metastasis, as the cancer spreads from another part of the body, a right approach may help reduce the symptoms and increase life expectancy. The treatment approach depends upon:</p>
<ul className='common_list'>
    <li>The Age</li>
    <li>The type of primary cancer</li>
    <li>The number and size of metastatic tumors in the liver</li>
    <li>The spread of cancer cells around the liver</li>
    <li>Overall health condition.</li>
</ul>
<h4>The treatment plan for liver metastasis includes:</h4>
<ul className='common_list'>
    <li><b>Chemotherapy </b>&ndash; It is used when the cancer has spread to the liver and other parts of the body. Chemotherapy helps reduce the growth of cancer cells or shrink the tumor before surgery, or kill the cancer cells to stop its spread to other parts of the body.</li>
    <li><b>Targeted Therapy</b> &ndash; This therapy uses drugs to stop or slow the growth and spread of cancer cells by blocking the growth substances.</li>
    <li><b>Ablation Therapy </b>&ndash; This therapy involves heat, chemicals, or electricity to remove or destroy cancer cells or tissues of liver metastasis</li>
    <li><b>Liver Resection</b> &ndash; In liver metastasis, this method of surgery is used to remove one or a few areas of the liver which is attacked by cancer cells.</li>
    <li><b>Radiation Therapy</b> &ndash; Radiation therapy targets liver tumors to lower the risk of liver damage.</li>
    <li><b>Hormonal Therapy</b> &ndash; This type of therapy acts on cancer cells that require hormones for growth</li>
    <li><Link href="/department/institute-of-liver-disease-transplantation/liver-cirrhosis"><b>Liver Transplantation</b></Link> &ndash; Transplant is a treatment option in conditions where the liver tumor is too big to be removed from the body, the liver tumor is hard to remove, or if many tumors have spread all over the liver.</li>
</ul>

<h3>Prevention</h3>
<p>It is not always possible to prevent liver metastasis. Liver metastasis happens when cancer from another part of the body spreads to the liver. It is possible that for some people, this happens even before there has been a primary cancer diagnosis.</p>
<p>In some instances, cancer may take months or even years to reach the liver.</p>
<p>If the primary cancer has been treated, it can help reduce the risk of the cancer spreading. However, liver metastases may still arise long after treatment, so there is no absolute guarantee.</p>
<p>Healthy living guidelines must be followed to help prevent cancer, which include avoiding drinking excess alcohol and smoking. People must maintain a moderate weight through diet and exercise.</p>
<p>An early detection of any cancer often gives the best chance of successful treatment. It&rsquo;s important to schedule routine medical checkups and inform your doctor about any abnormal symptoms.</p>

<h3>Life Expectancy</h3>
<p>People diagnosed with liver metastasis usually face a challenging prognosis and reduced life expectancy. This is because liver metastasis indicates an advanced-stage cancer. Survival rates are influenced by factors like:</p>
<p>The origin of the primary cancer</p>
<ul className='common_list'>
    <li>Whether the liver metastasis can be surgically removed</li>
    <li>The scope of the metastasis: is it limited to the liver or has it spread to other organs?</li>
    <li>Treatment options include surgery, chemotherapy, targeted therapy, or immunotherapy.</li>
</ul>
<p>Treatments can help shrink the tumor and improve life expectancy, and relieve symptoms. A doctor can estimate life expectancy only after evaluating a person&rsquo;s unique situation. It is possible that a person may live far longer or shorter than expected.</p>

<h3>WHY Rela Hospital?</h3>
<p><Link href="/"><b>Rela Hospital</b></Link>, established with the aim of providing exceptional patient care, provides advanced treatment options in the field of oncology. Rela Hospital has the world&rsquo;s largest liver ICU, a dedicated liver ambulance, a 24/7 liver helpline, and a highly experienced team, making it one of the <b>best liver cancer treatment hospitals in Chennai.</b></p>
<p>Patients at Rela Hospital are evaluated accurately and receive the most appropriate treatment by our doctors, who are the <Link href="/department/institute-of-liver-disease-transplantation/team/"><b>top liver cancer specialists</b></Link> in the region. With all three major departments of cancer care &ndash; medical oncology, surgical oncology, and radiation therapy under one roof, Rela Institute is the destination for patients with liver metastasis.</p>
<p>A wide range of treatment options is available to treat metastatic liver cancer; however, liver transplant is the most successful method used to save patients with advanced liver cancers. Under the visionary <Link href="/doctor/prof-dr-mohamed-rela/"><b>Dr. Mohamed Rela</b></Link>, Rela Hospital has the most competent liver transplantation surgeons in India.</p>
</div>

        </div>
    </section>
  )
}
