import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import Accordion from '@/app/components/DepartmentComponents/Accordion/Accordion'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'hepatitis-c'
const PAGE_NAME = 'Institute of Liver Disease & Transplantation'

const faqData = [
    {
        title: "Is there any vaccine available to prevent hepatitis C?",
        content: "No. At present, no vaccine exists for hepatitis C. While there is no vaccine, hepatitis C is treatable with antiviral drugs, and early diagnosis and treatment are vital to avoid serious liver complications."
    },
    {
        title: "Is hepatitis C transmitted through saliva?",
        content: "No, Hepatitis C is not typically spread through saliva. This virus is primarily transmitted through blood-to-blood contact, such as when needles or drug-injection tools are shared."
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
<h2 className={style.subHeading}>What is Hepatitis C?</h2>

{/* page contents here  */}
<p>Hepatitis C, a <b>viral infection</b>, primarily impacts the liver. Hepatitis C arises from the hepatitis C virus (HCV) and, without treatment, can progress to liver inflammation, damage, and failure. In India, hepatitis C is a significant health concern, with an estimated <b>12 million people</b> living with the disease.</p>
<p>Contact with an infected individual&apos;s blood is the primary mode of Hepatitis C transmission. This may happen through sharing needles or other drug-injection equipment, receiving a blood transfusion before 2002, or undergoing an organ transplant before routine HCV screening was introduced. Hepatitis C can also spread through unprotected sexual contact with an infected person or from mother to child during childbirth.</p>

<h3>Symptoms</h3>
<p>Symptoms of hepatitis C can vary widely and may not appear for years after infection. Some individuals may develop mild flu-like symptoms, including fatigue, fever, and body aches. Others may not have any symptoms at all. If left untreated, hepatitis C may damage the liver and cause serious symptoms such as jaundice (yellowing of the skin and eyes), <Link href="/articles/abdominal-pain-causes-types-and-treatment/">abdominal pain</Link>, and swelling in the legs and abdomen.</p>

<h3>Early Warning Signs</h3>
<p>Early warning signs of hepatitis C can be subtle and may not appear for years after infection. However, some people may experience mild symptoms, such as fatigue, fever, and body aches. Others may notice changes in their skin or eyes, such as yellowing or itching. If you suspect you may have been exposed to hepatitis C, you must speak with your healthcare provider and get tested.</p>
<p>Anyone can be infected with hepatitis C, but some groups are more at risk than others. Those at greater risk are people who use injectable drugs, patients who underwent blood transfusions or organ transplants before HCV testing became standard, and healthcare workers exposed to contaminated blood. People with HIV or a weakened immune system are also at an increased risk of contracting hepatitis C.</p>

<h3>Types</h3>
<p>There are two types of hepatitis C:</p>
<h4>Acute Hepatitis C</h4>
<p>HCV infection may cause only a mild illness with few or no symptoms in some people, while in others it can progress to a severe condition requiring hospitalization.</p>
<p>Most people who get hepatitis C are able to clear the virus within the first 6 months after infection without treatment.</p>
<h4>Chronic Hepatitis C</h4>
<p>Hepatitis C often progresses into a long-term, chronic infection. If not treated, it can cause severe liver damage and raise the chances of cirrhosis, liver failure, or liver cancer. In severe cases, a transplant may be the only option, and the condition can become life-threatening.</p>

<h3>Risk Factors</h3>
<h4>Screening for Hepatitis C</h4>
<p>It is very important to screen people at high risk of exposure. This includes:</p>
<ul className='common_list'>
    <li>If you have ever injected, snorted, or inhaled an illegal drug.</li>
    <li>If you have atypical liver test results in which the cause wasn&apos;t found.</li>
    <li>Babies are born to mothers who have hepatitis C.</li>
    <li>Pregnant people</li>
    <li>Healthcare workers who have had contact with infected blood or experienced a needle-stick injury.</li>
    <li>People with haemophilia who were treated with clotting factors before 1987.</li>
    <li>People who have had long-term haemodialysis.</li>
    <li>People who received donated blood or organ transplants before 1992.</li>
    <li>Sexual partners of individuals diagnosed with hepatitis C.</li>
    <li>People with HIV infection.</li>
    <li>Men who have sex with men.</li>
    <li>Anyone who has been in prison.</li>
</ul>

<h3>Complications</h3>
<p>If a Hepatitis C infection continues over many years, it can cause serious complications, such as:</p>
<ul className='common_list'>
    <li><b>Scarring of the liver, called cirrhosis</b> - Hepatitis C infection can cause liver scarring over many years, and this damage makes it difficult for the liver to function properly.</li>
    <li><b>Liver cancer</b> - Only a minority of individuals with hepatitis C develop liver cancer.</li>
    <li><b>Liver failure</b> - A lot of scarring can cause the liver to stop working.</li>
</ul>

<h3>Diagnosis and Treatment</h3>
<p>While hepatitis C is a severe disease, it is curable with proper treatment. Antiviral medications can effectively clear the virus from the body in most cases, and early treatment can prevent liver damage and other complications. People at high risk for hepatitis C, such as those who inject drugs or have had a blood transfusion before 2002, should be screened for the disease.</p>
<p>Hepatitis C is most often identified through a blood test that checks for the virus&apos;s antibodies. A second test is usually done to confirm the diagnosis if the test is positive. Doctors may order additional tests to measure liver damage and decide on the most suitable treatment plan.</p>
<p>This condition can have severe complications if left untreated. The virus can sometimes lead to liver damage, liver failure, or cancer. However, with early detection and proper treatment, most people with hepatitis C can lead healthy, productive lives.</p>
<p>The hepatitis B virus (HBV) causes hepatitis B, which spreads through contact with infected blood or body fluids, such as unprotected sex or needle sharing. Hepatitis C is an infection caused by HCV and is primarily passed on through blood-to-blood exposure.</p>
<p>Hepatitis B and C share some symptoms, though their severity and presentation can vary widely. For example, both can cause fatigue, fever, and abdominal pain, but hepatitis B may also cause a rash or joint pain. Treatment for both diseases typically involves antiviral medications, but the specific drugs used may vary depending on the type of virus and the severity of the infection.</p>
<p>If hepatitis C is detected, your doctor will work with you to decide on the most effective treatment. Treatment typically involves antiviral medications that can help clear the virus from the body. The duration of treatment can range from several months to longer, based on the severity of the infection and the extent of liver damage.</p>
<p>Along with taking medication, protecting your liver and supporting overall health are essential. This may include avoiding alcohol and certain medicines that can harm the liver, eating a healthy diet, and exercising regularly.</p>
<p>It&apos;s also important to talk to your healthcare provider about any other medical tests that may be recommended. For example, people with hepatitis C may need regular monitoring to check for liver damage or other complications. Your healthcare provider may also recommend additional testing to rule out other conditions that can cause similar symptoms.</p>
<p>Hepatitis C is a viral infection that may cause liver damage and other complications if not treated. However, with early detection and proper treatment, most people with hepatitis C can be cured. If you suspect you may have been exposed to hepatitis C, you must speak with your healthcare provider and get tested. Proper care and management make it possible to live a healthy, productive life with hepatitis C.</p>

<h3>Prevention</h3>
<p>To protect yourself from hepatitis C infection:</p>
<ul className='common_list'>
    <li><b>Stop using illegal drugs -</b> If you are a user of illegal drugs, seek help.</li>
    <li><b>Be careful about body piercing and tattooing</b> - If you are going in for piercing or tattooing, look for a hygienic shop. Check if the equipment is cleaned and ensure that the needles used are sterile.</li>
    <li><b>Practice safer sex -</b> It is important to have sex with protection with any partner whose health status you do not know. Ideally, have sex with only one partner. Getting hepatitis C through sex with a known and regular partner is low.</li>
</ul>

<h3>Who to consult for Hepatitis C?</h3>
<p>If you suspect you have hepatitis C or would like to consult a doctor about it, it is recommended to visit a healthcare professional specialising in infectious diseases or a <b><Link href="/department/hepatology-medical-gastroenterology/team">hepatologist</Link> (a liver specialist)</b>.</p>

</div>

        </div>
    </section>

<Accordion AccordionData={faqData} title={"Frequently Asked Questions"} text="" bg={`gray_bg`} />

    </>
  )
}
