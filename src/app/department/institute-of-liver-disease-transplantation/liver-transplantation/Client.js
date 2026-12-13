import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import Accordion from '@/app/components/DepartmentComponents/Accordion/Accordion'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'liver-transplantation';
const PAGE_NAME = 'Liver Transplantation'

const faqData = [
    {
        title: "Can a living person donate a liver?",
        content: "Yes, living individuals can donate a portion of their liver for transplantation. The liver has the remarkable ability to regenerate, allowing both the remaining liver in the donor and the transplanted liver in the recipient to grow and regain full function. Living donor liver transplantation offers an alternative to deceased donor transplantation and can significantly reduce waiting times."
    },
    {
        title: "How serious is a liver transplant?",
        content: "Liver transplant is a major surgical procedure that carries risks, like any other surgery. Potential complications include bleeding, infection, blood clots, organ rejection, and side effects from immunosuppressant medications. However, advancements in surgical techniques, perioperative care, and post-transplant management have significantly improved liver transplantation’s success rates and outcomes."
    },
    {
        title: "What is the expected life expectancy after a liver transplant?",
        content: "In our experience, liver transplantation offers excellent long-term outcomes. On average, about 78% of our patients live at least five years after their transplant, and close to 65% continue to do well beyond ten years. Many individuals go on to live decades with a healthy, functioning liver."
    },
    {
        title: "What determines how long a patient may live after a transplant?",
        content: "Life expectancy varies from person to person. Factors that influence long-term survival include:\nThe patient’s overall health and age at the time of surgery\nThe underlying condition that caused liver failure, and how consistently immunosuppressive medications are taken\nThe strength of the patient’s support system\nWhether any complications or recurrent liver disease develop\nOur team evaluates these elements closely to provide the most accurate guidance for every patient."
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
<h2 className={style.subHeading}>What is a Liver Transplant?</h2>

{/* page contents here  */}
<p>A liver transplant is a complex surgical procedure in which a diseased or malfunctioning liver is replaced with a healthy liver from a deceased or living donor. The liver is a vital organ responsible for various essential functions, including detoxification, metabolism of nutrients, production of bile, and synthesis of proteins. When the liver becomes severely damaged or fails to function properly, a liver transplant may be the only viable option to sustain life.</p>
<h3>Why Would Someone Need to Have a Liver Transplant?</h3>
<p>Liver transplant becomes necessary when an individual’s liver is unable to perform its functions adequately due to liver failure, which can occur in both acute and chronic forms.</p>
<ul className='common_list'>
    <li><b>Acute Liver Failure:</b> This occurs suddenly and is often caused by conditions such as drug overdose, viral hepatitis, autoimmune hepatitis, or acute fatty liver of pregnancy. Acute liver failure can rapidly lead to life-threatening complications and requires immediate medical intervention.</li>
    <li><b>Chronic Liver Failure:</b> This develops gradually over time and is commonly associated with chronic liver diseases like cirrhosis, hepatitis B or C infection, <Link href="/department/institute-of-liver-disease-transplantation/non-alcoholic-fatty-liver-disease">non-alcoholic fatty liver disease (NAFLD)</Link>, or alcoholic liver disease. In chronic liver failure, the liver progressively loses its ability to function properly, leading to complications that can be fatal if left untreated.</li>
</ul>
<p>Liver transplantation may also be performed for individuals with primary liver cancer, specifically hepatocellular carcinoma (HCC), which is the most common form of liver cancer.</p>
<h3>How Long Can You Live Without a Liver Transplant?</h3>
<p>The survival rate without a liver transplant depends on the severity of liver disease and the underlying cause. Acute liver failure is a medical emergency, and without a transplant or intervention, survival is usually measured in days to weeks. In cases of chronic liver failure, the prognosis is more variable. Some individuals may live for several years with medical management, while others may experience a rapid decline in health.</p>
<h3>How Common are Liver Transplants?</h3>
<p>Liver transplantation has become a well-established procedure worldwide. The number of liver transplants performed each year varies by country and region, but it is estimated that thousands of liver transplants are performed globally. The demand for liver transplants often exceeds the supply of donor organs, leading to waiting lists and the need for strict criteria for patient selection.</p>
<h3>Which Tests Are Required Before Getting a Liver Transplant?</h3>
<p>Before undergoing a liver transplant, a comprehensive evaluation is performed to assess the patient’s suitability for the procedure. This evaluation typically includes a thorough medical history, physical examination, and a series of tests, such as blood tests, imaging studies (such as CT scan or MRI), <Link href="/articles/liver-biopsy-techniques-benefits-and-recovery/">liver biopsy</Link>, and cardiac evaluation. These tests help determine the severity of liver disease, identify potential complications, and assess the patient’s overall health.</p>
<h3>How are Donor Livers Matched with Transplant Recipients?
</h3>
<p>The matching of donors’ livers with transplant recipients is a complex process that involves several factors. The primary considerations for matching include blood type compatibility, body size compatibility, and the severity of the recipient’s condition. The United Network for Organ Sharing (UNOS) and similar organisations in different countries maintain extensive waiting lists and allocate organs based on a scoring system that considers these factors.</p>
<h3>Where Does a Liver for a Transplant Come From?
</h3>
<p>Donor livers for transplantation come from two main sources: deceased donors and living donors.</p>
<ul className='common_list'>
    <li><b>Deceased Donors:</b> Deceased donor livers are obtained from individuals who have experienced brain death or cardiac death. These organs are carefully evaluated to ensure they are healthy and suitable for transplantation. Deceased donor livers are in limited supply, and the availability depends on the number of individuals who register as organ donors and the occurrence of suitable organ donations</li>
    <li><b>Living Donors:</b> In some cases, a living person can donate a portion of their liver for transplantation. The liver has a remarkable ability to regenerate, allowing the remaining liver in both the donor and the recipient to grow and regain full function. Living donor liver transplantation offers the advantage of avoiding the waiting list and can be scheduled at a convenient time for both the donor and recipient.</li>
</ul>
<h3>Liver Transplant Complications</h3>
<p>Liver transplant surgery involves several surgical risks, early post-operative issues, and long-term complications that every patient should understand before the procedure.</p>
<h4>a)Immediate / Surgical Risks</h4>
<ul className='common_list'>
  <li><b>Bleeding During Liver Transplant:</b> Significant bleeding can occur during or right after the operation, sometimes requiring blood transfusions.</li>
  <li><b>Bile Duct Complications:</b> Problems such as bile duct leaks or narrowing (strictures) can occur after surgery, affecting bile flow and overall liver function.</li>
  <li><b>Blood Clots After Transplant:</b> Clots may develop in the blood vessels connected to the transplanted liver. These can block or reduce blood flow and may lead to serious vascular issues like thrombosis or stenosis.</li>
  <li><b>Primary Graft Failure:</b> In rare cases, the new liver may not function properly from the start. This complication is life-threatening and may require another transplant.</li>
  <li><b>Post-Transplant Infections:</b> Patients are more prone to infections after surgery because of immunosuppressive medications that lower the body’s defences.</li>
  <li><b>Neurological Complications:</b> Some recipients may experience confusion, seizures, or other neurological symptoms shortly after the procedure.</li>
</ul>
<h4>b) Long-Term Liver Transplant Risks</h4>
<ul className='common_list'>
  <li><b>Acute and Chronic Rejection:</b> The immune system may attempt to attack the transplanted liver. This can happen early (acute rejection) or slowly over time (chronic rejection).</li>
  <li><b>Side Effects of Immunosuppressive Drugs:</b> These essential medications can lead to:
    <ul className='common_list'>
      <li>Osteoporosis</li>
      <li>High blood sugar or diabetes</li>
      <li>High blood pressure</li>
      <li>Elevated cholesterol</li>
      <li>Higher risk of infections</li>
    </ul>
  </li>
  <li><b>Kidney Problems:</b> Prolonged immunosuppressant use can damage the kidneys, leading to chronic kidney disease.</li>
  <li><b>Cancer Risk After Transplant:</b> A weakened immune system increases the likelihood of certain cancers, especially skin cancers and lymphomas.</li>
  <li><b>Recurrence of Liver Disease:</b> Conditions such as hepatitis, fatty liver disease, and cirrhosis may return in the transplanted liver.</li>
