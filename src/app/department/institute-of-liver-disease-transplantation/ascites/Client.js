import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import Accordion from '@/app/components/DepartmentComponents/Accordion/Accordion'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'ascites'
const PAGE_NAME = 'Institute of Liver Disease & Transplantation'

const faqData = [
    {
        title: "Is ascites life-threatening?",
        content: "Yes, ascites can be life-threatening, especially if left untreated or if it progresses to severe stages. Ascites itself may not directly cause death, but it can be indicative of advanced liver disease or other serious underlying conditions. In addition, complications associated with ascites, such as spontaneous bacterial peritonitis (SBP), hepatorenal syndrome, and hepatic encephalopathy, can be life-threatening if not promptly addressed."
    },
    {
        title: "How common is ascites?",
        content: "Ascites is a relatively common complication of liver cirrhosis, affecting approximately 50% of patients with advanced liver disease. It can also occur due to other conditions mentioned earlier, but its prevalence varies depending on the underlying cause."
    },
    {
        title: "Can ascites be cured?",
        content: "The cure for ascites depends on successfully treating the underlying cause, such as liver cirrhosis or heart failure. If the underlying condition is manageable or reversible, the ascites may resolve. However, ascites may recur despite treatment in cases of advanced liver disease."
    },
    {
        title: "What stage of liver disease is ascites?",
        content: "Ascites occurs when excess fluid collects in the abdominal cavity, often as a result of advanced liver disease, particularly cirrhosis. It signifies a progression from compensated cirrhosis, where the liver still functions adequately despite damage, to a phase where the liver's ability to regulate fluid balance is significantly impaired."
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
<h2 className={style.subHeading}>What is Ascites?</h2>

{/* page contents here  */}
<p>Ascites refers to the <b>accumulation of fluid</b> within the peritoneal cavity, which is the space between the abdominal organs and the abdominal wall. The fluid buildup occurs as a result of underlying medical conditions and disrupts the normal functioning of the body.</p>
<h3>Risk Factors</h3>
<p>Several factors can increase the risk of developing ascites, including:</p>
<ul className='common_list'>
    <li><Link href="/department/institute-of-liver-disease-transplantation/liver-cirrhosis">Liver cirrhosis</Link> or liver disease</li>
    <li>Chronic hepatitis B or C infection</li>
    <li>Alcohol abuse</li>
    <li>Heart failure</li>
    <li>Kidney disease</li>
    <li>Certain types of cancer, such as ovarian, liver, or pancreatic cancer</li>
    <li>Malnutrition</li>
    <li>Blood clots in the veins of the liver</li>
    <li>Peritoneal tuberculosis</li>
</ul>
<h3>Causes</h3>
<p>The most common cause of ascites is liver cirrhosis, which results from chronic liver damage. Cirrhosis can be caused by excessive alcohol consumption, hepatitis infections, <Link href="/department/institute-of-liver-disease-transplantation/non-alcoholic-fatty-liver-disease">non-alcoholic fatty liver disease (NAFLD)</Link>, or autoimmune liver diseases. Other factors, such as heart failure, kidney disease, and certain cancers, can also cause ascites.</p>
<h3>Symptoms</h3>
<ul className='common_list'>
    <li>Abdominal bloating and distension</li>
    <li>Rapid weight gain</li>
    <li>Swelling in the legs and ankles</li>
    <li><Link href="/articles/dyspnea-shortness-of-breath-causes-symptoms-treatment/">Shortness of breath</Link></li>
    <li>Fatigue and weakness</li>
    <li>Nausea and reduced appetite</li>
    <li>Frequent urination</li>
    <li>Indigestion and discomfort</li>
</ul>
<h3>Diagnosis</h3>
<p>A healthcare professional will perform a physical examination to diagnose ascites, looking for signs of abdominal swelling and fluid retention. They may also conduct the following tests:</p>
<ul className='common_list'>
    <li>Ultrasound or CT scan to visualise the abdominal cavity and determine the amount of fluid present.</li>
    <li>Blood tests to assess liver and kidney function, as well as other potential underlying causes.</li>
    <li>Paracentesis is a procedure in which a fluid sample is removed from the abdomen using a needle for further analysis.</li>
</ul>
<h3>Treatment Options</h3>
<p>The primary goals of ascites treatment are to manage the underlying cause and alleviate symptoms. The treatment options include:</p>
<ul className='common_list'>
    <li><b>Dietary Changes:</b> Restricting salt intake can help reduce fluid retention.</li>
    <li><b>Paracentesis:</b> Draining large amounts of fluid from the abdomen can provide immediate relief.</li>
    <li><b>Transjugular Intrahepatic Portosystemic Shunt (TIPS):</b> In severe cases, a shunt can be placed to redirect blood flow and reduce pressure in the liver.</li>
    <li><b>Liver Transplantation</b> may be considered for individuals with end-stage liver disease.</li>
</ul>
<h3>Complications</h3>
<p>If left untreated, ascites can lead to complications such as:</p>
<ul className='common_list'>
    <li><b>Spontaneous Bacterial Peritonitis (SBP):</b> Bacterial infection in the ascitic fluid.</li>
    <li><b>Hepatorenal Syndrome:</b> Kidney failure due to severe liver disease.</li>
    <li><b>Umbilical or Inguinal Hernias:</b> Weakening of the abdominal wall leading to organ protrusion.</li>
    <li><b>Hepatic Encephalopathy:</b> Brain dysfunction resulting from liver failure.</li>
    <li><b>Malnutrition:</b> Ascites can disrupt nutrient absorption and lead to weight loss.</li>
</ul>
<h3>Who and When to Consult</h3>
<p>If you experience persistent abdominal swelling, weight gain, or any other ascites-related symptoms, it is essential to consult <b>a</b> <b><Link href="/department/hepatology-medical-gastroenterology/team/">gastroenterologist</Link></b>. promptly. Regular monitoring is crucial if you have a known underlying condition like liver disease or heart failure to detect ascites early and manage it effectively.</p>
<h3>How can I control Ascites?</h3>
<ul className='common_list'>
    <li><b>Monitor your weight:</b> Weigh yourself daily and contact your healthcare provider if you notice a sudden weight gain of more than 10 pounds or a consistent weight gain of more than two pounds per day for three consecutive days. Regular weight checks can help detect fluid retention early.</li>
    <li><b>Limit alcohol consumption:</b> It is advisable to avoid alcohol completely or limit its intake. Alcohol can worsen liver damage and contribute to fluid accumulation in the abdomen.</li>
    <li><b>Adopt a low-sodium diet:</b> Stick to a low-salt diet, typically restricted to 2,000 to 4,000 milligrams of sodium daily. Excess sodium can contribute to fluid retention, so limiting your intake of processed foods, canned goods, and high-sodium condiments is essential. Instead, opt for fresh fruits, vegetables, lean proteins, and foods with low sodium content.</li>
</ul>
<h3>Summary</h3>
<p>Ascites is a condition characterised by abnormal fluid accumulation in the abdominal cavity. It can occur due to various underlying causes, most commonly liver cirrhosis. Prompt diagnosis and treatment are essential to alleviate symptoms, manage the underlying condition, and prevent complications. If you suspect ascites or have any concerning symptoms, consult a healthcare professional for a comprehensive evaluation and appropriate management.</p>
</div>

        </div>
    </section>

<Accordion AccordionData={faqData} title={"Frequently Asked Questions"} text="" bg={`gray_bg`} />

    </>
  )
}
