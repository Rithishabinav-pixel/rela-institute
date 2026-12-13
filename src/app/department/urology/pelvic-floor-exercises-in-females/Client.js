import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'pelvic-floor-exercises-in-females'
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
<h2 className={style.subHeading}>Pelvic Floor Exercises in Females</h2>

{/* page contents here  */}
<h4>What is the pelvic floor and why does it become weak?</h4>
<p>The <Link href="/department/urology/pelvic-floor-exercises-in-females"><b>pelvic floor</b></Link> is a complex layer of muscles and ligaments which stretches like a hammock from the pubic bone at the front of your pelvis to the coccyx at the bottom of your spine</p>
<p>The pelvic floor has several functions:</p>
<ul className='common_list'>
    <li>it supports your pelvic and <b>abdominal organs</b>, especially when you are standing or straining</li>
    <li>it helps the water pipe stay closed when you cough, sneeze or strain</li>
    <li>it is used to control leakage of wind or motions from your lower bowel</li>
    <li>The pelvic floor can be weakened by childbirth, prolonged straining to empty your bowels, lack of exercise and the <b>menopause</b>. It may also simply become weak as a result of ageing. A weak <b>pelvic </b>floor gives you less control so that you may leak when you exercise, lift, cough or sneeze.</li>
</ul>

<h4>How can exercising the pelvic floor muscles help?</h4>
<p>Exercising the pelvic floor muscles can strengthen them so that they provide the support you need. This will improve your bladder control and improve, or even stop, leakage of urine. Like all other muscles in the body, the more you use and exercise them, the stronger they become and stay.</p>

<h4>How do I find the pelvic floor muscles?</h4>
<p>Sit comfortably with your knees slightly apart. Imagine that you are sitting on the toilet to pass urine and try to stop yourself from producing a stream of urine. You need to exercise the same muscles when at rest. Do not try to stop the <b>urinary stream</b> when you are actually passing water because it can cause problems with <b>bladder emptying</b>.</p>
<p>Try to tighten the muscles around your back passage and vagina, by lifting up inside as if you are trying to stop passing urine at the same time. Do not tense your abdomen, squeeze your legs together, tighten your buttocks or hold your breath.</p>

<h4>How do I practise the exercises?</h4>
<p>You need to develop two types of muscle activity, slow and fast.</p>

<h4>Slow contractions</h4>
<p>Do the exercises above and try to hold the pelvic floor tight for up to ten seconds. Rest for four seconds and then repeat the contraction as many times as you can, up to a maximum of ten</p>

<h4>Quick contraction</h4>
<p>Draw the pelvic floor rapidly upwards and hold this for one second. Repeat up to a maximum of ten times. This will protect you against sudden leakage during coughing, laughing or exercise</p>
<p>Aim to do one set of slow contractions followed by one set of fast contractions up to six times a day. Do not over-do it or the muscles will get tired. The exercises can be performed standing, sitting or lying down but you may find it easier at first to do them sitting down.</p>

<h4>Other things that help</h4>
<ul className='common_list'>
    <li>Get into the habit of doing your exercises regularly and linking them to everyday activities e.g. do them after emptying your bladder, while answering the telephone, standing in a queue or whenever you turn on a tap</li>
    <li><b>Use the pelvic floor exercises</b> to prevent leakage before you do anything which might make you leak; this way, your control will gradually improve</li>
    <li>Drink normally &ndash; six to eight cups (two litres) per day &ndash; avoiding caffeine and alcohol if you can</li>
    <li>Avoid going to the toilet <b>&ldquo;just in case&rdquo;</b>; go only when you feel that your bladder is full</li>
    <li>Watch your weight; extra weight puts more strain on your pelvic floor muscles and your bladder Avoid constipation. Straining can put excessive pressure on your bladder and bowels</li>
    <li><b>Pelvic floor exercises</b> take three to six months to produce maximum benefit, but you should continue them for life to prevent problems recurring or worsening.</li>
</ul>

<h3>Pelvic floor exercises in males</h3>

<h4>What is the pelvic floor and why does it become weak?</h4>
<p>The pelvic floor is a complex layer of muscles and ligaments which stretches like a hammock from the pubic bone at the front of your pelvis to the coccyx at the bottom your spine. A man&rsquo;s pelvic floor supports his bladder and bowel. The <b>urethra </b>(waterpipe) and the rectum (back passage) pass through the pelvic floor muscles.</p>
<p>The pelvic floor has several functions:</p>
<ul className='common_list'>
    <li>it supports your pelvic and <b>abdominal organs</b>, especially when you are standing or straining;</li>
    <li>it helps your urethra stay closed when you cough, sneeze or strain; and</li>
    <li>it controls leakage of wind or motions from your lower bowel.</li>
</ul>
<p>The pelvic floor muscles can be weakened by operations on your prostate gland, operations on other organs within the pelvis (e.g. the bowel), damage to the nerves of your pelvic floor muscles (by disease, injury, surgery or radiotherapy), repeated straining to empty your bowels, usually due to constipation, a chronic cough such as a smoker&rsquo;s cough, chronic bronchitis or asthma, being overweight, lack of general fitness and ageing</p>

<h4>How do I contract the pelvic floor muscles?</h4>
<p>Sit comfortably with your knees slightly apart. Imagine that you are sitting on the toilet to pass urine and try to stop yourself from producing a stream of urine. You need to exercise the same muscles when at rest. Do not try to stop the urinary stream when you are actually passing water because it can cause problems with bladder emptying. If your technique is correct, you will feel the base of your penis move upwards slightly towards your tummy.</p>
<p>Try to tighten the same muscles by lifting up inside as if you are trying to stop passing urine at the same time. Do not tense your abdomen, squeeze your legs together, tighten your buttocks or hold your breath.</p>

<h4>How do I practise the exercises?</h4>
<p>You need to develop two types of muscle activity, slow and fast.</p>
<p><b>Slow contractions</b></p>
<p>Do the exercises above and try to hold the pelvic floor tight for up to ten seconds. Rest for four seconds and then repeat the contraction as many times as you can, up to a maximum of ten</p>
<p><b>Quick contraction</b></p>
<p>Draw the pelvic floor rapidly upwards and hold this for one second. Repeat up to a maximum of ten times. This will protect you against sudden leakage during coughing, laughing or exercise</p>
<p>Aim to do one set of slow contractions followed by one set of fast contractions up to six times a day. Do not over-do it or the muscles will get tired. The exercises can be performed standing, sitting or lying down but you may find it easier at first to do them sitting down.</p>

<h4>Other things that help</h4>
<ul className='common_list'>
    <li>Get into the habit of doing your <b>exercises regularly</b> and linking them to everyday activities e.g. do them after emptying your bladder, while answering the telephone, standing in a queue or whenever you turn on a tap</li>
    <li>Use the pelvic floor exercises to prevent leakage before you do anything which might make you leak; this way, your control will gradually improve</li>
    <li>Drink normally &ndash; six to eight cups (two litres) per day &ndash; avoiding caffeine and alcohol if you can</li>
    <li>Avoid going to the toilet &ldquo;just in case&rdquo;; go only when you feel that your bladder is full</li>
    <li>Watch your weight; extra weight puts more strain on your pelvic floor muscles and your <b>bladder Avoid constipation</b>. Straining can put excessive pressure on your bladder and bowels</li>
    <li>Pelvic floor exercises take three to six months to produce maximum benefit, but you should continue them for life to prevent problems recurring or worsening.</li>
</ul>
</div>

        </div>
    </section>
  )
}
