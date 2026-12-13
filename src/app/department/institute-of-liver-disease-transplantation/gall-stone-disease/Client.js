import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'gall-stone-disease'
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
<h2 className={style.subHeading}>Gallstones or Gallbladder Stones</h2>

{/* page contents here  */}
<h3>What is the Biliary Tract?</h3>
<p>Your biliary tract, which is made up of your <b><Link href="/department/institute-of-liver-disease-transplantation/gallbladder-polyps">gallbladder and bile ducts</Link></b>, helps with digestion by releasing bile. The gallbladder is a pear-shaped organ that sits just below your liver on the upper right side of your abdomen. Your gallbladder collects and stores bile, a digestive fluid produced in your liver</p>

<h3>How Common are Gallstones?</h3>
<p><b>Gallstones </b>are very common, affecting 6 to 9 percent of the Adult Indian population.</p>

<h3>What are Gallstones?</h3>
<p>Gallstones or Gallbladder stones, also called <b>cholelithiasis</b>, are hard, pebble-like pieces of material, usually made of cholesterol or bilirubin, that form in your gallbladder. Gallstones can range in size from a grain of sand to a golf ball. The gallbladder can make one large gallstone, hundreds of tiny stones, or both small and large stones.</p>

<h3>Causes</h3>
<p>Gallstones may form if bile contains too much cholesterol, too much bilirubin, or not enough bile salts. Researchers do not fully understand why these changes in bile occur. Gallstones also may form if the gallbladder does not empty completely or often enough. Certain people are more likely to have gallstones than others because of their risk factors for gallstones, including obesity and certain kinds of dieting.</p>

<h3>Types</h3>
<ul className='common_list'>
    <li>Cholesterol stones</li>
    <li>Pigment stones</li>
</ul>
<p><b>Cholesterol stones</b> are usually yellow-green in color and are made of mostly hardened cholesterol. In some countries, cholesterol stones make up about 75 percent of gallstones.</p>
<p>Pigment stones are dark in color and are made of bilirubin.</p>
<p>Some people have a mix of both kinds of stones.</p>

<h3>Who is more likely to develop gallstones?</h3>
<p>Certain groups of people have a higher risk of developing gallstones than others.</p>
<ul className='common_list'>
    <li>Women are more likely to develop <b>gallstones </b>than men. Women who have extra estrogen in their bodies due to pregnancy, hormone replacement therapy, or birth control pills may be more likely to produce gallstones.</li>
    <li>Older people are more likely to develop gallstones.</li>
    <li>People with a family history of gallstones have a higher risk.</li>
</ul>
<p>You are more likely to develop gallstones if you have one of the following health conditions:</p>
<ul className='common_list'>
    <li><Link href="/department/institute-of-liver-disease-transplantation/liver-cirrhosis"><b>Cirrhosis</b></Link></li>
    <li>Hemolytic anemias, conditions in which red blood cells are continuously broken down, such as sickle cell anemia</li>
    <li>Some intestinal diseases that affect normal absorption of nutrients, such as Crohn&rsquo;s disease</li>
</ul>

<h3>Complications</h3>
<p>Complications of gallstones can include:</p>
<ul className='common_list'>
    <li>Inflammation of the gallbladder</li>
    <li>Severe damage to or infection of the gallbladder, bile ducts, or liver</li>
    <li>Gallstone pancreatitis, which is inflammation of the pancreas due to a gallstone blockage</li>
    <li>Many people do not have <b>symptoms of gallstones</b> until they have complications.</li>
</ul>

<h3>Symptoms</h3>
<p>If gallstones block your bile ducts, bile could build up in your gallbladder, causing a gallbladder attack, sometimes called biliary colic. Gallbladder attacks usually cause pain in your upper right abdomen, sometimes lasting several hours. Gallbladder attacks often follow heavy meals and usually occur in the evening or during the night</p>
<p>Gallbladder attacks usually stop when gallstones move and no longer block the bile ducts.</p>
<p>However, if any of your bile ducts stay blocked for more than a few hours, you may develop gallstone complications.</p>
<h4>Silent Gallstones</h4>
<p>Most people with gallstones do not have symptoms. Gallstones that do not cause symptoms are called silent gallstones. Silent gallstones don&rsquo;t stop your gallbladder, liver, or pancreas from working, so they do not need treatment.</p>
<p>See a doctor right away if you are having these symptoms during or after a gallbladder attack:</p>
<ul className='common_list'>
    <li>Pain in your abdomen lasting several hours</li>
    <li>Nausea and vomiting</li>
    <li>Fever, even a low-grade fever or chills</li>
    <li>The yellowish color of your skin or the whites of your eyes, called jaundice</li>
    <li>Tea-colored urine and light-colored stools</li>
</ul>
<p>These symptoms may be signs of a serious infection or inflammation of the gallbladder, liver, or pancreas. <b>Gallstone symptoms</b> may be similar to symptoms of other conditions, such as appendicitis, ulcers, <b>pancreatitis</b>, and gastroesophageal reflux disease, all of which should be treated by a doctor as soon as possible.</p>
<p>Gallstone complications can occur if your bile ducts stay blocked. Left untreated, blockages of the bile ducts or pancreatic duct can be fatal.</p>

