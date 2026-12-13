import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'urine-leakage-on-coughing-or-sneezing-in-females'
const PAGE_NAME = 'Urology'

export default function Client() {
  return (
    <section className={`common_section ${style.treatmentPage}`}>
        <div className={`container section_container ${style.container}`}>
            <TreatmentSidebar
                mode="links"
                items={treatmentLinks}
                deptSlug="urology"
                currentSlug={CURRENT_SLUG}
                title="Treatments & Procedures"
            />

<div className={style.content}>

{/* back to main department CTA  */}
<BackToDepartmentCTA pageName={PAGE_NAME} link="/department/urology" />


{/* page heading here  */}
<h1 className={style.pageHeading}>Department of Urology</h1>

{/* sub heading here  */}
<h2 className={style.subHeading}>Urine Leakage On Coughing Or Sneezing In Females</h2>

{/* page contents here  */}
<p>It is the complaint of involuntary <b>leakage of urine</b> during coughing or sneezing or any other strain like lifting weight. Stress incontinence is usually the result of the weakening of or damage to the muscles used to prevent urination, such as the pelvic floor muscles and the <b><Link href="/department/urology/urine-leakage-on-coughing-or-sneezing-in-females">urethral sphincter.</Link></b></p>
<p>Occasionally patient will have frequency of <b>urination</b> and urgency only but the stress leak will be detected by the urologist or gynaecologist on examination. Unless associated stress leak is treated, urgency or urge leakage may not be cured.</p>
<p>These problems may be caused by damage during childbirth, increased pressure on your tummy &ndash; for example, because you are pregnant or obese, <b>damage to the bladder</b> or nearby area during surgery &ndash; such as the removal of the womb (hysterectomy) in women, or removal of the prostate gland in men, neurological conditions &ndash; that affect the brain and spinal cord, such as Parkinson&rsquo;s disease or multiple sclerosis and certain connective <b>tissue disorders</b> and certain medications.</p>

<h3>What are the tests required?</h3>
<p>This usually include physical examination by the <b>urologist</b>, urine routine examination to rule out infection, ultrasound of urinary tract and residual urine measurement, <b>cystoscopy</b> and urodynamic tests. Based on these tests appropriate treatment is advised.</p>

<h3>What are the treatment options?</h3>
<p><b>Lifestyle changes</b> &ndash; such as losing weight and cutting down on caffeine, altering how much fluid you drink a day and alcohol</p>
<p><b>Pelvic floor exercises</b> &ndash; exercising your pelvic floor muscles by squeezing them, taught by a <b>specialist</b>. Click here for more information on pelvic floor exercises.</p>

<h3>Surgical management</h3>
<p><b>Surgical treatments for stress incontinence</b>, such as sling procedures, are used to reduce pressure on the bladder or strengthen the muscles that control urination.</p>
<p><b>Medications:</b> The results are poor from medications and most patients discontinue medications and hence it is not advised.</p>

<h3>Mid urethral tapes</h3>
<p>Tape is a thin strip of surgical mesh inserted through cuts (incisions) inside the vagina and groin or lower abdomen, and threading the tape behind the tube that carries urine out of the body (urethra).</p>
<p>The sling can be made of:</p>
<ul className='common_list'>
    <li>Tissue taken from another part of your body (autologous sling) &ndash; from thigh or abd wall.</li>
    <li><b>Polypropelene meshes</b> &ndash; These can be fitted from thigh to thigh (TOT or TVT-O), or from lower abdomen (TVT)</li>
</ul>
<p>The most commonly reported problem associated with the use of slings is difficulty emptying the bladder fully when going to the toilet &ndash; if this happens then the sling may need to be cut by another operation.</p>
<p>A small number of women who have the procedure also find they develop urge incontinence afterwards.</p>

<h3>Colposuspension</h3>
<p><b>Colposuspension</b> involves making an incision in your lower abdomen, lifting up the neck of your bladder, and stitching it in this lifted position. This can be done either by open operation- open colposuspension, where surgery is carried out through a large incision or by <b>laparoscopic (keyhole) colposuspension</b> &ndash; where surgery is carried out through one or more small incisions using small surgical instruments</p>
<p>Problems that can occur after colposuspension include difficulty emptying the bladder fully when going to the toilet, recurrent urinary tract infections (UTIs), and discomfort during sex.</p>

<h3>Artificial urinary sphincter</h3>
<p>I sever cases or if you have had previous surgery for <b>stress incontinence</b>, it may be suggested that you have an artificial urinary sphincter fitted to relieve your incontinence.</p>
<p>This tends to be used more often as a treatment for men with stress incontinence and is only rarely used in women.</p>
<p>An artificial sphincter consists of 3 parts:</p>
<p>A circular cuff that is placed around the <b>urethra</b> &ndash; this can be filled with fluid when necessary to compress the urethra and prevent urine passing through it</p>
<p>A small pump placed in the scrotum (when used in men) that contains the mechanism for controlling the flow of fluid to and from the cuff</p>
<p>A small fluid-filled reservoir in the abdomen &ndash; the fluid passes between this reservoir and the cuff as the device is activated and deactivated</p>
<p>The procedure to fit an artificial urinary sphincter often causes short-term bleeding and a burning sensation when you pass urine. In the long term, it&rsquo;s not uncommon for the device to eventually stop working, in which case further surgery may be needed to remove it.</p>

<h3>Preventing urinary incontinence</h3>
<p>It&rsquo;s not always possible to prevent urinary incontinence, but there are some steps you can take that may help reduce the chance of it developing.</p>
<p><b>These include:</b></p>
<ul className='common_list'>
    <li><b>controlling your weight</b></li>
    <li>keeping fit &ndash; in particular, ensuring that your pelvic floor muscles are strong</li>
    <li>cut down on alcohol and drinks containing caffeine, such as tea, coffee and cola.</li>
    <li>If you have to urinate frequently during the night (nocturia), try drinking less in the hours before you go to bed. However, make sure you still drink enough fluids during the day.</li>
    <li><b>Pelvic floor exercises</b> &ndash; Being pregnant and giving birth can weaken the muscles that control the flow of urine from your bladder. If you&rsquo;re pregnant, strengthening your pelvic floor muscles may help prevent urinary incontinence in the future. Hence start practicing it immediately after child birth.</li>
</ul>
</div>

        </div>
    </section>
  )
}
