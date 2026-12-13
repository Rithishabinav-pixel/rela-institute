import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import Accordion from '@/app/components/DepartmentComponents/Accordion/Accordion'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'liver-cancer'
const PAGE_NAME = 'Institute of Liver Disease & Transplantation'

const faqData = [
    {
        title: "How long can you live with liver cancer?",
        content: "The prognosis for liver cancer depends on various factors, including the stage at diagnosis, treatment options, overall health, and individual response to treatment. Survival rates vary significantly, but early detection and treatment offer the best chance of a favourable outcome."
    },
    {
        title: "Is liver cancer curable?",
        content: "Liver cancer can be curable if detected early and appropriate treatment measures are taken, such as surgical resection or liver transplantation. However, advanced-stage liver cancer may be more challenging to cure, and treatment focuses on managing symptoms and improving quality of life."
    },
    {
        title: "What are the four symptoms of liver cancer?",
        content: "Four common symptoms of liver cancer include unexplained weight loss, loss of appetite, abdominal pain or swelling, and jaundice (yellowing of the skin and eyes). However, it's important to note that these symptoms can also be associated with other health conditions, so a proper medical evaluation is necessary for an accurate diagnosis."
    },
    {
        title: "How does liver cancer start?",
        content: "Liver cancer usually develops when liver cells undergo genetic mutations that lead to uncontrolled growth and division. These mutations can be caused by various factors, including chronic viral infections (hepatitis B or C), cirrhosis, exposure to toxins, and underlying genetic conditions. Over time, the abnormal cells form a tumor, which can spread to other parts of the liver or to other organs in the body."
    },
    {
        title: "Is Stage 4 liver cancer curable?",
        content: "Stage 4 liver cancer, also known as advanced or metastatic liver cancer, is generally not considered curable. The primary focus of treatment at this stage is to manage symptoms, slow down the disease progression, and improve quality of life. Treatment options may include chemotherapy, targeted therapy, immunotherapy, radiation therapy, and palliative care. While some patients may experience a partial response to treatment, complete eradication of the cancer cells is typically challenging. It is important to consult with doctors to discuss individual circumstances and available treatment options."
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
<h2 className={style.subHeading}>What is Liver Cancer?</h2>

{/* page contents here  */}
<p>Liver cancer, specifically <Link href="/department/institute-of-liver-disease-transplantation/primary-hcc-hepatocellular-carcinoma">hepatocellular carcinoma</Link>, is a type of cancer that originates in the liver cells. It typically develops in individuals with underlying liver disease, such as <b>cirrhosis</b> or <b>chronic hepatitis B or C infection</b>. Liver cancer can disrupt the liver&apos;s normal functioning and potentially spread to other body parts.</p>

<h3>Types</h3>
<p>The main types of liver cancer include:</p>
<ul className='common_list'>
    <li>Hepatocellular carcinoma (HCC) is the most common type, accounting for 75-85% of all liver cancer cases.</li>
    <li>Intrahepatic cholangiocarcinoma: This cancer originates in the bile ducts within the liver.</li>
    <li>Hepatoblastoma: This rare type of liver cancer typically affects children under the age of 3.</li>
</ul>

<h3>Symptoms</h3>
<p>The signs and symptoms of liver cancer may vary, but can include:</p>
<ul className='common_list'>
    <li>Unexplained weight loss</li>
    <li>Loss of appetite</li>
    <li>Fatigue and weakness</li>
    <li><Link href="/articles/abdominal-pain-causes-types-and-treatment/">Abdominal pain</Link> or swelling</li>
    <li>Jaundice (yellowing of the skin and eyes)</li>
    <li>Nausea and vomiting</li>
    <li>Easy bruising or bleeding</li>
    <li>Back pain</li>
</ul>

<h3>Causes and Risk Factors</h3>
<p>The primary causes and risk factors for liver cancer include:</p>
<ul className='common_list'>
    <li>Chronic infection with the hepatitis B or C virus</li>
    <li>Cirrhosis (scarring) of the liver due to chronic alcohol abuse, nonalcoholic fatty liver disease (NAFLD), or other causes</li>
    <li>Exposure to aflatoxins, which are toxins produced by a type of fungus found in certain food products</li>
    <li>Diabetes</li>
    <li>Obesity</li>
    <li>Family history of liver cancer</li>
    <li>Smoking</li>
    <li>Certain inherited liver diseases, such as hemochromatosis or Wilson&apos;s disease</li>
</ul>

<h3>Conditions Associated with Liver Cancer</h3>
<p>Liver cancer is commonly associated with underlying liver diseases and conditions, including:</p>
<ul className='common_list'>
    <li>Chronic hepatitis B or C infection</li>
    <li>Cirrhosis (resulting from alcohol abuse, hepatitis, or other causes)</li>
    <li><Link href="/department/institute-of-liver-disease-transplantation/non-alcoholic-fatty-liver-disease">Nonalcoholic fatty liver disease</Link> (NAFLD) or <Link href="/articles/nonalcoholic-steatohepatitis-nash-causes-symptoms-diagnosis-treatment/">nonalcoholic steatohepatitis</Link> (NASH)</li>
    <li>Hemochromatosis (excess iron accumulation in the liver)</li>
    <li>Wilson&apos;s disease (abnormal copper metabolism)</li>
    <li>Alpha-1 antitrypsin deficiency (a genetic disorder affecting liver function)</li>
</ul>

<h3>Diagnosis</h3>
<p>The diagnosis of liver cancer involves several diagnostic procedures, such as:</p>
<ul className='common_list'>
    <li><b>Imaging Tests:</b> Ultrasound, computed tomography (CT) scan, magnetic resonance imaging (MRI), and positron emission tomography (PET) scans help detect and visualize tumors in the liver.</li>
    <li><b>Blood Tests:</b> Liver function tests and specific tumor markers, such as alpha-fetoprotein (AFP), can provide valuable information about liver health and the presence of cancer.</li>
    <li><b><Link href="/articles/biopsy-test-types-purpose-process-and-precautions/">Biopsy</Link>:</b> A tissue sample is obtained through a needle or during surgery to confirm the presence of cancer cells and determine the cancer type and stage.</li>
</ul>

<h3>Treatment</h3>
<p>The treatment of liver cancer depends on several factors, including the cancer stage, overall health, and individual circumstances. Treatment options may include:</p>
<ul className='common_list'>
    <li><b>Surgery:</b> Surgical resection, liver transplant, or radiofrequency ablation (RFA) can be considered for early-stage liver cancer.</li>
    <li><b><Link href="/articles/radiation-therapy-types-procedure-benefits-and-side-effects/">Radiation Therapy</Link>:</b> High-energy radiation is used to target and destroy cancer cells.</li>
    <li><b><Link href="/articles/chemotherapy-purpose-procedure-and-side-effects/">Chemotherapy</Link>:</b> Drugs are administered to kill cancer cells or slow down their growth.</li>
    <li><b>Targeted Therapy:</b> Medications specifically designed to target and inhibit the growth of cancer cells.</li>
    <li><b>Immunotherapy:</b> It stimulates the body&apos;s immune system to recognize and attack cancer cells.</li>
    <li><b>Palliative Care:</b> Focuses on symptom management and improving the quality of life for patients with advanced or metastatic liver cancer.</li>
</ul>

<h3>Prevention</h3>
<p>Although it may not be possible to prevent liver cancer entirely, certain measures can help reduce the risk:</p>
<ul className='common_list'>
    <li><b>Vaccination:</b> Complete vaccination against the hepatitis B virus (HBV) can significantly lower the risk of liver cancer.</li>
    <li><b>Preventing Hepatitis C Infection:</b> Avoid sharing needles, practice safe sex, and take precautions to prevent exposure to infected blood.</li>
    <li><b>Moderating Alcohol Consumption:</b> Limit alcohol intake and avoid excessive or chronic alcohol abuse.</li>
    <li><b>Maintaining a Healthy Weight:</b> Follow a balanced diet, engage in regular physical activity, and manage conditions like diabetes or obesity.</li>
    <li><b>Avoiding Exposure to Toxins:</b> Take precautions to minimise exposure to aflatoxins, which are commonly found in mouldy nuts, grains, and certain food products.</li>
    <li>Follow <b>safety guidelines</b> and use protective equipment to minimise exposure to occupational hazards associated with liver cancer.</li>
</ul>

<h3>When and Whom to Consult?</h3>
<p>If you experience persistent symptoms like unexplained weight loss, abdominal pain, or jaundice, it is crucial to consult a healthcare professional promptly. Your primary care physician or a specialist, such as a <b>gastroenterologist or an oncologist</b>, can evaluate your symptoms, conduct appropriate tests, provide an accurate diagnosis, and guide you through the treatment process.</p>

</div>

        </div>
    </section>

<Accordion AccordionData={faqData} title={"Frequently Asked Questions"} text="" bg={`gray_bg`} />

    </>
  )
}
