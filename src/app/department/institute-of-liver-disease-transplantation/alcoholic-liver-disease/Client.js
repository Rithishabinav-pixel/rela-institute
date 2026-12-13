import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'alcoholic-liver-disease'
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
<h2 className={style.subHeading}>What is Alcoholic Liver Disease (ALD)?</h2>

{/* page contents here  */}
<p><b>Alcoholic Liver Disease</b> (ALD), also known as <b>Alcohol-Related Liver Disease</b> (ARLD), is a medical condition that often encompasses various liver-related conditions, primarily associated with the overconsumption of alcohol.</p>
<p>The various stages in Alcohol Liver Disease are Alcoholic Hepatitis, Alcoholic Fatty Liver Disease, and Chronic Hepatitis with <Link href="/department/institute-of-liver-disease-transplantation/liver-cirrhosis">Liver Cirrhosis</Link>. The liver is an incredible yet complex organ in the human body, which is responsible for regulating over 500 functions.</p>
<p>It not only detoxifies several metabolites, but also stores energy, stimulates hormones and proteins, regulates the storage of glycogen, blood sugars, and cholesterol, to name a few.</p>
<p>Located in the right upper quadrant of the abdomen, which approximately weighs around 1.5 kg with a width of 6 inches, it is both the heaviest organ and a gland. Often termed as an &lsquo;<b>accessory digestive organ</b>&rsquo;, it produces bile, which plays a crucial role in breaking down fat, aiding the process of digestion through emulsification.</p>
<p>Owing to its multidimensional functions, Liver is a vital organ in the human body, and its functions can be affected by various factors including viral infections causing Hepatitis A, <Link href="/department/institute-of-liver-disease-transplantation/hepatits-b">Hepatitis B</Link>, <Link href="/department/institute-of-liver-disease-transplantation/hepatitis-c">Hepatitis C</Link>, D and E and many more conditions, but let&rsquo;s discuss about the negative effects of alcohol on the liver.</p>
<p>The toxic effects of alcohol on the liver need no introduction. It is also a major health and economic problem, affecting millions of lives and families worldwide. Consuming alcohol up to 60 &ndash; 80 ml per day for around 2 decades would increase the risk of developing various ARLD conditions by 47%, and women are more prone to developing ARLD than men.</p>
<p>It is because 80% of the alcohol passes through the liver to get detoxified, and it aggravates inflammation by stimulating the production of cytokines, causing oxidative stress, acetaldehyde toxicity, lipid peroxidation, and leading to further swelling of the liver. Easy availability and affordability, the components in alcoholic beverages that could lead to addiction, are a few deterring factors for millions of liquor consumers to give up the habit. As a result, it is causing constant and permanent damage to this vital organ.</p>
<p>Alcoholic liver disease has three stages, and it can overlap between each stage.</p>
<ul className='common_list'>
    <li>Alcoholic Fatty Liver Disease</li>
    <li>Alcoholic Hepatitis</li>
    <li>Liver Cirrhosis</li>
</ul>

<h3>Symptoms</h3>
<p>ALD may not cause symptoms at first. They often show up only after the liver is badly affected, and can get worse after drinking heavily.</p>
<p>Early symptoms may include:</p>
<ul className='common_list'>
    <li>Loss of energy and persistent fatigue</li>
    <li>Poor appetite and unintended weight loss</li>
    <li>Nausea or discomfort in the upper abdomen</li>
    <li>Visible red, spider-like blood vessels on the skin (spider angiomas)</li>
</ul>
<p>As the disease progresses, symptoms may become more serious:</p>
<ul className='common_list'>
    <li>Swelling in the legs (edema) or abdomen (ascites)</li>
    <li>Yellowing of the skin and eyes (jaundice)</li>
    <li>Redness on the palms of the hands</li>
    <li>Easy bruising and bleeding</li>
    <li>Mental confusion, forgetfulness, or difficulty concentrating (hepatic encephalopathy)</li>
    <li>Light-colored or pale stools</li>
    <li>Bleeding in the digestive tract</li>
    <li>In men: decreased libido, shrinking of the testicles, and breast enlargement (gynecomastia)</li>
</ul>

<h3>Risk factors</h3>
<p>Several variables can increase the risk of developing alcoholic liver disease (ALD):</p>
<ul className='common_list'>
    <li><b>Type of Alcohol Consumed:</b> People who drink beer and liquor may have a higher risk of liver disease compared to those who consume wine.</li>
    <li><b>Gender:</b> Females have a higher risk of developing alcoholic liver disease than males, even at the same levels of intake. Women are more likely to develop liver fibrosis, inflammation, and injury faster.</li>
    <li><b>Amount and Duration of Drinking:</b> Consuming alcohol over several years increases the risk of ALD more in females than in males.</li>
    <li><b>Body Weight:</b> Obesity or extra body weight increases the risk of developing liver disease in both men and women. This risk is higher with frequent alcohol usage.</li>
    <li><b>Viral Hepatitis:</b> Having hepatitis C or other types of viral hepatitis, combined with regular alcohol consumption, raises the risk of liver damage.</li>
    <li><b>Genetic Factors:</b> Variations in alcohol metabolism genes, such as ADH and ALDH, can increase the risk of developing alcoholic liver disease.</li>
