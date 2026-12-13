import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'erectile-dysfunction'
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
<h2 className={style.subHeading}>Erectile Dysfunction</h2>

{/* page contents here  */}
<h3>Difficulties in getting an erection</h3>
<p>Inability to get or sustain an erection sufficient for sexual intercourse is called <b><Link href="/department/urology/erectile-dysfunction">erectile dysfunction</Link></b>. One in ten men will suffer from this and 1 in 3 diabetic men suffer from it.</p>

<h3>How do erections happen?</h3>
<p>A man needs <b>hormones</b>, blood supply, nerves and a desire if he is to achieve an <b>erection</b>. If one or more of these mechanisms fail then the erection will also fail.</p>
<p>When aroused nerve impulses travel from the brain to the penis. This triggers the relaxation of the muscles in the penis which then allows increased blood flow into the tissues. As the penis fills with blood it will enlarge and become erect. As the penis enlarges it compresses the <b>veins inhibiting blood flow</b> out of the penis, thus sustaining the erection. The penis will stay <b>erect until ejaculation</b> or when arousal stops.</p>

<h3>Causes</h3>
<ul className='common_list'>
    <li><b>Hormone imbalance</b> &ndash; A deficiency of male hormones can reduce desire or interest in sexual function</li>
    <li>Nerve damage &ndash; damage to the nerves which cause the erection and reduced sensitivity thus making it increasingly difficult to achieve an <b>erection</b></li>
    <li><b>Disease of the blood vessels</b> &ndash; The blood vessels become narrowed and hardened. This reduces the blood supply to the penis. If the penis does not fill adequately then the veins will not be closed off and blood will leak out of the penis and the erection will not be maintained.</li>
    <li><b>Trauma</b>&ndash; such as injury to the spinal cord</li>
    <li><b>Pelvic surgery</b> Some operations on the prostate (radical prostatectomy, <b>TURP</b>), bladder or bowel may result in some nerve damage leading to impotence</li>
    <li>Drugs like for blood pressure, depression and sedatives have the side effect of causing impotence</li>
    <li>Smoking and alcohol</li>
    <li>Stress, depression, anxiety, relationship problems, embarrassment, guilt and other psychological issues</li>
</ul>
<p>In men with diabetes the most common cause of <b>erectile dysfunction</b> is disease of the blood vessels and/or nerve damage.</p>

<h3>Investigations</h3>
<p><b>Clinical examination</b></p>
<p><b>Blood tests-</b> measurement your lipids (<b>cholesterol</b>), blood sugar (diabetes check) and testosterone levels (hormone check), and measuring your <b>blood pressure.</b></p>
<p><b>Penile doppler ultrasound</b> before and after injection of a medicine in to penis to assess blood flow</p>

<h3>Treatments</h3>
<ul className='common_list'>
    <li><b>General &ndash;</b> Treatment of high cholesterol,diabetic control, blood pressure control and achieving adequate weight</li>
    <li><b>Counselling &ndash;</b> especially if stress, anxiety and marital conflict are contributing to the problem</li>
</ul>

<h3>Medications</h3>
<p>First-line treatment for most patients is now tablets. Three different medications are available at two different doses each. Urologist will advise to try at-least 4 doses of each medication before increasing the dose or trying different medications.</p>
<p><b>Hormone treatment</b> This is offered to those patients who are deficient in male hormones i.e. <b>testosterone</b>. This treatment will not have any effect on those who do not have a hormone imbalance.</p>
<p><b>Self-injection therapy</b> This treatment involves self injecting a drug into the side of the penis each time you want to have an erection. The injection causes the muscle in the penis to relax allowing increased blood flow into the penis.</p>
<p>Injection therapy is very affective for many men but some do find the very thought of self injection unacceptable. If you decide to choose this option then you will be trained in the clinic how to inject yourself.</p>
<p>Injection therapy can be used a maximum of twice a week and never more than once in 24hours. As with all drugs there are side effects. Occasionally the erection does not go down and you may need to come to hospital to have the erection reduced. This is not common.</p>
<p><b>Vacuum erection assistance devices</b> These are a <b>non-invasive method</b> of getting and sustaining an erection. To use this device the penis is inserted into a cylinder, using plenty of lubrication to ensure a good seal at the base of the penis. A small vacuum pump is attached to the other end of the cylinder. The pump creates a vacuum and this causes blood to be drawn into the penis thus causing an erection. A constriction ring is then placed onto the base of the penis to trap the blood in the penis and maintain an erectile state. The cylinder is then removed. The ring can be left in place for up to 30 minutes.</p>
<p><b>Penile implants</b> This involves surgical implantation of 2 rods into each side of the penis. They can be semi-rigid or inflatable and are permanent.</p>
<p>Penile implants are reserved for patients who have tried and failed other medical treatments such as tablets, injections, <b>vacuum devices</b></p>
</div>

        </div>
    </section>
  )
}
