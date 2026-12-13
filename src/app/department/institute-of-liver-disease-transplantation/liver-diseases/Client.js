import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'liver-diseases'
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
<h2 className={style.subHeading}>Liver Diseases</h2>

{/* page contents here  */}
<p>The liver is a robust organ of the human body, undertaking several key functions in metabolism. Liver diseases reduce the ability of the organ to undertake its functions and therefore easily develop into the disease & complications.</p>
<p>There are various <b>liver diseases</b> that are detrimental to human health. One of the most common liver disorders is fatty liver disease, caused by an accumulation of excess fat in the liver. Other liver complications could be caused by excessive alcohol consumption, cancer, injury, and other complications.</p>
<p>The common liver diseases include:</p>
<ul className='common_list'>
    <li><Link href="/department/institute-of-liver-disease-transplantation/alcoholic-liver-disease">Alcoholic liver disease</Link></li>
    <li><Link href="/department/institute-of-liver-disease-transplantation/non-alcoholic-fatty-liver-disease">Nonalcoholic Steatohepatitis</Link></li>
    <li><Link href="/department/institute-of-liver-disease-transplantation/liver-cirrhosis">Liver Cirrhosis</Link></li>
    <li>Fatty Liver Disease</li>
    <li>Hepatitis – A, B, C</li>
    <li>Fatty Liver of Pregnancy</li>
</ul>
<p>Liver disease refers to any condition that disrupts the liver’s normal function, leading to illness. The liver is crucial for many body functions, so when it becomes diseased or damaged, it can lead to major health issues. This condition is also known as hepatic disease.</p>
<p>Liver disease is a general term encompassing any condition that prevents the liver from carrying out its normal functions. Typically, liver function declines only after about 75% of the liver tissue is damaged.</p>
<p>The liver, the body’s largest solid organ, also functions as a gland because it produces and secretes bile. It sits in the upper right side of the abdomen, shielded by the rib cage, and consists of two main lobes composed of small lobules. Liver cells receive blood from two sources: the hepatic artery delivers oxygen-rich blood from the heart, while the portal vein carries nutrient-rich blood from the intestines and spleen.</p>
<p>Normally, veins return blood from the body to the heart, but the portal vein allows nutrients and chemicals from the digestive tract to enter the liver for processing and filtering prior to entering the general circulation. The portal vein also efficiently delivers the chemicals and proteins that liver cells need to produce the proteins, cholesterol, and glycogen required for normal body activities</p>
<p>As part of its function, the liver makes bile, a fluid that contains, among other substances, water, chemicals, and bile acids (made from stored cholesterol in the liver). Bile is stored in the gallbladder, and when food enters the duodenum (the first part of the small intestine), bile is secreted into the duodenum to aid in the digestion of food.</p>
<p>The liver is the only organ in the body that can easily replace damaged cells, but if enough cells are lost, the liver may not be able to meet the needs of the body.</p>
<h3>Causes</h3>
<p>Liver disease can result from multiple causes, such as heavy alcohol use, viral infections like hepatitis, non-alcoholic fatty liver disease (NAFLD), autoimmune conditions, and exposure to specific drugs or toxins. Additionally, genetic predisposition and conditions like bile duct obstruction can also contribute to liver damage. Liver disease has many causes:</p>
<h4>1. Infection</h4>
<p>The liver can get infected by parasites and viruses, which cause swelling and irritation, called inflammation. Inflammation prevents the liver from functioning properly. Infection with these viruses can occur through exposure to infected blood or semen, consuming unsafe food or water, or close interaction with an infected individual. Liver infections are most frequently caused by the Hepatitis A, B, and C viruses.</p>
<h4>2. Immune System Condition</h4>
<p>When your own immune system attacks certain parts of the body, it is called an autoimmune disease. Autoimmune liver diseases are autoimmune hepatitis, primary biliary cholangitis, and primary sclerosing cholangitis.</p>
<h4>3. Genetics</h4>
<p>Occasionally, inherited genetic mutations from one or both parents can cause certain substances to accumulate in the liver. This can cause liver damage. Genetic liver disorders include Hemochromatosis, Wilson’s disease, and Alpha-1 antitrypsin deficiency.</p>
<h4>4. Cancer and Other Growths</h4>
<p>Cancer, including liver cancer, Bile duct cancer, and Liver adenoma, can be a cause.</p>
<h4>5. Common Causes</h4>
<p>Other common causes of liver disease are:</p>
<ul className='common_list'>
    <li>Long-term alcohol use.</li>
    <li>Fat accumulation in the liver, known as metabolic dysfunction-associated steatotic liver disease (previously called nonalcoholic fatty liver disease), occurs without significant alcohol consumption.</li>
    <li>Certain prescription or other medicines.</li>
    <li>Certain herbal mixes.</li>
    <li>Being in contact often with toxic chemicals.</li>
</ul>
<h3>Symptoms</h3>
<p>It is possible that in the early stages of chronic liver disease, you often will not notice any symptoms. However, it could begin with an episode of acute hepatitis. As liver function starts to decline in the advanced stages of liver disease, you may begin to experience more noticeable symptoms. A common early sign of declining liver function is the slowing or blockage of bile flow in the biliary tract. This occurs when the liver can no longer produce or transport bile efficiently to the small intestine, causing bile to spill into the bloodstream. This causes specific symptoms, including:</p>
<ul className='common_list'>
    <li><Link href="/articles/jaundice-causes-types-treatment-prevention-tips/">Jaundice</Link> is the condition where the skin and the sclera (whites of the eyes) turn yellow.</li>
    <li>Belly pain and swelling</li>
    <li>Swelling in the legs and ankles</li>
    <li>Itchy skin</li>
    <li>Dark urine</li>
    <li>Pale stool</li>
    <li>Constant tiredness</li>
    <li><Link href="/articles/nausea-causes-symptoms-treatment-prevention/">Nausea</Link> or vomiting</li>
    <li>Loss of appetite</li>
    <li>Bruising easily</li>