<h3>Diagnosis</h3>
<p>Doctors use your medical history, a physical exam, and lab and imaging tests to diagnose gallstones.</p>
<h4>Lab Tests</h4>
<p>A health care professional may take a blood sample from you and send the sample to a lab to test. The blood test can show signs of infection or inflammation of the bile ducts, gallbladder, pancreas, or liver.</p>
<h4>Imaging Tests</h4>
<p>Health care professionals use imaging tests to find gallstones.</p>
<h4>Ultrasound</h4>
<p>Ultrasound is the best imaging test for finding gallstones. Ultrasound uses a device called a transducer, which bounces safe, painless sound waves off your organs to create an image or picture of their structure. If you have gallstones, they will be seen in the image. Sometimes, health care professionals find silent gallstones when you don&rsquo;t have any symptoms.</p>
<h4>Computed Tomography (CT) Scan</h4>
<p>CT scans use a combination of X-rays and computer technology to create images of your pancreas, gallbladder, and bile ducts. CT scans can show gallstones or complications such as infection and blockage of the gallbladder or bile ducts. However, CT scans can also miss gallstones that you may have.</p>
<h4>Magnetic Resonance Imaging (MRI)</h4>
<p>MRI machines use radio waves and magnets to produce detailed images of your organs and soft tissues without X-rays. MRIs can show gallstones in the ducts of the biliary tract.</p>
<h4>Colescintigraphy</h4>
<p><b>Cholescintigraphy, </b>also called a hydroxyl iminodiacetic acid scan, HIDA scan, or hepatobiliary scan, uses a safe radioactive material to produce pictures of your biliary tract. You&rsquo;ll lie on a table while a health care professional injects a small amount of the radioactive material into a vein in your arm. The health care professional may also inject a substance that causes your gallbladder to squeeze. A special camera takes pictures of the radioactive material as it moves through your biliary tract. Doctors use cholescintigraphy to diagnose abnormal contractions of the gallbladder or a blockage in the bile ducts.</p>
<h4>Endoscopic Retrograde Cholangiopancreatography (ERCP)</h4>
<p>ERCP combines upper gastroendoscopy and X-rays to treat problems of the bile and pancreatic ducts. ERCP allows the healthcare provider to identify the blocked bile duct and locate any gallstones. This test is more invasive than others, requiring additional instruments to be used inside your body. Doctors use it selectively, usually to remove a gallstone that is stuck in the common bile duct.</p>

<h3>Treatment</h3>
<p>If your gallstones are not causing symptoms, you probably don&rsquo;t need treatment. However, if you are having a gallbladder attack or other symptoms, contact your doctor. Although your symptoms may go away, they may appear again and you may need treatment. Your doctor may refer you to a gastroenterologist or surgeon for treatment.</p>
<p>The usual <b>treatment for gallstones</b> is surgery to remove the gallbladder. Doctors sometimes can use nonsurgical treatments to treat cholesterol stones, but pigment stones usually require surgery.</p>
<p>Your doctor may recommend a cholecystectomy if you have:</p>
<ul className='common_list'>
    <li><b>Gallstones in the gallbladder</b> (cholelithiasis)</li>
    <li><Link href="/department/institute-of-liver-disease-transplantation/choledocholithiasis/"><b>Gallstones in the bile duct (choledocholithiasis)</b></Link></li>
    <li>Gallbladder inflammation (cholecystitis)</li>
    <li>Large gallbladder polyps (see below )</li>
    <li>Pancreas inflammation (pancreatitis) due to gallstones</li>
</ul>

<h3>Surgery</h3>
<p>Surgery to remove the gallbladder, called <b>cholecystectomy</b>, is one of the most common operations performed on adults. The gallbladder is not an essential organ, which means you can live normally without a gallbladder.</p>
<p>A health care professional will usually give you general anesthesia for surgery.</p>
<h4>Surgeons perform two types of cholecystectomy:</h4>
<ul className='common_list'>
    <li>Laparoscopic cholecystectomy</li>
    <li>Minimally invasive (laparoscopic) cholecystectomy</li>
</ul>
<p>During a laparoscopic cholecystectomy, the surgeon makes four small incisions in your abdomen. A tube with a tiny video camera is inserted into your abdomen through one of the incisions. Your surgeon watches a video monitor in the operating room while using surgical tools inserted through the other incisions in your abdomen to remove your gallbladder.</p>
<p>Next, you may undergo an imaging test, such as an X-ray or ultrasound, if your surgeon is concerned about possible <b>gallstones </b>or other problems in your bile duct.</p>
<p>Then your incisions are sutured, and you&rsquo;re taken to a recovery area. A laparoscopic cholecystectomy takes one or two hours.</p>
<p>A laparoscopic cholecystectomy isn&rsquo;t appropriate for everyone. In some cases, your surgeon may begin with a laparoscopic approach and find it necessary to make a larger incision because of scar tissue from previous operations or complications.</p>
<p><b>Open Cholecystectomy</b></p>
<p>A surgeon performs an open cholecystectomy when your gallbladder is severely inflamed, infected, or scarred from other operations. Your doctor may perform a cholecystectomy if problems occur during a <b>laparoscopic cholecystectomy</b>.</p>
<p><b>Traditional (open) Cholecystectomy</b></p>
<p>During an open cholecystectomy, the surgeon makes a 6-inch (15-centimeter) incision in your abdomen below your ribs on your right side. The muscle and tissue are pulled back to reveal your liver and gallbladder. Your surgeon then removes the gallbladder. The incision is sutured, and you&rsquo;re taken to a recovery area. An open cholecystectomy takes one or two hours.</p>

