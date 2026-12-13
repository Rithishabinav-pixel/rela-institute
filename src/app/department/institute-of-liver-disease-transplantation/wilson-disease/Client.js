import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import Accordion from '@/app/components/DepartmentComponents/Accordion/Accordion'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'wilson-disease'
const PAGE_NAME = 'Institute of Liver Disease & Transplantation'

const faqData = [
    {
        title: "Can Wilson’s disease be fatal?",
        content: "If left untreated, Wilson’s disease can lead to severe liver damage, neurological complications, and even death. Early diagnosis and appropriate treatment significantly improve long-term outcomes."
    },
    {
        title: "Can Wilson’s disease skip a generation?",
        content: "Wilson’s disease can appear to skip generations if individuals with a single copy of the mutated gene (carriers) do not show symptoms. However, carriers can pass on the disease to their children."
    },
    {
        title: "Can pregnancy worsen Wilson’s disease symptoms?",
        content: "Pregnancy can potentially worsen Wilson’s disease symptoms due to hormonal changes and increased copper demands. Close monitoring by healthcare professionals is essential during pregnancy."
    },
    {
        title: "Can I have a normal life with Wilson’s disease?",
        content: "With proper management, including medication, dietary adjustments, and regular medical follow-ups, individuals with Wilson’s disease can lead fulfilling lives and effectively control their symptoms. Conclusion: Wilson’s disease is a complex genetic disorder that requires lifelong management. Early diagnosis, proper treatment, adherence to dietary modifications, and regular medical follow-ups are essential for managing the symptoms, preventing complications, and maintaining a good quality of life. Consulting with healthcare professionals specialising in Wilson’s disease is crucial for accurate diagnosis, treatment, and ongoing care."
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
<h2 className={style.subHeading}>What is Wilson’s Disease?</h2>

{/* page contents here  */}
<p>Wilson’s disease, also known as <b>Hepatolenticular Degeneration Syndrome</b> or <b>Copper Storage Disease</b>, is a rare genetic disorder characterized by the accumulation of copper in various organs of the body, particularly the liver and brain. The liver normally releases excess copper into the bile, which is then eliminated through the digestive system. In individuals with Wilson’s disease, copper is not properly excreted, leading to its accumulation and subsequent damage to vital organs.</p>
<h3>Who does Wilson’s Disease Affect?</h3>
<p>Wilson’s disease can affect both males and females of all ethnic backgrounds. It usually manifests between the ages of 5 and 35, with the majority of cases diagnosed during adolescence or early adulthood. However, it can occur at any age, from infancy to late adulthood.</p>
<h3>How Does Wilson’s Disease Affect the Body?</h3>
<p>In Wilson’s disease, the liver’s ability to process and eliminate excess copper is impaired. The accumulated copper gradually builds up and gets released into the bloodstream, affecting various organs throughout the body, including the liver, brain, kidneys, and cornea. The excessive copper causes oxidative damage, leading to inflammation, scarring, and dysfunction of these organs.</p>
<h3>Symptoms</h3>
<p>The symptoms of Wilson’s disease can vary widely, and the severity of the disease can range from mild to life-threatening. The most common symptoms include:</p>
<h4>1. Hepatic Symptoms</h4>
<ul className='common_list'>
    <li>Fatigue and weakness</li>
    <li><Link href="/articles/abdominal-pain-causes-types-and-treatment/">Abdominal pain</Link> and swelling</li>
    <li><Link href="/articles/jaundice-causes-types-treatment-prevention-tips/">Jaundice</Link> (yellowing of the skin and eyes)</li>
    <li>Easy bruising and bleeding</li>
    <li>Fluid retention (edema)</li>
</ul>
<h4>2. Neurological Symptoms</h4>
<ul className='common_list'>
    <li>Tremors or involuntary movements</li>
    <li>Difficulty speaking or swallowing</li>
    <li>Personality changes or mood swings</li>
    <li>Anxiety, depression, or psychosis</li>
    <li>Difficulty with coordination and balance</li>
    <li>Slurred speech</li>
    <li>Rigidity or stiffness</li>
</ul>
<h4>3. Ocular Symptoms</h4>
<ul className='common_list'>
    <li><b>Kayser-Fleischer rings:</b> A brownish ring around the cornea caused by copper deposition.</li>
    <li><b>Eye abnormalities:</b> Eye movement abnormalities, decreased vision, or light sensitivity.</li>
</ul>
<h3>Causes</h3>
<p>Wilson’s disease is caused by mutations in the <b>ATP7B gene</b>, which is responsible for producing a protein that helps transport copper in the body. The defective ATP7B gene impairs the liver’s ability to release copper into the bile, resulting in its accumulation. Wilson’s disease is an autosomal recessive disorder, meaning an affected individual must inherit two copies of the mutated gene, one from each parent.</p>
<h3>Risk Factors</h3>
<p>If your parents or siblings have the condition, you are at a greater risk of having Wilson’s disease. Your doctor may have you do genetic testing to find out if you have Wilson’s disease. Diagnosing the condition as early as possible greatly increases the chances of successful treatment.</p>
<h3>Complications</h3>
<p>If Wilson’s disease is not treated, it can sometimes lead to death. Serious complications include:</p>
<ul className='common_list'>
    <li><b>Scarring of the liver, also known as cirrhosis</b> – When the liver cells try to repair damage due to high copper levels, scar tissue forms in the liver, which makes it harder for the liver to work.</li>
    <li><b>Liver failure</b> â This can occur suddenly, which is known as acute liver failure or decompensated Wilson’s disease. It can also come about slowly over the years. A liver transplant might be a treatment option.</li>
    <li><b>Lasting nervous system issues</b> – Symptoms such as tremors, involuntary muscle movements, clumsy walking, and having a hard time speaking usually improve with treatment. However, even with treatment, some people have lasting nervous system problems.</li>
    <li><b>Kidney problems</b> â Wilson’s disease can damage the kidneys. This can lead to issues such as kidney stones and an unusual number of amino acids removed in the urine.</li>
    <li><b>Mental health issues</b> – Patients may have personality changes, depression, irritability, bipolar disorder or psychosis.</li>
    <li><b>Blood problems</b> – These might include the destruction of red blood cells; known as <b>hemolysis</b>. This leads to anaemia and jaundice.</li>
</ul>
<h3>Inheritance of Wilson’s Disease</h3>
<p>Wilson’s disease is inherited in an <b>autosomal recessive manner</b>. This means that an individual must inherit two copies of the mutated ATP7B gene, one from each parent, to develop the disease. If both parents carry one copy of the mutated gene, each of their children will have a 25% chance of inheriting two copies and developing Wilson’s disease.</p>
<h3>Diagnosis</h3>
<p>Diagnosing Wilson’s disease requires a combination of clinical evaluation, medical history assessment, and specialized laboratory tests. The following tests are commonly used for diagnosis:</p>
<h4>1. Blood and Urine Tests</h4>
<ul className='common_list'>
    <li>Copper and ceruloplasmin levels: Elevated copper levels and decreased ceruloplasmin levels indicate Wilson’s disease.</li>
    <li>Liver function tests: Abnormal liver enzymes may be indicative of liver damage.</li>
</ul>
<h4>2. Genetic Testing</h4>
<ul className='common_list'>
    <li>DNA analysis to identify mutations in the ATP7B gene.</li>
</ul>
<h4>3. Imaging</h4>
<ul className='common_list'>
    <li>Abdominal ultrasound or MRI to assess liver and spleen abnormalities.</li>
</ul>
<h3>Treatment</h3>
<p>The treatment of Wilson’s disease aims to reduce copper levels in the body and prevent further copper accumulation. It typically involves two main approaches</p>
<h4>1. Dietary Modifications</h4>
<p>Your doctor might suggest that you take medicine to help keep your copper level under control. You will need to change your diet to help reduce your copper intake. </p>
<p>These dietary changes include:</p>
<ul className='common_list'>
    <li>Not eating shellfish and liver</li>
    <li>Limiting or avoiding mushrooms, nuts, dried fruits, chocolate, and multivitamins that have copper</li>
</ul>
<p>You must have regular follow-up visits and lab tests to make sure your copper levels are under control. You doctor may recommend getting vaccines for hepatitis A and B.</p>
<h4>2. Copper-Chelating Medications</h4>
<ul className='common_list'>
    <li>Medications that bind to copper and enhance its elimination from the body.</li>
    <li>Prescribed based on the individual’s symptoms, age, and overall health.</li>
</ul>
<h4>How soon after treatment will I feel better?</h4>
<p>It could take several months, roughly 6 to 18 months, after starting treatment for Wilson’s disease to see noticeable improvements in symptoms and feel better. This is because chelating agents (a common treatment,) take time to reduce copper levels to a safe threshold. Lifelong maintenance therapy is then needed to prevent reaccumulation.</p>
<h4>Side Effects or Complications that Arise from Wilson’s Disease Treatment</h4>
<p>Wilson’s disease treatment can lead to various side effects and complications, particularly with chelating agents like penicillamine and trientine, and zinc acetate. These can include bone marrow suppression, kidney problems, gastrointestinal issues, and worsening of neurological symptoms. Additionally, Wilson’s disease itself can cause complications like liver damage, cirrhosis, and neurological problems, even with treatment.</p>
<h3>Prevention</h3>
<p>There is no way to prevent Wilson disease. Genetic counselling may help you find out if your current or future children are at risk for the disorder. When someone has Wilson disease, their brothers or sisters should also be tested.</p>
<h3>Self-Care Practices</h3>
<p>Individuals with Wilson’s disease can take certain steps to manage their condition and promote overall well-being. These include:</p>
<ul className='common_list'>
    <li>Adhering to prescribed medications and dietary guidelines.</li>
    <li>Regularly monitoring copper levels and liver function.</li>
    <li>Engaging in regular physical activity, with the advice of healthcare professionals.</li>
    <li>Seeking support from support groups or counseling to cope with the emotional aspects of the disease.</li>
</ul>
<h3>When and Who to Consult?</h3>
<p>If you experience symptoms such as unexplained fatigue, jaundice, tremors, or changes in behavior, it is crucial to consult a healthcare professional. Medical experts specializing in hepatology or genetics can provide a proper diagnosis, treatment, and ongoing management of Wilson’s disease.</p>
<h4>What questions should I ask my doctor?</h4>
<ul className='common_list'>
    <li>Will I need a liver transplant?</li>
    <li>What are the side effects of the medicine you prescribed to treat Wilson’s disease?</li>
    <li>If I become pregnant, will my child have Wilson’s disease?</li>
    <li>Can I take my medicine if I get pregnant?</li>
    <li>How long should I take the medicine you prescribed?</li>
</ul>
</div>

        </div>
    </section>

<Accordion AccordionData={faqData} title={"Frequently Asked Questions"} text="" bg={`gray_bg`} />

    </>
  )
}