</ul>

<h3>Complications</h3>
<p>Common Complications of Alcoholic Liver Disease (ALD) include:</p>
<ul className='common_list'>
    <li>Bleeding disorders (Coagulopathy)</li>
    <li>Fluid buildup in the abdominal area (ascites) carries a risk of becoming infected. (Spontaneous bacterial peritonitis)</li>
    <li>Swollen veins in the esophagus or stomach that can bleed easily and may be life-threatening (Esophageal varices)</li>
    <li>Increased blood pressure in the liver&rsquo;s vessels due to impaired blood flow (Portal hypertension).</li>
    <li>A type of kidney failure that occurs in people with advanced liver disease (Hepatorenal syndrome).</li>
    <li>A form of liver cancer is more likely to develop in those with long-standing liver damage (Hepatocellular carcinoma).</li>
</ul>

<h3>Alcoholic Hepatitis</h3>
<p>The next stage in Alcohol Liver Disease is Alcoholic Hepatitis, in which abnormal amounts of fat are deposited in the liver cells, causing an inflammatory response. It is often seen in binge boozers, as the liver undergoes enormous amounts of stress while filtering highly toxic substances.</p>
<p>The major reason behind this condition is in those who overconsume liquor in a short period of time, like a few months or a year, and the liver can fail due to acute illness. It can also happen in those who may not be regular drinkers, and other factors like obesity, genetics, sex, and ethnicity could be the triggers.</p>
<p>The adverse effects of Alcoholic Hepatitis are quite severe, as it can lead to enlarged veins that obstruct the flow of blood, causing heavy bleeding in the upper abdominal region and mimicking flu-like symptoms.</p>
<p>The patient may also suffer from ascites or fluid buildup in the stomach, confusion, slurred speech, kidney failure, and finally cirrhosis or scarring of the liver.</p>
<p>The worsening of Alcoholic Hepatitis can be prevented by completely staying away from liquor and other alcoholic substances. The patients are strictly required to take all medications and keep up with the doctor&rsquo;s appointments.</p>

<h3>Liver Cirrhosis</h3>
<p><b>Liver Cirrhosis</b> is the final stage in Alcohol alcohol-related liver Disease. At this stage, the healthy liver tissue gets replaced by scar tissue, which interferes with its functioning. It is often a result of cycles of liver damage caused by excessive consumption of alcohol, and in other words, a healthy liver is scarred for life.</p>
<p>As the condition worsens, more and more scar tissues replace the liver, causing severe swelling in the legs and abdominal regions, and it is often a result of massive fluid buildup. Splenomegaly or enlargement of the spleen, internal bleeding, and portal hypertension or high blood pressure in the veins that facilitate blood supply to the liver from the spleen and intestines are other complications.</p>

<h3>Portal Hypertension</h3>
<p><b>Portal Hypertension</b> is a condition in which the blood pressure builds up in the intestinal veins, collectively known as the Portal Venous System. Cirrhosis can cause severe damage to the liver, blocking blood flow from the intestines, causing increased pressure in the Portal Venous System.</p>
<p>As pressure builds up, blood finds other ways of bypassing the obstructed liver, causing these veins to become turgid and rupture. An internal rupture in the intestine leads to blood vomiting or blood in the stools, and it is a life-threatening emergency.</p>
<p>The patient suffering from this condition should be immediately wheeled into the hospital. The expert doctor can perform a minimally invasive procedure called endoscopy to arrest the bleeding.</p>
<p>The further course of treatment would depend upon taking stock of the complete situation after running other diagnostic tests.</p>

<h3>Exams and Tests</h3>
<p>During your physical exam, your doctor might look for:</p>
<ul className='common_list'>
    <li>An enlarged liver or spleen.</li>
    <li>Red hands with spider-like blood vessels on the skin.</li>
    <li>Jaundice is a condition that results in a yellow tint to the skin and eyes.</li>
    <li>Swollen abdomen owing to fluid accumulation.</li>
    <li>Gynecomastia (excess breast tissue) and smaller testicles in men.</li>
    <li>Widened veins on the abdominal wall.</li>
</ul>
<p><b>Recommended testing may include:</b></p>
<p>Blood tests like these:</p>
<ul className='common_list'>
    <li>Complete blood count (CBC).</li>
    <li>Liver Function Tests</li>
    <li>Coagulation studies.</li>