<h3>What Happens After Gallbladder Removal?</h3>
<p>Once the surgeon removes your gallbladder, bile flows out of your liver through the <b>hepatic duct </b>and common bile duct and directly into the duodenum, instead of being stored in the gallbladder.</p>
<p>A small number of people have softer and more frequent stools after gallbladder removal, because bile now flows into the duodenum more often. Changes in bowel habits are usually temporary; however, discuss them with your doctor</p>
<h4>Risks</h4>
<p>All surgeries come with a possible risk of complications; however, <b>gallbladder surgery</b> complications are very rare.</p>
<p>A cholecystectomy carries a small risk of complications, including:</p>
<ul className='common_list'>
    <li>Bile leak</li>
    <li>Bleeding</li>
    <li>Infection</li>
    <li>Injury to nearby structures, such as the <b>bile duct</b>, liver, and small intestine</li>
    <li>Risks of general anesthesia, such as blood clots and pneumonia</li>
</ul>
<p>You may need one or more additional operations to repair the bile ducts or other complications. Your risk of complications depends on your overall health and the reason for your cholecystectomy.</p>

<h3>What can you expect?</h3>
<h4>Before the procedure</h4>
<p>A <b>cholecystectomy </b>is performed using general anesthesia, so you won&rsquo;t be aware during the procedure. Anesthesia drugs are given through a vein in your arm.</p>
<p>Once the drugs take effect, your health care team will insert a tube down your throat to help you breathe.</p>
<p>Your surgeon then performs the cholecystectomy using either a laparoscopic or open procedure.</p>
<h4>During the procedure</h4>
<p>Depending on your situation, your surgeon will recommend one of two surgical approaches:</p>
<p>A tube is placed through your nose into your stomach for decompression of gas/liquid</p>
<h4>After the procedure</h4>
<p>You&rsquo;ll be taken to a recovery area as the anesthesia drugs wear off. Then you&rsquo;ll be taken to a hospital room to continue recovery. Recovery varies depending on your procedure:</p>
<p><b>Laparoscopic cholecystectomy</b> &ndash; People are often able to go home the same day as their surgery, though sometimes a one-night stay in the hospital is needed. In general, you can expect to go home once you&rsquo;re able to eat and drink without pain and are able to walk unaided. It takes about a week to fully recover.</p>
<p>Open cholecystectomy. Expect to spend two or three days in the hospital recovering. Once at home, it may take four to six weeks to fully recover.</p>

<h3>Nonsurgical Treatments</h3>
<p>Doctors use nonsurgical treatments for gallstones only in special situations, like if you have cholesterol stones and you have a serious medical condition that prevents surgery. Even with treatment, gallstones can return. Therefore, you may have to be regularly treated for gallstones for a very long time, or even for the rest of your life.</p>
<p>A doctor may use the following types of nonsurgical treatments to remove or break up cholesterol gallstones:</p>
<ul className='common_list'>
    <li><b>Endoscopic retrograde cholangiopancreatography (ERCP)</b> &ndash; Sometimes doctors use ERCP to remove a gallstone that is stuck in the common bile duct.</li>
    <li><b>Oral dissolution therapy</b> &ndash; Ursodiol is a medicines that contain bile acids that can break up gallstones. These medicines work best to break up small cholesterol stones. You may need months or years of treatment to break up all stones.</li>
    <li><b>Shock wave lithotripsy</b> &ndash; A doctor can use shock wave lithotripsy to blast gallstones into small pieces. Doctors use this procedure only rarely, and sometimes along with ursodiol.</li>
</ul>

<h3>Prevention</h3>
<p>While gallstones cannot be completely prevented, certain measures can help lower your overall risk. Preventing gallstones involves maintaining a healthy weight, following a balanced diet, and staying physically active. Additionally, managing underlying health conditions and being mindful of rapid weight loss can also play a role.</p>
<p>You can reduce your risk of gallstones if you:</p>
<ul className='common_list'>
    <li><b>Don&rsquo;t skip meals</b> &ndash; Skipping meals or fasting can increase the risk of gallstones.</li>
    <li><b>Lose weight slowly</b> &ndash; Losing weight too quickly can raise the likelihood of developing gallstones.</li>
    <li><b>Eat more high-fibre foods</b> &ndash; Add more fiber-rich foods to your diet, including fruits, vegetables, and whole grains.</li>
    <li><b>Maintain a healthy weight</b> &ndash; Obesity and being overweight increase the risk of gallstones.</li>
</ul>
</div>

        </div>
    </section>
  )
}