</ul>
<h3>Risk Factors</h3>
<p>Certain factors that can increase the risk of liver disease are: </p>
<ul className='common_list'>
    <li>Moderate or heavy use of alcohol</li>
    <li>Obesity</li>
    <li>Type 2 diabetes</li>
    <li>Tattoos or body piercings</li>
    <li>Shared needles to inject drugs</li>
    <li>Blood transfusion before 1992</li>
    <li>Contact with other people’s blood and body fluids</li>
    <li>Sex without protection</li>
    <li>Contact with chemicals or toxins</li>
    <li>Family history of liver disease</li>
</ul>
<h3>Diagnosis</h3>
<p>Liver disease is identified using a mix of blood tests, imaging scans, and occasionally a liver biopsy. These may include:</p>
<ul className='common_list'>
    <li><b>Blood tests</b> – These tests assess liver function by measuring levels of liver enzymes, proteins, and bilirubin in your blood. Blood tests could also indicate inflammation, specific diseases or side effects, like reduced blood clotting.</li>
    <li><b>Imaging tests</b> â Physicians may use an abdominal ultrasound, CT scan, or MRI to examine the liver’s size, shape, and texture. These imaging tests can detect inflammation, swelling, abnormal growths, and signs of fibrosis in the liver.</li>
    <li><b>Elastography</b> – An imaging test called elastography uses ultrasound or MRI technology that measures the level of stiffness or fibrosis in your liver.</li>
    <li><b>Endoscopy</b> – Endoscopic imaging is used to see inside your biliary tract. A tiny camera (endoscope) is passed through your upper GI tract to see your bile ducts.</li>
    <li><b>Nuclear medicine imaging</b> â In a nuclear liver and spleen scan, a safe radioactive tracer is injected into the body and captured by a gamma camera for imaging. This will highlight the areas that aren’t functioning normally.</li>
    <li><b>Liver biopsy</b> – A small tissue sample from your liver is taken through a minor procedure to test in a lab. This is done to check for cancer or confirm cirrhosis and help determine the cause.</li>
</ul>
<h3>Liver Disease Treatment</h3>
<p>Our centre is experienced in the treatment of all diseases of the liver, including the following:</p>
<ul className='common_list'>
    <li>Hepatitis B and C</li>
    <li>Fatty liver disease</li>
    <li>Metabolic liver disease</li>
    <li>Alpha A antitrypsin deficiency</li>
    <li>Hemochromatosis</li>
    <li>Wilson’s Disease</li>
    <li>Alcoholic liver disease</li>
    <li>Auto immune liver disease</li>
    <li>Primary biliary cirrhosis</li>
    <li>Cirrhosis of the liver</li>
    <li>Liver failure</li>
</ul>
<h3>Prevention</h3>
<p>You can help prevent liver disease by: </p>
<ul className='common_list'>
    <li><b>Getting vaccinated</b> – You can get vaccines to prevent viral hepatitis A and B.</li>
    <li><b>Practicing good hygiene</b> – It is important to wash your hands after using the bathroom. Also, handling food and needles safely can help prevent infections from spreading.</li>
    <li><b>Moderate alcohol use and proper medication use</b> – If you have a substance-use disorder (SUD), treatment can help prevent toxic hepatitis.</li>
    <li><b>Managing metabolic factors</b> such as your blood sugar and blood lipids.</li>
</ul>
<h3>Multidisciplinary Team</h3>
<p>The team consists of surgeons highly skilled with impeccable credentials who are ably supported by anaesthesiologists and intensivists trained in this field. Competent nursing and technical support team ensure optimum and uncompromising patient care.</p>
<h3>Liver Transplantation</h3>
<p>All patients with liver disease do not need transplantation. However, for patients with serious liver disease who fit into internationally accepted clinical and laboratory criteria, <b><Link href="/department/institute-of-liver-disease-transplantation/liver-transplantation">liver transplantation</Link></b> may be the only hope and Rela Hospital is the only answer as it excels in treatment of liver disease and transplantation.</p>
<p>At <b>Rela Institute of Liver Disease & Transplantation</b>, patients with liver disease will get a detailed evaluation to assess the need for <b>liver transplantation</b> and also to ensure that the patient can safely undergo a transplant. The options for transplantation usually include deceased donor or living liver transplant donor. Undergoing liver transplantation means a lifelong commitment to looking after your new liver and following the advice of your liver team.</p>
<p>We have a large team of internationally trained surgeons, physicians, intensivists and associated specialties to help you during this process. We have garnered the titles of having the best liver transplant doctor in Chennai, of being the <b>best liver transplant hospital in Chennai</b>, of having the best liver transplant specialist in Chennai, of having <b>best liver transplant surgeon in Chennai</b> and even of having best liver transplant surgeons in India. With so many titles being rendered, we are truly honoured to be treated as the best for liver care.</p>
</div>

        </div>
    </section>
  )
}
