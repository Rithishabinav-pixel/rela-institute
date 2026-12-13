import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import Accordion from '@/app/components/DepartmentComponents/Accordion/Accordion'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'hepatic-encephalopathy'
const PAGE_NAME = 'Institute of Liver Disease & Transplantation'

const faqData = [
    {
        title: "Can your brain recover from hepatic encephalopathy?",
        content: "Yes, the brain can recover from hepatic encephalopathy, especially if the underlying liver condition is treated and the encephalopathy is triggered by a reversible cause. Complete recovery is possible, but the extent of recovery can vary. People with chronic liver disease may experience recurring episodes, but proper management can help control symptoms."
    },
    {
        title: "What is the life expectancy of a person with hepatic encephalopathy?",
        content: "Hepatic encephalopathy (HE) significantly shortens life expectancy in individuals with cirrhosis. Median survival is typically reduced to around two years following the onset of HE, with some variation based on factors like age and the presence of other complications like ascites. Research shows that nearly half of people with cirrhosis and severe hepatic encephalopathy survive less than one year following diagnosis."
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
<h2 className={style.subHeading}>Hepatic Encephalopathy</h2>

{/* page contents here  */}
<p>Hepatic encephalopathy is diagnosed as a reduction in brain functioning that is caused by chronic liver disease. Patients with hepatic encephalopathy have poorly functioning livers that are not equipped to remove toxins from the blood. With a build-up of toxins in the bloodstream, brain damage results. It is seen in patients who suffer from <Link href="/department/institute-of-liver-disease-transplantation/liver-diseases"><b>cirrhosis of the liver</b></Link>. Hepatic encephalopathy is also known as <b>Portosystemic encephalopathy</b>.</p>
<p>Mental impairment, personality changes, and poor concentration are the key symptoms of hepatic encephalopathy.</p>
<p>Hepatic encephalopathy can take the form of being acute or short-term, or chronic or long-term. It is not uncommon for patients in this condition to stop responding and become comatose.</p>
<h3>Symptoms by Grade</h3>
<p><b>Grade 0</b></p>
<p>Mild impairments in short-term memory, focus, and reaction speed. This is recognized only by the patient or those closest to them. These can be detected through standard neuropsychological assessments.</p>
<p><b>Grade 1</b></p>
<ul className='common_list'>
    <li>Mild confusion or forgetfulness</li>
    <li>Difficulties adding and subtracting</li>
    <li>Mood swings, like euphoria or anxiety</li>
    <li>Sleeping during the day and waking at night</li>
    <li>Difficulties with fine motor skills, like writing</li>
</ul>
<p><b>Grade 2</b></p>
<ul className='common_list'>
    <li>Clear personality changes</li>
    <li>Inappropriate or out-of-character behaviours</li>
    <li>Lethargy and apathy</li>
    <li>Disorientation in time</li>
    <li>Slurred speech</li>
</ul>
<p><b>Grade 3</b></p>
<ul className='common_list'>
    <li>Slow thinking and sluggish movements</li>
    <li>Disorientation in space (Where am I?)</li>
    <li>Drowsiness and loss of general awareness</li>
    <li>Severe confusion, delirium or amnesia</li>
    <li>Involuntary twitching, tremors, or asterixis</li>
</ul>
<p><b>Grade 4</b></p>
<ul className='common_list'>
    <li>Total loss of consciousness (coma)</li>
</ul>
<h3>Causes</h3>
<p>Though the exact cause of this condition is yet unknown, it is set off due to a build-up of toxins in the bloodstream. This happens when the liver can no longer break down toxins. It is also set off by:</p>
<ul className='common_list'>
    <li>Pneumonia</li>
    <li>Renal issues</li>
    <li>Dehydration</li>
    <li>Surgery or trauma</li>
    <li>Low oxygen levels</li>
    <li>Medications that quash the immune system</li>
    <li>Overeating protein</li>
    <li>Use of barbiturates or benzodiazepine tranquilizers</li>
    <li>Imbalance of electrolytes</li>
</ul>
<h3>Risk Factors</h3>
<p>While undergoing treatment for hepatic encephalopathy, the mental status of some patients may not be affected. However, others may show extreme damage to the memory, despite being under treatment. Both these types of patients will experience an extreme form of this condition.</p>
<h3>Types</h3>
<p>Healthcare providers define different types of hepatic encephalopathy based on the original cause.</p>
<h4>Type A</h4>
<p>Type A is caused by acute liver failure. There is a sudden loss of liver function due to a sudden, severe liver injury. Viral infections, autoimmune liver disease, and acetaminophen poisoning are common causes. Cerebral edema, swelling in your brain, is a frequent side effect that may contribute to the effects of hepatic encephalopathy. Acute liver failure is an emergency, and in some cases, it may require a liver transplant.</p>
<h4>Type B</h4>
<p>Type B is caused by a portosystemic shunt. A shunt is when blood flow bypasses its normal route through a new, abnormal passageway. A portosystemic shunt is when your portal circulation bypasses your liver on its way to your systemic circulation. Your body may create a shunt if there’s a blockage in the normal pathway.</p>
<h4>Type C</h4>
<p>Type C is caused by chronic liver failure. Chronic liver failure is the gradual decline of liver function from chronic liver disease. It is not reversible. Chronic hepatitis C, chronic alcohol use disorder, and metabolic dysfunction-associated steatotic liver disease (MASLD) are common causes. At this stage, extensive scarring in your liver (cirrhosis) may prevent it from working properly. Scarring may also compress your portal vein, triggering a portosystemic shunt.</p>
<h3>Diagnosis</h3>
<p>The tests to diagnose hepatic encephalopathy are:</p>
<h4>Blood Tests</h4>
<p>Your doctor will ask for a complete report of blood count, which checks your red and white blood cells and platelets. If your red blood cell count is low, it means that there’s been some blood loss and insufficient oxygen.</p>
<p>With the help of the blood tests, your doctor will also check blood levels of ammonia, sodium, and potassium. If an individual consumes too much of these three substances, it could impair their regular liver functioning.</p>
<h4>Imaging Tests</h4>
<p>A CT scan or an MRI will check for any bleeding or abnormalities in the head and brain.</p>
<h4>Liver Function Tests</h4>
<p>With the results of these tests, your doctor will check for raised enzyme levels. A high level of enzymes denotes a stressed liver or already pre-existing liver damage.</p>
<p>If you have pre-existing liver disease, inform your doctor at this stage.</p>
<h4>EEG</h4>
<p>An electroencephalogram (EEG) can detect abnormal brain activity, but it’s not specific to hepatic encephalopathy and can be used to assess the severity of the condition.</p>
<h4>Doppler Ultrasound</h4>
<p>A Doppler ultrasound uses sound waves to visualize how blood flows through your blood vessels. It can be used to look at the blood flow through your liver.</p>
<h3>Treatment Options</h3>
<p>Depending on the severity of the patient’s condition and its underlying cause, your doctor will suggest treatment options.</p>
<p><b>Diet.</b> If your doctor detects that you’ve been eating excess protein, he will ask you to cut down on your protein intake so that your symptoms don’t worsen.</p>
<p>You should avoid these protein foods:</p>
<ul className='common_list'>
    <li>Poultry</li>
    <li>Fish</li>
    <li>Red Meat</li>
    <li>Eggs</li>
</ul>
<p><b>Medication.</b> With medication, the rate at which the blood absorbs toxins will slow down, so your doctor will prescribe certain antibiotics, lactulose, and a synthetic sugar. With these medicines, your body will be able to draw out ammonia and send it to your colon. Your blood will now be removed from the colon. In case you have difficulty breathing, you might be asked to wear an oxygen mask, or you might be put on a ventilator.</p>
<h4>Preparing for Your Appointment</h4>
<p>It can be very overwhelming and frightening to be told that you suffer from <b>hepatic encephalopathy.</b> Since this is a medical condition that has a direct impact on your cognitive abilities, memory, and concentration, it is advisable to bring a family member or a friend with you to the doctor’s appointment.</p>
<p>In a condition like <b>Hepatic encephalopathy</b>, it’s common for symptoms to be so small that no one really notices it. So, it’s good to have someone close to you who can help you fill in any gaps relating to your symptoms and overall medical history.</p>
<p><b>To be well-prepared for your appointment, you should come with information relating to this checklist:</b></p>
<ul className='common_list'>
    <li>Any symptoms that you experience in recent times, and those that close friends or relatives have noticed about you</li>
    <li>Issues pertaining to your driving skills and job performance</li>
    <li>Have a ready list of all the medications you’re currently on</li>
    <li>Any questions you may want to ask or things you want the doctor to know</li>
</ul>
<h3>Prevention</h3>
<p>Management of the liver is the best way of preventing liver disease. Further, hepatic encephalopathy can be prevented by following these pointers:</p>
<ul className='common_list'>
    <li>Avoid alcohol completely or use it in moderation</li>
    <li>If you are obese, lose weight.</li>
    <li>Avoid fatty foods.</li>
    <li>Don’t accept contaminated needles.</li>
</ul>
<h3>WHY Rela Hospital</h3>
<h4>Advantages/Expertise</h4>
<p><b><Link href="/">Dr.Rela Hospital</Link></b> has been set up under the leadership of a world-renowned Liver Surgery and Transplantation surgeon, <b><Link href="/doctor/prof-dr-mohamed-rela/">Prof. Mohamed Rela</Link></b>.</p>
<p>To cater to all kinds of liver ailments and surgeries, this <b>liver hospital in Chennai</b> is home to one of the world’s largest dedicated liver intensive care units. It also provides primary and secondary medical care to the local people of Chennai.</p>
<p>The impressive <b>Dr. Rela Hospital</b> has been established on a 36-acre estate in Chromepet, Chennai, Tamil Nadu, India. This 450-bedded hospital comprises 130 critical-care beds, 14 operating rooms, and state-of-the-art reference laboratories and radiology services.</p>
<p><b><Link href="/department/institute-of-liver-disease-transplantation/team/">Top liver specialists in Chennai</Link></b> are empanelled here for immediate service to patients. This is an extremely beneficial service for patients of a variety of liver ailments to get state-of-the-art treatment from top-notch medical professionals. In fact, past patients recommend this hospital as the best liver transplantation hospital in Chennai, India.</p>
</div>

        </div>
    </section>

<Accordion AccordionData={faqData} title={"Frequently Asked Questions"} text="" bg={`gray_bg`} />

    </>
  )
}
