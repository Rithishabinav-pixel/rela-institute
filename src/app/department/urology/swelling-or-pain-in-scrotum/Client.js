import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'swelling-or-pain-in-scrotum'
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
<h2 className={style.subHeading}>Swelling or Pain in Scrotum</h2>

{/* page contents here  */}
<p><b><Link href="/department/urology/swelling-or-pain-in-scrotum">Swelling or pain</Link></b> in the scrotum is one of the common reasons why patients see an <b>urologist</b>. Many times, it may coexist</p>

<h3>Causes</h3>
<p><b>Causes of painless scrotal swelling</b></p>
<ul className='common_list'>
    <li>Hernias</li>
    <li>Hydroceles</li>
    <li>Varicoceles</li>
    <li>Other causes</li>
    <li>Idiopathic scrotal edema in children</li>
    <li><b>Testicular Cancer</b></li>
    <li><b>Congestive Heart Failure (CHF) </b>or liver failure</li>
    <li>A cyst in the epididymis (spermatocele)</li>
    <li>A collection of blood in the scrotum (hematocele)</li>
</ul>
<p><b>Causes of painful scrotal swelling</b></p>
<ul className='common_list'>
    <li><b>Testicular torsion</b></li>
    <li>Epididymitis and orchitis including mumps</li>
    <li>Injuries</li>
    <li>Allergic reactions</li>
    <li>Insect bites</li>
    <li>Henoch -Sch&ouml;nlein purpura</li>
</ul>

<h3>Hydrocele- A collection of fluid in the scrotum</h3>
<p>A <b>hydrocele </b>is a disorder in which fluid collects between layers of tissue that surround the testis.</p>
<p><b>Hydrocele </b>is common in newborns and usually disappears without <b>treatment </b>by age 1. Older boys and adult men can develop a hydrocele due to <b>inflammation or injury</b> within the scrotum.</p>
<p>A <b>hydrocele </b>usually isn&rsquo;t painful or harmful and might not need any treatment. But if you have scrotal swelling, see your doctor to rule out other causes.</p>
<p>Hydrocele and inguinal hernia are the most common causes among boys. Up to 20% of men have a varicocele, which can cause infertility.</p>

<h3>Hernia</h3>
<p>An<b> inguinal hernia</b> occurs when tissue, such as part of the intestine or fat called omentum, protrudes through a weak spot in the abdominal muscles. The resulting bulge can be painful, especially when you cough, bend over or lift a heavy object. If it happens in the groin region it is called <b>inguinalhernia</b>.</p>

<h3>Varicocele &ndash; Widening of the veins that carry blood from a testis</h3>
<p>A <b>varicoceleis </b>an enlargement of the veins within the loose bag of skin that holds your testicles (scrotum). A <b>varicocele </b>is similar to a varicose vein you might see in your leg. If left untreated it can cause pain and gradual decrease in the sperm count.</p>

<h3>Testicular torsion</h3>
<p>This is a medical emergency and needs to be dealt with as soon as possible. <b>Testicular torsion</b> occurs when a testicle rotates, twisting the spermatic cord that brings blood to the scrotum. The reduced blood flow causes sudden and often severe pain and swelling.</p>
<p><b>Testicular torsion </b>should be suspected in case of acute pain In the testicle of males below 35 years but can occur in any age group and even in newborn babies.</p>
<p>Testicular torsion usually requires emergency surgery. If treated quickly, the testicle can usually be saved. But when blood flow has been cut off for too long, a testicle might become so badly damaged that it has to be removed.</p>

<h3>Testicular tumour</h3>
<p><b>Testicular cancer</b> occurs in the testicles (testes), which are located inside the scrotum, a loose bag of skin underneath the penis. The testicles produce male sex hormones and sperm for <b>reproduction</b>.</p>
<p>Compared with other types of cancer, testicular cancer is rare. But testicular cancer is the most <b>common cancer in males</b> between the ages of 15 and 35.</p>
<p>Testicular cancer is highly treatable, even when cancer has spread beyond the testicle. Depending on the type and stage of <b>testicular cancer</b>, you may receive one of several treatments, or a combination</p>

<h3>Investigations</h3>
<p>Sometimes the doctor can determine the cause of the swelling based on the symptoms and the results of the physical examination. If the symptoms and physical examination do not reveal the cause, testing is usually needed. Often the first test is <b>ultrasonography</b>. <b>Ultrasonography </b>is done when</p>
<ul className='common_list'>
    <li>Doctors are unsure of the diagnosis</li>
    <li>Doctors detect a hydrocele during the examination (ultrasonography may show the source of the fluid)</li>
    <li>Transillumination does not show fluid in the area of swelling</li>
</ul>
<p>Depending on the results of <b>ultrasonography</b>, further testing may be done for cancer of a testis. Testing for testicular cancer includes blood tests and sometimes computed <b>tomography </b>(CT) of the abdomen, pelvis, and chest.</p>

<h3>Treatment</h3>
<p>The best way to treat scrotal swelling is to treat the cause of the swelling. Treatment is not always needed.</p>

<h3>When is the Right Time to See a Urologist?</h3>
<p>It&rsquo;s advisable to consult a urologist if you experience any persistent or concerning symptoms related to your urinary tract or reproductive organs. Common reasons to see a urologist include urinary tract infections, kidney stones, blood in the urine, urinary incontinence, erectile dysfunction, infertility, and any unexplained pain in the lower abdomen or groin. If you have a family history of urological conditions or are at an age where certain issues become more common (such as prostate problems in men as they age), it&rsquo;s a good idea to establish regular check-ups with a urologist.</p>

<h3>What are Some Diagnostic Tests Recommended by Urologists?</h3>
<p>Urologists use a variety of diagnostic tests to assess and diagnose urological conditions. These tests may include urine analysis, blood tests, imaging studies (such as ultrasound, CT scans, and MRIs), cystoscopy (using a thin tube with a camera to examine the bladder and urethra), urodynamic tests (to assess bladder function), and prostate-specific antigen (PSA) testing for prostate cancer screening.</p>

<h3>What is the Difference Between Urology and Nephrology?</h3>
<p>Urology and nephrology are both medical specialities that deal with the urinary system, but they focus on different aspects. Urology primarily deals with the entire urinary system, including the kidneys, bladder, ureters, and urethra, as well as male reproductive organs. Nephrology, on the other hand, specifically focuses on the kidneys and their function, including the diagnosis and treatment of kidney diseases like chronic kidney disease, kidney infections, and kidney failure.</p>
</div>

        </div>
    </section>
  )
}
