import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'combined-liver-and-kidney-transplantation'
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
<h2 className={style.subHeading}>Combined Liver and Kidney Transplantation</h2>

{/* page contents here  */}
<p>Occasionally, a patient may need transplantation of both the liver and the kidneys. This can be because the patient has both liver and kidney failure, or occasionally when the liver problem is causing the kidneys to fail (as in hyperoxaluria).</p>
<p>At RILDT, we conduct <b><Link href="/department/institute-of-liver-disease-transplantation/combined-liver-and-kidney-transplantation">liver and kidney transplantation</Link></b> combined, and it is challenging as it involves carrying out two major operations on a sick patient simultaneously and needs management by a multidisciplinary team of liver and kidney transplant surgeons, liver and kidney physicians, dialysis teams and intensive care specialists. We have successfully carried out the country&rsquo;s largest number of combined liver and kidney transplantations. Our patients include those who have received a liver and a kidney from a deceased donor and patients who have received a part of the liver and a kidney from their close family members.</p>
<p>Combined liver and kidney transplantation is a complex procedure meant for patients who cannot recover with a single-organ transplant. When both the liver and kidneys are severely damaged, CLKT provides a life-saving solution, giving patients the chance for long-term recovery and a better quality of life.</p>

<h3>Who Needs a Combined Liver and Kidney Transplant?</h3>
<p>A combined transplant is considered when both organs are failing irreversibly, or when treating just one of them would not be enough to restore overall health. This often includes:</p>

<h4>1. Advanced Liver Disease with Permanent Kidney Damage</h4>
<p>Chronic liver conditions such as <Link href="/department/institute-of-liver-disease-transplantation/liver-cirrhosis">cirrhosis</Link> can place enormous strain on the kidneys. Over time, this may progress to severe kidney dysfunction that cannot recover on its own.</p>

<h4>2. Genetic or Metabolic Disorders</h4>
<p>Some inherited diseases damage both the liver and kidneys simultaneously. Replacing both organs at once can effectively treat the underlying condition and prevent recurrence.</p>

<h4>3. Cases Where a Single-Organ Transplant Would Fail</h4>
<p>If a patient received only a liver transplant but their kidneys were too damaged to recover, or vice versa, they could face complications shortly after surgery. CLKT helps avoid this scenario by treating both issues at once.</p>

<h4>4. Severe Kidney Failure Caused by Long-Term Liver Dysfunction</h4>
<p>Certain liver-related conditions can lead to renal failure that does not reverse even after correcting the liver problem. In these cases, a combined procedure offers the safest long-term outcome.</p>

<h3>Complications</h3>
<p>Because CLKT involves two major organs, the procedure is more complex than a standard transplant. Some of the key challenges include:</p>

<h4>1. Longer and More Demanding Surgery</h4>
<p>The operation requires replacing two organs in a single session. This increases surgical time, anesthesia exposure, and the overall demands on the patient&rsquo;s body.</p>

<h4>2. Higher Risk of Bleeding and Clotting Issues</h4>
<p>Both liver and kidney failure affect how the body manages bleeding and clotting. During surgery, medical teams must closely manage blood loss and the patient&rsquo;s coagulation status.</p>

<h4>3. Increased Infection Risk</h4>
<p>With two transplanted organs and strong immunosuppressive medications, patients are more vulnerable to infections during recovery.</p>

<h4>4. Potential for Graft Dysfunction</h4>
<p>Either the liver or kidney graft may not function immediately, requiring intensive monitoring and medical support in the early days after surgery.</p>

<h4>5. Complex Post-Operative Care</h4>
<p>Patients need round-the-clock supervision to balance fluids, stabilize blood pressure, support the newly functioning organs, and prevent rejection.</p>
<p>Despite its challenges, outcomes for carefully chosen patients keep improving thanks to better surgical methods, advanced intensive care, and improved immunosuppressive therapies.</p>

<h3>Procedure for Combined Liver and Kidney Transplant</h3>
<p>Although each transplant centre may have its own protocols, the CLKT process generally follows a well-coordinated structure.</p>

<h4>1. Extensive Pre-Transplant Evaluation</h4>
<p>Patients undergo a detailed assessment to determine surgical fitness, identify the cause of organ failure, and ensure both organs are needed. This includes imaging, blood tests, heart evaluation, and overall health review.</p>

<h4>2. Donor Organ Allocation</h4>
<p>Most CLKTs use organs from the same donor. This offers better compatibility and reduces the risk of rejection, making recovery smoother and safer.</p>

<h4>3. Transplant Surgery &ndash; Liver First, Kidney Second</h4>
<p>The operation usually begins with the liver:</p>
<ul className='common_list'>
    <li>Surgeons remove the diseased liver and implant the donor liver.</li>
    <li>Blood vessels and bile ducts are connected.</li>
    <li>Once the liver is stable and functioning, surgeons proceed with the kidney transplant.</li>
</ul>
<p>The kidney transplant involves connecting the donor kidney&rsquo;s blood vessels and ureter, then restoring blood flow. Surgeons often check for early urine production as a sign of healthy kidney function.</p>

<h4>4. Critical Care After Surgery</h4>
<p>Following surgery, patients spend several days in intensive care. Medical teams monitor:</p>
<ul className='common_list'>
    <li>Liver performance</li>
    <li>Kidney output</li>
    <li>Fluid and electrolyte balance</li>
    <li>Signs of rejection</li>
    <li>Infection risks</li>
</ul>
<p>Immunosuppressive medications begin immediately and continue lifelong.</p>

<h4>5. Long-Term Follow-Up</h4>
<p>After discharge, ongoing monitoring is essential. Patients must attend regular checkups, maintain medication schedules, and follow dietary and lifestyle guidance to protect both transplanted organs.</p>
</div>

        </div>
    </section>
  )
}