</ul>
<h3>Preparing for a Liver Transplant</h3>
<p>Proper preparation greatly improves both surgery outcomes and long-term recovery. This process includes choosing a transplant centre, completing evaluations, and maintaining good health while waiting.</p>
<h4>a) Choosing the Best Liver Transplant Center</h4>
<p>When exploring your options, consider:</p>
<ul>
  <li><b>The center’s transplant volume and success rates</b></li>
  <li><b>Availability of a dedicated transplant team</b></li>
  <li><b>Support services such as counseling, social care, and financial guidance</b></li>
  <li><b>Estimated costs including surgery, tests, medications, and hospital stays</b></li>
  <li><b>Registry data comparing outcomes across centers</b></li>
</ul>
<h4>b) Pre-Transplant Medical Evaluation</h4>
<p>A thorough evaluation is required before being approved for the transplant waiting list. This includes:</p>
<ul className="common_list">
  <li><b>Comprehensive physical exams and cancer screenings</b></li>
  <li><b>Nutritional assessments to optimise health before surgery</b></li>
  <li><b>Psychological evaluation to prepare for the emotional challenges</b></li>
  <li><b>Review of your support system for post-transplant care</b></li>
  <li><b>Addiction counselling when needed</b></li>
  <li><b>Financial planning for long-term immunosuppressive therapy</b></li>
