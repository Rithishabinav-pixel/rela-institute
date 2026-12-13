import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'liver-resection'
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
<h2 className={style.subHeading}>Liver Resection (Hepatectomy): Procedure, Recovery, and Care</h2>

{/* page contents here  */}
<p>The surgical removal of a part or whole of the liver is termed <b>liver resection</b> or <b>Hepatectomy</b>. This surgery is performed when a diseased liver is removed from a cadaver or a liver transplant takes place. Liver tissue may also be donated by a living donor through the procedure called partial hepatectomy. Liver resection may be done either through a conventional open procedure or by using very few invasive techniques.</p>

<h3>Who Is A Right Candidate for Liver Resection?</h3>
<p>Patients diagnosed with liver cancer are generally the right candidates for liver resection. They may have a couple of tumours, about 5 cm or less, on the liver, without any blood vessels. Consequently, only a few patients suffering from this disease undergo liver resection.</p>
<p>What patients worry about this procedure is that after undergoing it, they may develop liver failure. This can happen if the rest of the liver isn&apos;t sufficient to give adequate life support.</p>

<h3>The Objective Of Liver Resection</h3>
<p>Liver resection aims to remove the tumour and the surrounding liver tissue entirely. This is usually possible if the tumour size does not exceed three cm and the liver is still functioning well. So, the patient should not suffer from cirrhosis. Considering these guidelines, only very few patients suffering from liver cancer are eligible for liver resection.</p>

<h3>Types</h3>
<p>Liver resection can be either a major or a minor liver resection. A major resection involves the removal of more than three segments. Removal of small portions is a minor resection. Types of surgeries performed are:</p>
<ul className='common_list'>
    <li><b>Major liver resection:</b> Right or left hepatectomy, also called lobectomy, involves removing either the right or left lobe of the liver.</li>
    <li><b>Minor liver resection:</b> Removal of a segment or a part of a segment with a tumour (with a margin around it) is called segmental or wedge resection. Another type of minor liver resection is the left lateral sectionectomy, which removes the outer portion of the left liver lobe.</li>
    <li><b>Multiple liver resections:</b> It is possible that multiple tumours may be resected at the same time. Some tumours may best be treated with ablation. In such a case, your doctor may combine resection with ablation.</li>
    <li><b>Two-stage liver resection:</b> Sometimes, your surgeon may suspect that it might be too dangerous to remove all the tumours in one operation. In such a case, they may do the resection in two stages. In the first operation, a part of the tumour will be removed. Afterwards, your liver is given several weeks to regenerate, ensuring enough healthy tissue remains for the second surgery. The second surgery will remove the remaining tumours.</li>
</ul>

<h3>Is it Possible for the Normal Liver to regenerate?</h3>
<p>A few weeks after the normal liver is surgically removed, the remaining liver can regenerate to its normal size. However, if the patient suffers from cirrhosis, the liver cannot grow back. To know the possibility of surgery, therefore, the doctor should take a benign portion of the liver for biopsy and ascertain if the patient suffers from cirrhosis.</p>

<h3>What Happens Before the Surgery?</h3>
<p>Before liver resection, your doctor will evaluate if surgery is safe and beneficial. This depends on your overall health, whether the liver lesion can be removed, and if the cancer has spread.</p>
<p>Sometimes treatments like chemotherapy, radiation, or interventional radiology are given first to shrink the tumor and make surgery safer.</p>
<p>Your doctor will then decide between a <b>partial hepatectomy</b> (removing part of the liver) or a <b>liver transplant</b>, based on:</p>
<ul className='common_list'>
    <li>Tumor size and location</li>
    <li>Health of the liver</li>
    <li>Amount of liver that will remain</li>
    <li>Transplant eligibility</li>
</ul>
<p>To plan the surgery, you may need tests such as:</p>
<ul className='common_list'>
    <li>CT scan or MRI</li>
    <li>Liver function blood tests</li>
    <li>Liver biopsy</li>
</ul>
<p>These steps ensure a treatment plan that is safe, effective, and customized to your needs.</p>

<h3>Recovery and Outlook</h3>
<p>Recovery after liver resection surgery involves a hospital stay of a few days to a week, with recovery at home requiring gradual reintroduction of activity, avoiding heavy lifting for at least six weeks, and resuming a <Link href="/articles/importance-of-a-balanced-diet/">balanced diet</Link>. The liver can regenerate significantly, often returning to near its original size within a year.</p>

