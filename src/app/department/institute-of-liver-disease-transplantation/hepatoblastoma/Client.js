import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import Accordion from '@/app/components/DepartmentComponents/Accordion/Accordion'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'hepatoblastoma'
const PAGE_NAME = 'Institute of Liver Disease & Transplantation'

const faqData = [
    {
        title: "What is the survival rate for hepatoblastoma, and what factors can affect it?",
        content: "The survival rate for hepatoblastoma is generally high, especially with early detection and treatment. Overall, the 5-year survival rate for hepatoblastoma is around 75-90%. However, survival rates can vary based on factors like tumour stage, whether it has spread (metastasis), and the child's age."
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
<h2 className={style.subHeading}>Hepatoblastoma</h2>

{/* page contents here  */}
<p><b>Hepatoblastoma</b> is a kind of liver cancer that usually shows up in babies and little children not older than three years. This is a very rare type of cancer that originates in the liver and doesn&apos;t spread to other body parts. It usually first shows up in the right ear lobe and, if it spreads, you can see it next in the lungs.</p>
<p>Usually, this genetic problem can be first seen in the child&apos;s first 18 months of life. It has been found that white children are affected by this problem more than black children. Also, normally, boys suffer from this more than girls up to the age of five years. Lastly, it is seen in prematurely born babies with low birth weights.</p>

<h3>Stages</h3>
<p>Hepatoblastoma staging helps determine how far the cancer has spread. The most common system classifies tumours based on their resectability (how much can be removed by surgery), with stages ranging from completely resectable tumours to those with distant metastases. The Children&apos;s Hepatic Tumours International Collaboration (CHIC) system also incorporates factors like AFP levels, patient age, and PRETEXT group to stratify patients into risk groups.</p>
<p>Here&apos;s a breakdown of the stages:</p>
<ul className='common_list'>
    <li><b>Stage I:</b> Tumour is completely resectable by surgery.</li>
    <li><b>Stage II:</b> Tumour is mostly resectable, but microscopic amounts of cancer may remain.</li>
    <li><b>Stage III:</b> Tumour is not completely resectable at diagnosis, and may involve lymph nodes.</li>
    <li><b>Stage IV:</b> Cancer has spread to other parts of the body (metastasis).</li>
</ul>
<p>Other staging systems and factors:</p>
<ul className='common_list'>
    <li><b>PRETEXT:</b> A system based on pretreatment imaging (CT scans, MRI) to assess tumour size, invasion of vessels, and distant spread.</li>
    <li><b>POSTTEXT:</b> A system that classifies tumours postoperatively based on their resectability and residual disease.</li>
    <li><b>CHIC:</b> A newer system that incorporates PRETEXT findings, metastases, AFP levels, age, and other factors to stratify patients into risk groups.</li>
    <li><b>Recurrent:</b> The disease has returned after treatment.</li>
</ul>

<h3>Causes</h3>
<p>A change in a gene causes this cancer, although not much is known about it, nor is the reason for it understood. Genetic health problems increase a young child&apos;s risk for hepatoblastoma. These are:</p>
<ul className='common_list'>
    <li><b>Aicardi Syndrome</b> – Partial or complete absence of the corpus callosum in the brain</li>
    <li><b>Beckwith-Wiedemann Syndrome</b> – Large birth weight or overgrowth of one side of the body</li>
    <li><b>Familial Adenomatous Polyposis</b> – These are non-cancerous polyps that families develop in the colon that later become cancerous</li>
    <li><b>Glycogen Storage Diseases</b> – Rare conditions that alter the way the body uses and stores glycogen</li>
    <li>Babies with low birth weight</li>
    <li><b>Hemihyperplasia</b> – A condition in which one side of the body or a part of one side is larger than the other.</li>
    <li><b>Simpson-Golabi-Behmel Syndrome</b> – A rare genetic disorder that causes overgrowth and various physical abnormalities.</li>
    <li>Certain genetic changes, such as trisomy 18, also known as Edwards syndrome, are a genetic disorder caused by the presence of a third copy of chromosome 18 in some or all of a person&apos;s cells.</li>
</ul>

<h3>Symptoms</h3>
<p>Symptoms include:</p>
<ul className='common_list'>
    <li><Link href="/articles/anemia-types-symptoms-causes-risks-and-how-it-affects-the-body/">Anemia</Link></li>
    <li>Jaundice</li>
    <li>Distended abdomen</li>
    <li>Stomachache</li>
    <li>Fever</li>
    <li>Loss of appetite</li>
    <li>Back pain</li>
    <li>Itchy skin</li>
    <li><Link href="/wellness-network/weight-loss-tip/"><b>Weight loss</b></Link></li>
    <li>Vomiting</li>
</ul>

<h3>Diagnosis</h3>
<p>When a child complains of a stomachache or a lump in the stomach, the doctor will examine him and treat him after doing the following tests:</p>
<ul className='common_list'>
    <li>Blood tests</li>
    <li>Ultrasound</li>
    <li>CT scan</li>
    <li>MRI</li>
    <li>Tumor biopsy</li>
    <li>Serum tumour marker test</li>
    <li>SMARCB1 gene testing</li>
    <li>Complete blood count (CBC)</li>
    <li>Liver function tests</li>
    <li>Chest x-ray</li>
    <li>Immunohistochemistry</li>
</ul>

<h3>Treatment</h3>
<p>Treating a child for hepatoblastoma is done at various levels. They are:</p>
<ul className='common_list'>
    <li><b>Surgery:</b> This helps remove the tumour. If the liver is affected entirely, a <b><Link href="/department/institute-of-liver-disease-transplantation/liver-transplantation">liver transplant</Link></b> may be needed.</li>
    <li><b><Link href="/articles/chemotherapy-purpose-procedure-and-side-effects/">Chemotherapy</Link>:</b> Here, chemo is injected into the child&apos;s bloodstream, and it travels all over the body. These powerful medicines kill all cancer cells. They can be given either before or after surgery, either intravenously or orally. They can be given straight into the liver too, using a catheter into the organ&apos;s artery.</li>
    <li><b>Radiation therapy:</b> These are best explained as very powerful X-rays that play a role in killing cancer cells or preventing them from developing further.</li>
    <li><b>Clinical trials:</b> Your child&apos;s healthcare provider should be able to tell you if there are certain treatments being tested that could suit your little one.</li>
    <li><b>Supportive care:</b> Whereas treatment can lead to side effects, medicines and other forms of treatment can give pain, infection, fever and nausea.</li>
</ul>

<h4>Who Treats Hepatoblastoma?</h4>
<p>Hepatoblastoma, a rare liver cancer primarily affecting children, is treated by a multidisciplinary team of specialists. This team typically includes paediatric oncologists, surgical oncologists, gastroenterologists, radiation oncologists, and supportive care staff, including nurses, nutritionists, and social workers. If a liver transplant is needed, transplant physicians and surgeons are also involved.</p>

<h3>Progressive and Recurrent Hepatoblastoma</h3>
<p>Hepatoblastoma may progress or become resistant to treatment. Progressive hepatoblastoma means that the cancer continues to grow, spread, or worsen. Refractory hepatoblastoma is a cancer that no longer responds to treatment.</p>
<p>Recurrent hepatoblastoma refers to cancer that returns after previous treatment. The cancer may come back in the liver or as metastatic tumours in other parts of the body. Tests can help identify the location of the recurring cancer, whether it has spread, and the extent of its progression. The treatment approach for your child&apos;s recurrent hepatoblastoma will depend on the extent of its spread.</p>

<h3>Complications</h3>
<p>Cancer treatments for hepatoblastoma may cause late effects. These health issues can surface months and years after diagnosis or treatment. Your child may need long-term follow-up and medical care to manage them.</p>
<p>A late effect can result in second cancers, which are new types of cancer. It appears months or years after your child completes hepatoblastoma treatment.</p>
<p>Late effects may make an impact on your child&apos;s:</p>
<ul className='common_list'>
    <li>Ability to think, learn and remember information</li>
    <li>Growth and development</li>
    <li>Moods, feelings, and mental health</li>
    <li>Organs and tissues</li>
</ul>

</div>

        </div>
    </section>

<Accordion AccordionData={faqData} title={"Frequently Asked Questions"} text="" bg={`gray_bg`} />

    </>
  )
}