</ul>
<p>Imaging tests:</p>
<ul className='common_list'>
    <li>Abdominal ultrasound</li>
    <li>CT scan of the abdomen</li>
    <li>Ultrasound elastography to assess liver stiffness</li>
    <li>Liver biopsy (in some cases)</li>
    <li>Further testing may be needed to identify or exclude other potential causes of liver disease.</li>
</ul>

<h3>Treatment</h3>
<p>The first line of treatment in Alcohol Related Liver Disease is staying away from alcoholic substances completely. Abstaining from alcohol can reverse the early stages of this condition within 2 weeks as the Liver clears out all deposited fat.</p>
<p>It is quite crucial not to resume the habit of drinking, as the symptoms can recur soon after alcohol enters the body. However, in the case of addicts, the withdrawal should be done with the guidance of an expert doctor, as sudden stoppage could lead to withdrawal syndrome, which could be life-threatening. In cases of extreme alcohol addiction, the expert may also recommend counselling and Cognitive Behavioral Therapy to come out of the habit completely.</p>
<p>Besides abstaining from alcohol, the patient should also take all the prescribed medications on time and keep up with the regular appointments with the doctors.</p>
<p>Lifestyle changes are equally important in dealing with this condition. The overweight patients would be advised to lose weight, eat healthy, and quit smoking for faster recovery.</p>
<p>However, if any of the above conditions worsen, the treatment depends on what stage the patient is in. Unless the last stage of cirrhosis has set in, stopping alcohol is key.</p>
<p>If cirrhosis is already present, it becomes vital to completely stop alcohol consumption and undergo thorough diagnostic evaluations such as blood tests and an abdominal CT scan to check for malignancy, which is a common complication in a cirrhotic liver.</p>
<p>If the patient is diagnosed with any of the complications, and it is suggested that there is little or no hope of reversing the damage to the Liver, transplantation of the liver is to be considered as a life-saving measure</p>
<p>The criteria for offering <Link href="/department/institute-of-liver-disease-transplantation/liver-transplantation">liver transplantation</Link> to these patients are multifactorial and involve continued abstinence as a key. Also, it is crucial to identify which patients will benefit from transplantation, as liver transplantation in itself is a major undertaking and requires a lifelong commitment from the patient to remain abstinent and to adhere to immunosuppression medication.</p>

<h3>Prevention</h3>
<p><b>Lifestyle changes, which include;</b></p>
<ul className='common_list'>
    <li>Keep your weight in check.</li>
    <li>Have a well-rounded diet.</li>
    <li>Engage in regular exercise.</li>
    <li>Limit alcohol or stop alcohol consumption.</li>
    <li>Take medications as directed.</li>
    <li>Get Screened Frequently
        <ul className='common_list'>
            <li>Regular liver exams could aid in the early detection of issues, particularly if you have recognized risk factors like obesity or drinking.</li>
        </ul>
    </li>
    <li>Take care of medical issues.
        <ul className='common_list'>
            <li>Control conditions like hepatitis and diabetes to prevent liver damage.</li>
        </ul>
    </li>
    <li>Ask for assistance when required.
        <ul className='common_list'>
            <li>Having trouble cutting back on alcohol or your lifestyle? Medical advice and support groups can have a big influence.</li>
        </ul>
    </li>
</ul>

<h3>When to Consult a Doctor</h3>
<p>Consult your doctor if you:</p>
<ul className='common_list'>
    <li>Notice the symptoms of alcoholic liver damage.</li>
    <li>Experience health problems after a long period of frequent drinking.</li>
    <li>Are you afraid that drinking may impair your liver?</li>
</ul>
<p>Seek urgent medical assistance if you have:</p>
<ul className='common_list'>
    <li>New or worsening discomfort in the abdomen or chest</li>
    <li>Sudden abdominal swelling (ascites).</li>
    <li>Fever above 101&deg;F (38.3&deg;C).</li>
</ul>
<p><Link href="/about-us/">Rela Institute</Link> of Liver Disease &amp; Transplantation, equipped with advanced liver care facilities and highly skilled liver specialists for the treatment of alcoholic liver diseases, offers a comprehensive disease management program to prevent liver damage due to alcohol consumption. In cases of severe alcohol abuse, the liver is likely to develop a fatal stage called cirrhosis. As liver cirrhosis leads to a high risk of mortality due to scarring of the liver, liver transplant is opted for as treatment for patients to improve their life expectancy. Rela Hospital, with 1400 liver transplants in Tamil Nadu to its credit, is acknowledged as one of the best liver transplant centres in India. The best liver transplant surgeons in Chennai with world-class expertise in liver transplantation offer a coordinated multidisciplinary liver transplant program at Rela Hospital, making it the best multispeciality hospital for liver transplantation in Chennai, India.</p>
</div>

        </div>
    </section>
  )
}