<h4>In-Hospital Recovery</h4>
<ul className='common_list'>
    <li><b>Hospital Stay:</b> You can expect to be in the hospital for a few days to a week, depending on the complexity of the procedure.</li>
    <li><b>Intensive Care:</b> In complicated cases, patients may require one to two days of careful observation in the intensive care unit (ICU).</li>
    <li><b>Tubes and Drains:</b> You&apos;ll likely have tubes for fluid drainage, stomach decompression, and nourishment.</li>
    <li><b>Monitoring:</b> The healthcare team will closely monitor vital signs, fluid balance, blood glucose, and for any signs of complications.</li>
</ul>

<h4>Recovery at Home</h4>
<ul className='common_list'>
    <li><b>Rest and Movement:</b> Ensure you rest well, but include gentle activities such as short walks around your home to aid recovery.</li>
    <li><b>Incision Care:</b> Make sure to keep the incision area clean and dry. Avoid baths or swimming until it&apos;s fully healed, usually around 14 days.</li>
    <li><b>Activity Restrictions:</b> You should avoid lifting anything heavier than 10 lbs for at least six weeks.</li>
    <li><b>Diet:</b> Aim for a nutritious, well-balanced diet with ample protein to promote recovery. You might have to eat smaller meals more often.</li>
    <li><b>Alcohol:</b> Avoid alcohol until after your outpatient follow-up appointment, typically around six weeks post-surgery.</li>
</ul>

<h3>Side Effects of Liver Resection</h3>
<p>Liver resection can lead to various side effects and complications, both during and after the surgery. The effects may vary from mild and short-term to serious and potentially life-threatening. Some common side effects include pain, fatigue, and gastrointestinal issues like <Link href="/articles/nausea-causes-symptoms-treatment-prevention/">nausea</Link>, vomiting, <Link href="/articles/diarrhoea-causes-symptoms-treatment-prevention/">diarrhoea</Link>, or constipation. More serious complications can include bleeding, infection, bile leakage, blood clots, and, in rare cases, liver failure.</p>

<h3>When Is Liver Resection Not Recommended?</h3>
<p>Liver resection is not recommended when the cancer has spread to other parts of the body, when the patient&apos;s general health is too poor for major surgery, or if the patient has advanced liver cirrhosis that prevents the liver from functioning adequately after surgery. Key indicators for excluding a patient from surgery include distant metastasis, insufficient future liver remnant volume, advanced cirrhosis, and the presence of significant complications such as ascites or uncontrolled portal hypertension.</p>

<h3>What to Expect After the Surgery?</h3>
<p>After you recover in a post-anaesthesia unit, you will be moved to an in-patient room. If you have had a complex surgical case, you may need to stay in intensive care for one or two days following the surgery. Various tubes will drain fluids, decompress your stomach, and give you nourishment. The ICU team will carefully track your fluid and electrolyte levels, blood sugar, and blood loss, addressing any irregularities that arise. Even if you are stable, you will recover in the hospital for up to a week. You can gradually resume eating solid food and begin to move around when the tubes are removed. You will be on pain medication as you recover. Once discharged, you should see your surgeon again in two weeks to review your final pathology results and discuss your recovery.</p>

<h3>When Can I Return to Normal Activities?</h3>
<p>On the day after your surgery, you will be helped to sit up and move into a chair. By the second day, most patients can walk short distances around the ward. The physiotherapist will assist you in moving around and give you some simple exercises that will help. The sooner you mobilise, the easier it is to get moving. Once you leave the hospital, you may resume normal physical and sexual activities as you feel ready, but avoid heavy lifting and intense exercise for at least six weeks. You may feel tired after surgery, which is normal. Take rest, two or three times a day, and try to get a good night&apos;s sleep.</p>

<h3>Will I Need Chemotherapy Afterwards?</h3>
<p>This will depend on the reason for the liver resection and the results of the surgery. Chemotherapy is given prior to and after liver resection for patients with colorectal (bowel) cancer. An oncologist (medical cancer specialist) will look at your case and advise on this.</p>
</div>

        </div>
    </section>
  )
}
