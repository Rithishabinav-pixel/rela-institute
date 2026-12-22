import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import Accordion from '@/app/components/DepartmentComponents/Accordion/Accordion'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'
import Image from 'next/image'

const CURRENT_SLUG = 'bile-duct-tumors'
const PAGE_NAME = 'Institute of Liver Disease & Transplantation'

const faqData = [
    {
        title: "What is the survival rate for cholangiocarcinoma?",
        content: "The survival rate for cholangiocarcinoma (bile duct cancer) is generally poor, with a low five-year survival rate, especially when the cancer has spread. Most patients are diagnosed at a late stage, which contributes to the poor prognosis."
    },
    {
        title: "How to treat bile duct blockage?",
        content: "Bile duct blockage, also known as biliary obstruction, is usually treated by relieving the blockage and addressing the underlying cause. Treatment may involve endoscopic procedures, surgery, or a combination of both, and may include addressing infections or other complications."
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
<h2 className={style.subHeading}>Bile Duct Tumors</h2>

{/* page contents here  */}
<p>Cholangiocarcinoma refers to a tumor involving the <b>bile duct</b>. Patients with this disease present with <b>jaundice</b>, <b>itching</b>, and <b>pale coloured stools</b>. Early diagnosis of this tumor is the key to a good outcome, as complete surgical removal of this tumor gives the best long-term outcomes.</p>
<p>Until recently, most of these tumors were managed by <Link href="/articles/endoscopy-types-procedure-uses-risks/">endoscopy</Link> and stenting; liver surgery was considered too risky for these patients. However, there is strong evidence now that surgical removal of the tumor along with part of the liver is the <Link href="/department/institute-of-liver-disease-transplantation/treatments-and-procedures">best way of treating this disease</Link>. Early and aggressive treatment of these <b>tumors</b> provides good survival.</p>

<Image src="/assets/images/bile-duct-tumors/bile-duct-tumours.webp" width={600} height={499} alt=''/>

<h3>Symptoms</h3>
<p>Cholangiocarcinoma symptoms normally appear when the cancer advances and blocks a bile duct. Symptoms of bile duct cancer include:</p>
<ul className='common_list'>
    <li><Link href="/articles/abdominal-pain-causes-types-and-treatment/">Abdominal pain</Link></li>
    <li>Fever</li>
    <li>Fatigue</li>
    <li>Itchy skin</li>
    <li>Jaundice (skin and whites of eyes turn yellow)</li>
    <li>Dark urine</li>
    <li>Light-coloured or greasy stools</li>
    <li><Link href="/articles/nausea-causes-symptoms-treatment-prevention/">Nausea and vomiting</Link></li>
    <li>Unexplained weight loss</li>
</ul>
<p>Cholangiocarcinoma isn&apos;t painful in the early stages, but a large tumor can cause pain that may feel concentrated in the right side of your abdomen, underneath your ribs. In some cases, the pain may spread to other areas of the abdomen or back.</p>

<h3>Causes</h3>
<p>Cholangiocarcinoma develops when the cells in the bile ducts undergo changes in their DNA. DNA contains instructions that tell cells how to behave. Damaged DNA can cause problems with how cells grow and divide, creating tumors that damage tissue. The exact cause of the changes that result in cholangiocarcinoma is not known.</p>

<h3>Types</h3>
<p>There are two main categories of bile duct cancer:</p>
<p><b>Intrahepatic bile duct cancer</b>: This cancer starts in the bile ducts inside the liver. Intrahepatic bile duct cancers are rare and are known as intrahepatic cholangiocarcinomas.</p>
<p><b>Extrahepatic bile duct cancer</b>: This cancer develops in the bile ducts located outside the liver. Extrahepatic bile duct cancer is divided into two types:</p>
<ul className='common_list'>
    <li><b>Perihilar bile duct cancer</b>: This cancer occurs where the right and left bile ducts leave the liver and merge to form the common hepatic duct. It is known as <b>perihilar bile duct cancer</b>, <b>perihilar cholangiocarcinoma</b>, or <b>Klatskin tumor</b>.</li>
    <li><b>Distal bile duct cancer</b>: This cancer develops where the ducts from the liver and gallbladder unite to form the common bile duct. The common bile duct runs through the pancreas and opens into the small intestine. Distal bile duct cancer is also referred to as <b>extrahepatic cholangiocarcinoma</b>.</li>
</ul>

<h3>Risk Factors</h3>
<p>Several factors may contribute to a higher risk of cholangiocarcinoma, including:</p>
<ul className='common_list'>
    <li><b>Primary sclerosing cholangitis</b> - This disorder results in the bile ducts becoming stiff and scarred.</li>
    <li><b>Chronic liver disease</b> - Having a history of chronic liver disease can lead to liver scarring, which raises the risk of cholangiocarcinoma.</li>
    <li><b>Bile duct problems present at birth</b> - Individuals born with a choledochal cyst, which leads to enlarged and irregular bile ducts, have a higher risk of developing cholangiocarcinoma.</li>
    <li><b>A liver parasite</b> - In parts of Southeast Asia, cholangiocarcinoma is linked to liver fluke infections. This occurs from eating raw or undercooked fish.</li>
    <li><b>Older age</b> - Adults over age 50 often have cholangiocarcinoma.</li>
    <li><b>Smoking</b> - An increased risk of cholangiocarcinoma is caused by smoking.</li>
    <li><b>Diabetes</b> - Type 1 or 2 diabetes patients may have an increased risk of cholangiocarcinoma.</li>
    <li><b>Certain inherited conditions</b> - Certain DNA changes passed on from parents to children could cause conditions that increase the risk of cholangiocarcinoma. Some examples of these conditions are cystic fibrosis and Lynch syndrome.</li>
</ul>

<h3>Prevention</h3>
<p>While there is no way to prevent bile duct cancer, you can reduce your risk by protecting your liver (and bile ducts) from inflammation. To do this, you can:</p>
<ul className='common_list'>
    <li>Protecting yourself from viruses such as hepatitis B, hepatitis C and HIV.</li>
    <li>Reduce your alcohol consumption.</li>
    <li>Chronic liver disease raises the risk of cholangiocarcinoma. While some causes of liver disease are unavoidable, others can be prevented. Take steps to protect your liver whenever possible.</li>
    <li>Maintain a healthy body weight.</li>
    <li>Quit smoking.</li>
</ul>

<h3>Diagnosis</h3>
<p>For a diagnosis of bile duct cancer, your doctor may ask for:</p>
<ul className='common_list'>
    <li>Liver function tests</li>
    <li>Tumor marker tests</li>
    <li>Imaging scans/ tests</li>
    <li>Endoscopic Diagnosis</li>
    <li>Percutaneous Radiological Diagnosis: Percutaneous transhepatic cholangiography (PTC) is a procedure that can be used to view bile duct blockages related to cholangiocarcinoma and drain the blockage.</li>
</ul>
<p>If the tests point to cancer, your doctor will carry out a biopsy to verify the diagnosis. Bile duct cancer is frequently diagnosed at a late stage since many patients show no noticeable signs or symptoms. Imaging techniques like ultrasound, CT scans, or MRI can detect the tumor, pinpoint its location, and check whether it has spread to other organs.</p>

<h3>Treatment</h3>
<p>Cholangiocarcinoma treatment depends on where it&apos;s located and if it has spread. Bile duct cancers that haven&apos;t spread can be treated by surgery. But most bile duct cancers have spread by the time they are diagnosed. Cholangiocarcinoma treatment may include:</p>
<ul className='common_list'>
    <li><b>Surgery</b>: Removing all or part of your bile duct or affected organs.</li>
    <li><b>Liver transplant</b>: Replaces your liver with a donor liver.</li>
    <li><b><Link href="/articles/radiation-therapy-types-procedure-benefits-and-side-effects/">Radiation therapy</Link></b>: Radiation is used to kill cancer cells or shrink tumors.</li>
    <li><b>Chemotherapy (chemo)</b>: Drugs are used to kill cancer cells or shrink tumors.</li>
    <li><b>Targeted therapy</b>: Zeroes in on specific proteins on cancer cells. Targeted therapies block the abnormal proteins that fuel cancer growth.</li>
    <li><b>Immunotherapy</b>: Helps your body&apos;s immune system fight cancer.</li>
</ul>

</div>

        </div>
    </section>

<Accordion AccordionData={faqData} title={"Frequently Asked Questions"} text="" bg={`gray_bg`} />

    </>
  )
}