</ul>
<h4>c) Getting Listed for Liver Transplant Surgery</h4>
<p>Once approved, patients are added to the liver transplant waiting list.</p>
<ul className="common_list">
  <li>Adults are prioritized using the MELD score, which reflects disease severity.</li>
  <li>Children are assessed using the PELD score.</li>
  <li>Your medical team will monitor and manage symptoms while you wait.</li>
</ul>

<h4>d) Staying Healthy While Awaiting Transplant</h4>
<p>To remain eligible and improve surgery outcomes:</p>
<ul className="common_list">
  <li>Take medications exactly as prescribed</li>
  <li>Maintain a healthy diet and gentle exercise routine</li>
  <li>Attend all follow-up appointments and lab tests</li>
</ul>

<h4>e) Preparing for Life After Surgery</h4>
<p>Long-term success requires:</p>
<ul className="common_list">
  <li>Understanding the recovery timeline and follow-up schedule</li>
  <li>Having support from family or caregivers</li>
  <li>Learning about immunosuppressive medications and their side effects</li>
  <li>Financial planning for lifelong medical care</li>
</ul>
<h3>Self-care After Liver Transplant</h3>
<ul className="common_list">
  <li><b>Attending Regular Follow-up Appointments:</b> Regular visits to the transplant center are essential to monitor the function of the new liver, assess medication levels, and address any concerns or complications that may arise.</li>
  <li><b>Maintaining a Healthy Lifestyle:</b> Adopting a healthy lifestyle is crucial for long-term health after a liver transplant. This includes:
    <ul>
      <li><b>Following a <Link href="/articles/importance-of-a-balanced-diet/">Balanced Diet</Link>:</b> A dietitian can provide personalized guidance on maintaining a nutritious diet that supports liver health and prevents weight gain or malnutrition. It is important to limit sodium intake, consume adequate protein, and avoid foods that may interact with immunosuppressant medications.</li>
      <li><b>Engaging in Regular Physical Activity:</b> Physical activity helps maintain overall health, cardiovascular fitness, and weight management. However, it is important to consult with the transplant team before starting any exercise regimen to ensure it is safe and appropriate for individual circumstances.</li>
      <li><b>Avoiding Alcohol and Certain Medications:</b> Alcohol can have detrimental effects on the liver, and it is crucial to abstain from alcohol completely after a liver transplant. Certain medications, including over-the-counter drugs, herbal supplements, and high-dose painkillers, can be harmful to the liver and should be avoided or used with caution. It is important to consult with the transplant team or pharmacist before taking any new medications.</li>
    </ul>
  </li>
  <li><b>Emotional Well-Being:</b> A liver transplant can be a life-changing experience, and it is important to prioritize emotional well-being. This may involve seeking support from mental health professionals, joining support groups, or engaging in activities that promote relaxation and stress management.</li>
  <li><b>Support from Healthcare Professionals and Loved Ones:</b> Building a strong support network is crucial during the recovery process. Regular communication and collaboration with the transplant team, including surgeons, nurses, dietitians, and pharmacists, can help address any concerns or questions that may arise. Family and friends can also provide emotional support and assistance with daily activities.</li>
</ul>
<h3>When and who to consult?</h3>
<ul className="common_list">
  <li>It is important to consult the <b>Liver Transplant Surgeon</b> if any new symptoms or complications arise, such as fever, pain, <Link href="/articles/jaundice-causes-types-treatment-prevention-tips/">jaundice</Link>, or changes in appetite or urine output.</li>
  <li>Regular follow-up appointments with the transplant team are necessary to monitor the function of the transplanted liver and adjust medications as needed. These appointments may include visits to transplant surgeons, <Link href="/department/hepatology-medical-gastroenterology/">hepatologists</Link>, and other specialists involved in post-transplant care.</li>
  <li>Consulting with a dietitian can provide personalised nutrition and dietary modification guidance to support liver health and overall well-being.</li>
  <li>Mental health professionals can offer support and guidance for emotional well-being before and after the transplant.</li>
  <li>Pharmacists can provide information on medication interactions and ensure that any new medications prescribed or over-the-counter drugs are safe for the transplanted liver.</li>
  <li>In case of an emergency, it is important to contact the transplant centre or the designated emergency contact provided by the transplant team.</li>
</ul>
<p>Remember, self-care after a liver transplant is essential for maintaining the health of the transplanted liver and overall well-being. Regular communication and collaboration with healthcare professionals and a supportive network of loved ones can contribute to a successful recovery and long-term success after the transplant.</p>
{/* <h3 className={style.lastHeading}>Frequently Asked Questions</h3> */}
{/* <Accordion AccordionData={faqData} cardBg="gray" padding={0} /> */}
</div>

        </div>
    </section>

<Accordion AccordionData={faqData} title={"Frequently Asked Questions"} bg={`gray_bg`} />

    </>
  )
}
