import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'circumcision'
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
<h2 className={style.subHeading}>Circumcision</h2>

{/* page contents here  */}
<p>A <b><Link href="/department/urology/circumcision">circumcision</Link> </b>is an operation to cut away the foreskin of the <b>penis</b>. The foreskin is the sleeve of loose skin that covers the end (head) of the <b>penis</b>.</p>
<p>A circumcision may relieve problems such as a tight foreskin that:</p>
<ul className='common_list'>
    <li>is causing problems with passing urine and/or causing infections</li>
    <li>is causing pain during sexual intercourse.</li>
</ul>

<h3>What is Circumcision Surgery?</h3>
<p>Circumcision surgery is a surgical process that involves cutting off the foreskin from the head of the penis. In some cultures, it is a popular thing and can even be medically or religiously influenced. Urologists or pediatric surgeons perform the surgery, which is done on infants, children, or adults. It is important to talk to a health care provider about what can be expected from circumcision in terms of possible benefits, risks, and reasons.</p>

<h3>What are the benefits for circumcision?</h3>
<p>The surgical cutting off of the foreskin from the tip of the penis was a very disputable matter even hundreds of years ago. The supporters of this practice as well as the medics have listed numerous benefits attached to it. It should be noted, however, that people&rsquo;s experiences and medical advice may differ, so it is best to seek medical advice. Here are some of the commonly discussed benefits of circumcision:</p>
<ul className='common_list'>
    <li>Hygiene: The hygienic reasons behind circumcision also include smegma removal, as it&rsquo;s the combination of dead skin cells and body fluids.</li>
    <li>Reduced Risk of Infections: Circumcising lowers infancy urinary tract infections. Also, it decreases the possibility of adults acquiring STIs such as HIV/AIDS, herpes, and syphilis. Therefore, condoms remain crucial in STIs&rsquo; prevention.</li>
    <li>Lower Risk of Penile Cancer: Circumcision may lower the risk of penile cancer- some studies indicate this.</li>
    <li>Decreased Risk of Phimosis: Phimosis may be prevented by doing circumcision because of overly tight skin around the tip of the penis.</li>
    <li>Improved Sexual Function: There is an increase in sensitivity and ease of getting excited after circumcision in some men, but not all.</li>
    <li>Cultural and Religious Reasons: Circumcision is an important rite or custom in most of the cultures and faiths around the globe.</li>
</ul>
<p>Besides, circumcision is a contentious procedure accompanied by pain, bleeding, infection, and undesirable aesthetic effects. Circumcision should depend on the health considerations of a person, his culture, and his consultation with health providers. Thus, taking into consideration the advantages and disadvantages should be done before deciding on a circumcision.</p>

<h3>Risks and complications</h3>
<ul className='common_list'>
    <li>Heavy bleeding during or after the operation &ndash; this can cause bruising which may go away by itself or you may need another operation to drain the blood away</li>
    <li>An infection at the operation site.</li>
    <li><b>Scarring and narrowing </b>at the opening of the tip of the penis.</li>
    <li>Dissatisfaction with the appearance of the circumcised penis</li>
    <li>With the removal of your foreskin, the end of the penis feels different. You may have less sensitivity at the tip of the penis.</li>
</ul>

<h3>Before procedure</h3>
<p>It is important that you stop smoking for at least 24 hours before your operation to reduce the <b>risk of chest problems</b>. Smoking can also delay wound healing because it reduces the amount of oxygen that goes to the tissues.</p>
<p>If you are taking any blood thinning medications like aspirin, clopidrogel, warfarin,dabigetron etc, please inform the urologist.</p>

<h3>During the operation</h3>
<p>Your operation takes about 20 to 30 minutes plus time You should be able to go home on the same day, although your doctor will confirm this with you at your consultation.</p>
<p>A circumcision can be performed under local anaesthetic or general anaesthetic.</p>
<p>Local <b>anaesthetic </b>injection &lsquo;freezes&rsquo; a specific area of your body so it is pain free. This will make your penis numb and pain free for eight to 10 hours after the operation.</p>
<p>In <b>spinal anaesthesia</b>, an injection is given into your back and you will not be able to feel anything below your waist.</p>
<p>In <b>general anaesthetic</b>, which puts you to sleep for the entire procedure.</p>

<h3>After the operation</h3>
<p>You can expect some discomfort after the <b>anaesthetic </b>wears off and we will give you pain relief for this. It is important that you take this medicine on a regular basis for the first few days</p>
<p>You might feel dizzy and tired when you go home after the operation if you have had a general anaesthetic. Please rest for the remainder of the day and the following day to help you recover from the general anaesthetic. It will take 24 to 48 hours to wear off completely but you do not need to stay in bed for the whole of this period. Gently moving around your home will help your <b>blood circulation</b> and help to prevent blood clots.</p>
<p>You may also have:</p>
<ul className='common_list'>
    <li><b>Swelling &ndash;</b> you can expect a little swelling and bruising at the wound site. There may also be a bit of oozing yellow coloured fluid. This is normal and nothing to worry about, although it may take about three to four weeks for your wound to heal completely.</li>
    <li><b>Stitches &ndash;</b> these will dissolve or fall out on their own about 14 to 21 days after the operation. Some of the last pieces may take four to six weeks to dissolve or disappear. They do not need to be removed.</li>
    <li><b>Wound dressing &ndash;</b> as per doctors&rsquo; instructions</li>
    <li>It is possible you may have some bleeding from the foreskin, although this is unusual. If bleeding does occur, use a clean cloth and press firmly on the area that is bleeding for 15 minutes. If the bleeding does not stop after 15 minutes you will need to see the <b>urologist</b>.</li>
    <li><b>Glans sensitivity &ndash;</b> the glans (head of your penis) will feel extra sensitive for the first two weeks after the operation. This will then settle down and over time you will notice that the glans becomes less sensitive than it was before the operation.</li>
    <li><b>Wound appearance &ndash;</b> in the initial six weeks after the operation, the head of the penis and the skin around the wound site may appear swollen but this will settle down and by six months post-operation will have returned to normal.</li>
    <li><b>Sexual activity &ndash;</b> you should refrain from all sexual activity for four weeks after the operation.</li>
</ul>
<p>Every patient reacts differently to anaesthetic and there is no definite rule as to when you should return to work. Most people take a week off work, although this will depend on your recovery and the type of work that you do. If you work in an office, you should take at least two to three days off after your operation. If your job involves manual labour, please do not work for a week after your operation. Have some rest to help you to heal and to let the anaesthetic wear off properly. Please do not return to work until you feel ready to do so.</p>
<p>It is important to keep your wound clean and dry &ndash; pat the wound gently when drying. Do not put creams or ointments on your penis until it has fully healed. This will help prevent any delay in the healing of your wound. Sometimes the head of the penis can be dry &ndash; you could use a small amount of Vaseline to keep it moisturised.</p>
<p>You can have a bath or shower as often as you wish, from the day after your procedure. You might feel dizzy at first, following the anaesthetic, so please have an adult around to help you if needed and keep the bathroom door unlocked.</p>
<p>Contact the <b>urologist </b>again you have:</p>
<ul className='common_list'>
    <li>excessive pain</li>
    <li>persistent bleeding</li>
    <li>a high temperature (38&deg;C/100.4F or above)</li>
    <li>difficulty passing urine</li>
    <li>redness, inflammation and pain at the wound site</li>
    <li>a large amount of swelling</li>
    <li>an abnormal colour at or around your wound site</li>
    <li>pus coming from your wound</li>
</ul>
</div>

        </div>
    </section>
  )
}
