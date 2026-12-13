import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import Accordion from '@/app/components/DepartmentComponents/Accordion/Accordion'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'primary-hcc-hepatocellular-carcinoma'
const PAGE_NAME = 'Institute of Liver Disease & Transplantation'

const faqData = [
    {
        title: "1. What is the survival rate of hepatocellular carcinoma?",
        content: "Survival rates over five years for hepatocellular carcinoma (HCC) differ greatly due to a range of influencing factors. Early-stage diagnosis is linked to survival rates over 70%, while advanced stages may have rates below 20%. Curative treatments like surgery or interventional radiology can lead to five- and eight-year survival rates above 50% and 40%, respectively. Liver transplantation offers the highest five-year survival rate, around 80%."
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


<h1 className={style.pageHeading}>Institute of Liver Disease Transplantation</h1>

<h2 className={style.subHeading}>Primary HCC - Hepatocellular Carcinoma</h2>

<p>Cancer that originates in the liver is called <b>Hepatocellular Carcinoma</b>. This makes it different from other secondary liver cancers that originate in other organs and then spread to the liver. If detected early, Hepatocellular Carcinoma can be cured either with a <Link href="/department/institute-of-liver-disease-transplantation/liver-transplantation">liver transplant</Link> or surgery.</p>
<p>However, if the cancer is in an advanced stage, it cannot be cured, but with treatment and support, you can live longer and lead a good quality of life.</p>

<h3>Causes</h3>
<p>Though doctors are yet unsure of the cause of Hepatocellular Carcinoma, they have identified certain things that could increase your risk of suffering from it. They are:</p>
<ul className='common_list'>
    <li><b>Hepatitis B or C:</b> This cancer can develop years after one has had either of these liver infections. These cancers are passed through the blood when users share needles.</li>
    <li><b>Cirrhosis:</b> When liver cells are affected and replaced with scar tissue, cirrhosis sets in. Cirrhosis could be caused by hepatitis B or C infection, drug abuse, alcohol drinking, or excess iron in the liver.</li>
    <li><b>Excessive alcohol habit:</b> Having two shots of alcohol per day over many years can increase one&rsquo;s risk for hepatocellular cancer. If the number of daily drinks increases, one&rsquo;s risk for this cancer also increases.</li>
    <li><b>Obesity and diabetes:</b> Both these conditions can raise your risk for <Link href="/department/institute-of-liver-disease-transplantation/liver-cancer">liver cancer</Link>. Obesity leads to <b><Link href="/department/institute-of-liver-disease-transplantation/non-alcoholic-fatty-liver-disease">nonalcoholic fatty liver disease</Link></b>, which can lead to hepatocellular carcinoma.</li>
    <li><b>Iron storage disease:</b> When there are excessive amounts of iron stored in the liver, it leads to hepatocellular carcinoma.</li>
    <li><b>Aflatoxin:</b> This toxin is made from some varieties of mold on corn, nuts, and grains, leading to the development of hepatocellular carcinoma.</li>
</ul>

<h3>Symptoms</h3>
<p>In the early stages of this cancer, you might not display any symptoms, but as it grows, you could experience some or all of these:</p>
<ul className='common_list'>
    <li>Jaundice</li>
    <li>Bloating</li>
    <li>Stomach ache</li>
    <li>Fever</li>
    <li>Loss of appetite</li>
    <li>Heavy feeling in the upper part of the stomach</li>
    <li>Nausea and vomiting</li>
    <li>Weakness</li>
    <li>Weight loss</li>
    <li>Pale, chalky bowels and dark urine</li>
</ul>

<h3>Staging of Hepatocellular Carcinoma</h3>
<p>To determine the extent of liver cancer&rsquo;s progression, doctors employ staging. Most doctors rely on three primary elements, while there are a few other systems in use, and not all of them follow them exactly:</p>
<p><b>Tumor:</b></p>
<ul className='common_list'>
    <li>What is the primary tumor&rsquo;s size?</li>
    <li>Does the liver have several tumors?</li>
    <li>Have adjacent structures, such as hepatic veins, been affected by the cancer?</li>
</ul>
<p><b>Nodes:</b></p>
<ul className='common_list'>
    <li>Has the malignancy spread to any neighboring lymph nodes?</li>
    <li>Have distant organs such as the lungs or bones been affected by the cancer&rsquo;s metastasis?</li>
</ul>
<p>This helps doctors in assigning the cancer a general stage, which directs the development of a treatment plan.</p>

<h3>Risk Factors</h3>
<h4>Could You Be at Risk for Liver Cancer (HCC)?</h4>
<p>Most people don&rsquo;t think much about liver cancer until it becomes personal. But there are a few health conditions that can quietly raise your chances of developing it.</p>
<p>Hepatitis B is a contagious virus passed on through the exchange of blood or bodily fluids from an infected individual. What&rsquo;s tricky is that it can lead to liver cancer even before serious liver damage (like cirrhosis) shows up.</p>
<p>Hepatitis C also targets the liver, though it&rsquo;s passed on mainly through blood. Over time, it wears down the liver, making cancer more likely.</p>
<p>MASLD, that&rsquo;s short for metabolic dysfunction-associated steatotic liver disease, is basically when fat builds up in your liver. It&rsquo;s more common in people living with obesity, diabetes, or inherited metabolic disorders.</p>
<p>Alcohol might be legal, but that doesn&rsquo;t make it harmless. Over time, drinking heavily can leave lasting scars on the liver, and those scars can turn dangerous.</p>
<h4>So What Can You Do?</h4>
<p>If any of these sound familiar, your doctor might recommend liver screening from time to time. It&rsquo;s not just about catching something early; it&rsquo;s about staying a step ahead. And if you&rsquo;re looking to cut down risks, start with the basics: stay on top of your health, manage long-term conditions, and don&rsquo;t be afraid to ask your doctor what more you can do.</p>

<h3>Diagnosis</h3>
<p>The doctor will begin with a physical examination and ask about your symptoms, medical history, and lifestyle choices that might influence your liver&rsquo;s health.</p>
<p>Common tests used to confirm a diagnosis include:</p>
<p><b>Blood Tests:</b> Alpha-fetoprotein (AFP) is a crucial marker that is frequently evaluated. Elevated AFP levels may point to HCC or underlying liver conditions like hepatitis or cirrhosis.</p>
<p><b>Imaging Studies:</b> Instruments such as MRIs, CT scans, ultrasounds, and angiography are used to image the liver and find any anomalous growths or tumorous signals.</p>
<p><b>Liver Biopsy:</b> If the blood tests and scans are inconclusive, a sample of liver tissue may be taken for closer examination under a microscope to confirm the presence of cancer cells. In individuals with cirrhosis, certain features seen on imaging scans may be enough to make a confident diagnosis without the need for a biopsy, a unique aspect of HCC diagnosis.</p>

<h3>Treatment</h3>
<p>The tumor&rsquo;s size, location, liver function, and whether the malignancy has spread all affect how HCC is treated. The objective is to manage the illness, enhance life quality, and in certain situations, provide a cure.</p>
<h4>Surgery</h4>
<p>The afflicted section of the liver may be surgically removed in a hepatectomy if the tumor is limited to that area and liver function is robust. With the opportunity to treat both the cancer and the underlying liver illness, a liver transplant may be a superior alternative in situations when the liver has sustained considerable damage.</p>
<h4>Ablation Treatment</h4>
<p>With this method, cancer cells are destroyed by applying heat or cold. Energy (such as microwave or radiofrequency) is given to the tumor using a thin needle, burning or, in certain situations, freezing the tissue.</p>
<h4>Symbolization</h4>
<p>If surgery is not an option, the tumor&rsquo;s growth can be slowed or even eliminated by cutting off its blood supply.</p>
<p>Chemotherapy is delivered to the tumor directly using chemoembolization.</p>
<p>Targeting cancer cells with small radioactive beads is known as radioembolization.</p>
<h4>Therapy with Radiation</h4>
<p>For malignancies that are not amenable to ablation or surgical excision, targeted radiation therapy may be beneficial. High doses are delivered to the tumor while preserving healthy liver tissue using a precision technique called stereotactic body radiation therapy (SBRT).</p>

<h3>Prevention</h3>
<p><b>Simple Steps That Can Help Lower Your Liver Cancer Risk</b></p>
<p>Wondering if there&rsquo;s anything you can do to reduce your chances of developing liver cancer (specifically hepatocellular carcinoma)? The answer is yes, and it starts with being proactive about your health.</p>
<ul className='common_list'>
    <li><b>Get vaccinated against hepatitis B.</b> It&rsquo;s a simple shot that can go a long way in protecting your liver.</li>
    <li><b>If you&rsquo;ve ever been at risk of exposure to hepatitis C,</b> don&rsquo;t wait. Talk to your doctor. There are treatments available now that can actually cure it.</li>
    <li><b>Keep an eye on your liver health, especially if you have conditions like obesity, diabetes, or high cholesterol.</b> These are often linked to a fatty liver, which can lead to complications down the road. Making mindful food choices and maintaining a weight that works for your body really helps.</li>
    <li><b>Think about your alcohol intake.</b> If it&rsquo;s on the higher side, cutting back can do your liver a big favor.</li>
    <li>And if you smoke, quitting is one of the best things you can do, not just for your lungs, but your liver too.</li>
</ul>
<h4>One Small Step Today, Big Protection Tomorrow</h4>
<p>Staying informed, checking in regularly with your healthcare provider, and making small, consistent changes can add up to long-term protection. Your liver works hard for you &mdash; show it some love back.</p>

<h3>WHY Rela Hospital</h3>
<h4>Advantages/Expertise</h4>
<p>When the doctor informs you that you&rsquo;ve got cancer, it&rsquo;s a life-changing moment. Everything seems to stand still until you accept the reality that faces you. But don&rsquo;t worry, should this happen to you, you&rsquo;ll be in very good hands at the <Link href="/">Dr. Rela Hospital</Link>, Chennai, India, where a lot of care is taken of patients in such sensitive moments.</p>
<p>And once the treatment begins, again you will see the swift and expert minds and hands at work, each time doing things differently and well with your interests at heart. No wonder, the Dr. Rela Hospital is regarded as the <b>Hepatocellular Carcinoma treatment hospital in Chennai</b>.</p>
<p>It is home to the finest cancer specialists in the world who have trained under world-renowned cancer gurus. In fact, the founder of this hospital is also an internationally-renowned liver specialist who comes to you with his own impressive record of liver treatment. Apart from him, you can also approach any of our long list of <Link href="/department/institute-of-liver-disease-transplantation/team/">Hepatocellular Carcinoma Treatment Specialists</Link> in Chennai, India, under our roof.</p>
<p>Our success in liver diseases and Hepatocellular Carcinoma is so well-known that after being committed to treating this disease for about two decades or more, we are better known as the <b>Best Hepatocellular Carcinoma Hospital in India</b>.</p>
<p>We welcome you to our hospital, should you ever need guidance or treatment.</p>

</div>

        </div>
    </section>

<Accordion AccordionData={faqData} title={"Frequently Asked Questions"} text="" bg={`gray_bg`} />

    </>
  )
}
