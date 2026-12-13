import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'urge-urine-leakage-unable-to-get-to-toilet-on-time'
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
<h2 className={style.subHeading}>Urge Urine Leakage - Unable To Get To Toilet On Time</h2>

{/* page contents here  */}
<p>It is the complaint of involuntary leakage of <b>urine accompanied</b> by or immediately preceded by urgency. Urge incontinence is usually the result of overactivity of the muscles of the bladder (detrusor muscles), which control the bladder.</p>

<h4>Causes</h4>
<p>Causes include drinking too much alcohol or caffeine, poor fluid intake &ndash; this can cause strong, concentrated urine to collect in your <b>bladder</b>, which can irritate the bladder, constipation, conditions affecting the lower urinary tract (urethra and bladder) &ndash; such as urinary tract infections (UTIs) or tumours in the bladder, neurological conditions like <b>Parkinson&rsquo;s and certain medications.</b></p>

<h4>Diagnosis</h4>
<p>This usually include physical examination by the urologist, <b>urine routine examination</b> to rule out infection, ultrasound of urinary tract and residual urine measurement, cystoscopy and urodynamic tests. Based on these tests appropriate treatment is advised.</p>

<h3>Treatment</h3>

<h4>General</h4>
<ul className='common_list'>
    <li>Lifestyle changes &ndash; such as losing weight and cutting down on caffeine, altering how much fluid you drink a day and alcohol</li>
    <li><b>Pelvic floor exercises</b> &ndash; exercising your pelvic floor muscles by squeezing them, taught by a <b>specialist</b>. For more information click here</li>
    <li>Bladder training &ndash; where you learn ways to wait longer between needing to urinate and passing urine. The course will usually last for at least six weeks.</li>
</ul>

<h4>Medication for urge incontinence</h4>
<p>Medication may be recommended if you&rsquo;re still unable to manage your symptoms. There are two main categories of medicines</p>
<ul className='common_list'>
    <li><b>Antimuscarinics</b> such as solifenacin, oxybutynin<br/>Possible side effects of <b>antimuscarinics</b> include dry mouth, constipation, blurred vision, tiredness etc.</li>
    <li>Mirabegron<br/>Possible side effects of include <b>urinary tract infections (UTIs)</b>, a fast or irregular heartbeat, suddenly noticeable heartbeats (palpitations), a rash, itching etc</li>
</ul>

<h3>Surgical treatments</h3>

<h4>Botulinum toxin A injections</h4>
<p><b>Botulinum toxin A (Botox)</b> can be injected into the sides of your bladder and it helps by relaxing your bladder. This effect can last for several months and the injections can be repeated if they help.</p>
<p>Occasionally you may find it difficult to fully empty your bladder in which case you&rsquo;ll need to be taught how to insert a thin, flexible tube called a catheter into your urethra to drain the urine from your bladder.</p>

<h4>Augmentation cystoplasty</h4>
<p>In rare cases, a procedure known as <b><Link href="/department/urology/urge-urine-leakage-unable-to-get-to-toilet-on-time">augmentation cystoplasty</Link></b> may be recommended to treat urge incontinence. This procedure involves making your bladder bigger by adding a piece of tissue from your intestine into the bladder wall.</p>
<p>After the procedure, you may not be able to pass urine normally and may need to use a catheter. Because of this, <b>augmentation cystoplasty</b> will only be considered if you&rsquo;re willing to use a catheter.</p>
<p>The difficulties passing urine can also mean that people who have augmentation cystoplasty can experience recurrent urinary tract infections.</p>

<h4>Urinary diversion</h4>
<p>Urinary diversion is a procedure where the tubes that lead from your kidneys to your bladder (ureters) are redirected to the outside of your body. The urine is then collected directly without it flowing into your bladder.</p>
<p>Urinary diversion should only be carried out if other treatments have been unsuccessful or are not suitable.</p>
<p>It can cause a number of complications, such as a bladder infection, and sometimes further surgery is needed to correct any problems that occur.</p>

<h4>Sacral nerve stimulation or sacral neuromodulation</h4>
<p>The sacral nerves are located at the bottom of your back. They carry signals from your brain to some of the muscles used when you go to the toilet, such as the detrusor muscle that surrounds the bladder.</p>
<p>During this operation, a device is inserted near one of your sacral nerves, usually in one of your buttocks. An electrical current is sent from this device into the sacral nerve.</p>
<p>Sacral nerve stimulation can be painful and uncomfortable, but some people report a substantial improvement in their symptoms or the end of their <b>incontinence completely.</b></p>

<h4>Posterior tibial nerve stimulation</h4>
<p>Your posterior tibial nerve runs down your leg to your ankle. It contains nerve fibres that start from the same place as nerves that run to your bladder and pelvic floor.</p>
<p>During the procedure, a very thin needle is inserted through the skin of your ankle and a mild electric current is sent through it, causing a tingling feeling and your foot to move.</p>
<p>You may need 12 sessions of stimulation, each lasting around half an hour, one week apart.</p>
<p>Tibial nerve stimulation is only recommended in a few cases where urge incontinence hasn&rsquo;t improved with medication and you don&rsquo;t want to have botulinum toxin A injections or sacral nerve stimulation.</p>

<h4>Clean intermittent catheterisation</h4>
<p><b>Clean intermittent catheterisation (CIC)</b> is a technique that can be used to empty the bladder at regular intervals and so reduce overflow incontinence, also known as chronic urinary retention or after surgeries like augmentation cystoplasty, botox injections etc.</p>
<p>For more information click here.</p>

<h4>Indwelling catheterisation</h4>
<p>This is a catheter inserted in the same way as for <b>CIC</b>, but left in place. A bag is attached to the end of the catheter to collect the urine.</p>

<h4>Preventing urinary incontinence</h4>
<p>It&rsquo;s not always possible to prevent urinary incontinence, but there are some steps you can take that may help reduce the chance of it developing. These include:</p>
<ul className='common_list'>
    <li>controlling your weight</li>
    <li>keeping fit &ndash; in particular, ensuring that your pelvic floor muscles are strong</li>
    <li>cut down on alcohol and drinks containing caffeine, such as tea, coffee and cola.</li>
    <li>If you have to urinate frequently during the night (nocturia), try drinking less in the hours before you go to bed. However, make sure you still drink enough fluids during the day.</li>
    <li>Pelvic floor exercises &ndash; this will help with your urgeny and urge incontinence as well. For more information, click here</li>
</ul>
</div>

        </div>
    </section>
  )
}
