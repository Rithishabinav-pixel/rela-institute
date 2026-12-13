import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import Accordion from '@/app/components/DepartmentComponents/Accordion/Accordion'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'non-alcoholic-fatty-liver-disease'
const PAGE_NAME = 'Institute of Liver Disease & Transplantation'

const faqData = [
    {
        title: "1. Can you die from fatty liver disease?",
        content: "In most cases, steatotic (fatty) liver disease (SLD) doesn’t lead to serious complications, and many people go on to live a normal life span, especially when the condition is detected early and managed well.\nIf SLD advances to cirrhosis and goes untreated, it may result in liver failure or liver cancer, both potentially fatal conditions. Your liver is a vital organ; you can’t live without it. That’s why it’s essential to take action early, follow medical advice, and protect your liver health if you’re diagnosed with SLD.\nTimely care saves lives. Managing SLD early can prevent serious outcomes."
    },
    {
        title: "2. What is the life expectancy with fatty liver disease?",
        content: "Life expectancy with fatty liver disease varies based on its stage. With mild to moderate fibrosis, proper care can maintain a normal lifespan. If it progresses to cirrhosis, life expectancy may range from 10–15 years with treatment, but severe cases with complications may reduce it to 3–5 years without a liver transplant. Early diagnosis and regular monitoring are key."
    },
    {
        title: "3. How common is non alcoholic fatty liver disease?",
        content: "Non-alcoholic fatty liver disease (NAFLD) is very common, affecting about 1 in 4 people globally. It’s especially prevalent in Western and Middle Eastern countries due to rising obesity and diabetes rates. NAFLD is projected to be the primary reason for liver transplants in the coming years."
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

<h2 className={style.subHeading}>Non-Alcoholic Fatty Liver Disease</h2>

<p><b>Non-alcoholic fatty liver disease (NAFLD)</b>, also known as <b>Metabolic Liver Disease</b>, is characterized by the accumulation of fat in the liver. It is also termed as <b>Metabolic Dysfunction-Associated Steatotic Liver Disease (MASLD)</b>. It is more common in patients with diabetes. Metabolic syndrome, which comprises central obesity, diabetes mellitus, hypertension, and hyperlipidemia, is closely associated with <b>fatty liver disease</b>.</p>

<h3>Signs & Symptoms</h3>
<p>Like most chronic liver conditions, patients with <b>Metabolic Liver Disease</b> are asymptomatic until late in their illness, even after progression to cirrhosis. Most patients are rather diagnosed incidentally. NAFLD&rsquo;s causes could include:</p>
<ul className='common_list'>
    <li>Enlarged liver</li>
    <li>Fatigue</li>
    <li>Pain in the upper right abdomen</li>
</ul>
<p>Some other symptoms include:</p>
<ul className='common_list'>
    <li>Jaundice</li>
    <li>Altered consciousness.</li>
    <li>Fluid accumulation in the abdomen (ascites) and legs</li>
</ul>
<p>In the case of end-stage patients, signs include:</p>
<ul className='common_list'>
    <li>Blood vomit and black stools</li>
    <li>Malnourishment and extreme weakness</li>
    <li>Presence of cirrhosis</li>
</ul>
<p>As with <b>non-alcoholic</b> steatohepatitis and <b>cirrhosis</b> (advanced scarring), possible signs and symptoms include:</p>
<ul className='common_list'>
    <li>Abdominal swelling (ascites)</li>
    <li>Enlarged blood vessels just beneath the skin&rsquo;s surface</li>
    <li>Enlarged breasts in men</li>
    <li>Enlarged spleen</li>
    <li>Red palms</li>
    <li>Yellowing of the skin and eyes (jaundice)</li>
</ul>

<h3>Causes</h3>
<p>Experts are unable to determine how some people end up accumulating fat droplets within the liver cells. In the same manner, there is very little understanding of how some fatty livers develop inflammation that progresses to cirrhosis. Nonalcoholic fatty liver disease and nonalcoholic steatohepatitis are commonly associated with:</p>
<ul className='common_list'>
    <li>Overweight or obesity</li>
    <li>Insulin resistance (which means cells don&rsquo;t take up sugar in response to the hormone insulin)</li>
    <li>High blood sugar</li>
    <li>High levels of fats, particularly triglycerides, in the blood</li>
</ul>
<p>In some people, the presence of excess fat acts as a toxin to liver cells, causing liver inflammation, which sets off a process leading to scarring and eventually cirrhosis.</p>
<p>Experts tend to believe that many cases of cirrhosis of unknown cause are probably due to NAFLD.</p>

<h3>Risk Factors</h3>
<p>A wide range of diseases and conditions can increase your risk of NAFLD, including:</p>
<ul className='common_list'>
    <li>High cholesterol</li>
    <li>High levels of triglycerides in the blood</li>
    <li>Metabolic syndrome</li>
    <li>Obesity, particularly when fat is concentrated in the abdomen</li>
    <li>Polycystic ovary syndrome</li>
    <li>Sleep apnea</li>
    <li>Type 2 diabetes</li>
    <li>Underactive thyroid (hypothyroidism)</li>
    <li>Underactive pituitary gland (hypopituitarism)</li>
</ul>
<p>Non-alcoholic steatohepatitis is more likely in these groups:</p>
<ul className='common_list'>
    <li>Older people</li>
    <li>People with diabetes</li>
    <li>People with body fat concentrated in the abdomen</li>
</ul>
<p>It is difficult to distinguish non-alcoholic fatty liver disease from non-alcoholic steatohepatitis without appropriate testing.</p>

<h3>Complications</h3>
<p>While MASLD often starts quietly, it can progress to serious health issues, especially when it advances to <b>MASH (Metabolic dysfunction-associated steatohepatitis)</b>. Let&rsquo;s explore the potential complications:</p>
<h4>1. MASH with Liver Fibrosis</h4>
<p>As MASLD progresses to MASH, <b>fibrosis</b> bands of scar tissue can form in the liver. This happens when the liver attempts to heal itself from repeated inflammation and damage.</p>
<p><b>Why it matters:</b> Fibrosis can limit liver function and may eventually lead to cirrhosis.</p>
<h4>2. MASH-Related Cirrhosis</h4>
<p><b>Cirrhosis</b> is advanced scarring that significantly impairs the liver&rsquo;s ability to function.</p>
<ul className='common_list'>
    <li>It can lead to liver failure.</li>
    <li>In some cases, a liver transplant may become necessary.</li>
</ul>
<h4>3. Hepatocellular Carcinoma (Liver Cancer)</h4>
<p>MASH raises the likelihood of developing hepatocellular carcinoma, the most prevalent form of liver cancer. Even without cirrhosis, people with MASH can still develop liver cancer.</p>
<h4>4. Other Cancers</h4>
<p>People with MASLD are at higher risk for certain cancers, including:</p>
<ul className='common_list'>
    <li><b>Breast cancer</b></li>
    <li><b>Colorectal (colon) cancer</b></li>
</ul>
<h4>5. Cardiovascular Disease</h4>
<p>Heart disease remains the main cause of death among individuals with MASLD. The condition is often associated with:</p>
<ul className='common_list'>
    <li>High blood pressure</li>
    <li>High cholesterol</li>
    <li>Atherosclerosis (hardening of arteries)</li>
</ul>
<h4>6. Type 2 Diabetes</h4>
<p>MASLD increases the likelihood of developing <b>type 2 diabetes</b>, even in people who were previously non-diabetic. Insulin resistance, a key feature of MASLD, plays a central role in this link.</p>

<h3>Prevention</h3>
<p>To reduce your risk of non-alcoholic fatty liver disease:</p>
<ul className='common_list'>
    <li><b>Healthy diet:</b> Choose a healthy plant-based diet that&rsquo;s rich in fruits, vegetables, whole grains, and healthy fats.</li>
    <li><b>Maintain a healthy weight:</b> If you are overweight or obese, reduce the number of calories you eat each day and get more exercise. If you have a healthy weight, work to maintain it by choosing a healthy diet and exercising.</li>
    <li><b>Exercise:</b> Exercise most days of the week. Get an OK from your doctor first if you haven&rsquo;t been exercising regularly.</li>
</ul>

<h3>Diagnosis</h3>
<p>In most cases, as described earlier, NAFLD never shows itself until later stages. Risk factors such as obesity, diabetes, and hypertension indicate the possible presence of NAFLD. Generally, doctors prescribe blood tests to pinpoint the diagnosis and indicate the severity of the disease. The blood tests include:</p>
<ul className='common_list'>
    <li>Complete blood count</li>
    <li>Liver enzymes and liver function tests</li>
    <li>Tests for chronic viral hepatitis (<b>hepatitis A</b>, <b><Link href="/department/institute-of-liver-disease-transplantation/hepatitis-c">hepatitis C</Link>,</b> and others)</li>
    <li>Celiac disease screening test</li>
    <li>Fasting blood sugar</li>
    <li>Hemoglobin A1C, which shows how stable your blood sugar is</li>
    <li>Lipid profile, which measures blood fats, such as cholesterol and triglycerides</li>
</ul>
<p>Blood tests in the early stage of NAFLD may show slightly elevated liver enzymes (AST and ALT), but this condition can exist even with normal liver function tests.</p>
<p>For further testing, doctors recommend imaging procedures. Imaging procedures used to diagnose nonalcoholic fatty liver disease include:</p>
<ul className='common_list'>
    <li>Plain ultrasound is often the initial test when <Link href="/department/institute-of-liver-disease-transplantation/liver-diseases"><b>liver disease</b></Link> is suspected.</li>
    <li>Computerized tomography (CT) scanning or magnetic resonance imaging (MRI) of the abdomen. These techniques lack the ability to distinguish nonalcoholic steatohepatitis from <b>nonalcoholic fatty liver disease</b>, but they may still be used.</li>
    <li>Transient elastography is an enhanced form of ultrasound that measures the stiffness of your liver. Liver stiffness indicates fibrosis or scarring.</li>
    <li>Magnetic resonance elastography, which combines magnetic resonance imaging with patterns formed by sound waves bouncing off the liver to create a visual map showing gradients of stiffness throughout the liver reflecting fibrosis or scarring.</li>
    <li>Ultrasound of the abdomen is readily available, non-invasive, and inexpensive. It may show a &lsquo;bright liver&rsquo; suggestive of fatty liver. However, it is not a sensitive test until the fat in the liver is moderate to severe, and abdominal obesity reduces its accuracy. Fibroscan (transient elastography) is a new tool that measures liver stiffness. It identifies fibrosis (scarring) and also the progression of fibrosis that occurs as a consequence of NAFLD. It is simple to use, non-invasive, inexpensive, and reproducible.</li>
</ul>
<p>Finally, liver biopsy is the best test for detecting and assessing the severity of fatty liver. However, it is an invasive procedure and is not commonly used. A combination of clinical parameters, liver enzymes, and ultrasound is used to diagnose fatty liver disease.</p>

<h3>Treatment Options</h3>
<p>Lifestyle modification is the most important aspect of treatment for <b>fatty liver disease</b>. This involves weight loss through changes in dietary habits and exercise. Weight loss of 5-10% over 6 months has been shown to improve NAFLD and obesity. Too rapid a weight loss by starvation is not recommended, as it may worsen the problem. Lifestyle changes include:</p>
<ul className='common_list'>
    <li><b>Diet:</b> Diet rich in carbohydrates and saturated fats should be avoided. Most fast-food and aerated soft drinks increase liver fat, worsen liver injury and should be avoided. Diets rich in fruits & vegetables with limited red meat consumption are recommended.</li>
    <li><b>Exercise:</b> Regular exercise such as brisk walking, jogging or swimming helps weight reduction, improvement in liver enzymes and decreases the risk of diabetes. Moderate exercise with expenditure of at least 400 calories, 3-4 times a week improves NAFLD in the short term.</li>
</ul>
<h4>Medication</h4>
<ul className='common_list'>
    <li><b>Medications:</b> A variety of drugs have been used to treat this condition with unimpressive results and sometimes serious side effects. Some new drugs, such as Losartan and Exenatide, show promise but are still under evaluation. Herbal medications for weight loss are notorious for causing further liver damage and should be avoided.</li>
</ul>
<h4>Surgical</h4>
<ul className='common_list'>
    <li><b>Bariatric surgery:</b> Bariatric surgery may be considered for morbidly obese (BMI&gt;40) patients who are otherwise unable to lose weight by other measures. Most of these procedures can now be done by keyhole surgery. However, careful evaluation of the severity and stage of liver disease is necessary, as bariatric surgery is contraindicated in patients with advanced liver disease. In such patients, sudden deterioration in liver function can occur.</li>
    <li><b>Liver Transplantation:</b> <b><Link href="/department/institute-of-liver-disease-transplantation/liver-transplantation">Liver transplantation</Link></b> is indicated in patients with end-stage cirrhosis due to <b>fatty liver disease</b> that develops complications such as liver failure or liver tumors.</li>
</ul>

<h3>Why Rela Hospital</h3>
<p><b>Rela Hospital</b> is emerging as the most sought-after destination for all medical problems concerning the liver. It is touted to be one of the best-known medical facilities to address liver disease across the globe.</p>
<ul className='common_list'>
    <li><b>Advantages/ Expertise:</b> Expert doctors who have done conducive research and have extensive experience in treating NAFLD are part of Rela Hospital.</li>
</ul>

</div>

        </div>
    </section>

<Accordion AccordionData={faqData} title={"Frequently Asked Questions"} text="" bg={`gray_bg`} />

    </>
  )
}
