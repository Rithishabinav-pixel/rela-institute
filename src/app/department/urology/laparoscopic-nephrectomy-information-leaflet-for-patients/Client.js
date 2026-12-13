import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'laparoscopic-nephrectomy-information-leaflet-for-patients'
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
<h2 className={style.subHeading}>Laparoscopic Nephrectomy Information Leaflet for Patients</h2>

{/* page contents here  */}
<p>You have been advised to have a <b>nephrectomy </b>by your urologist. This leaflet explains about the procedure and what to expect from the operation. This information in this leaflet is meant to be a guide only. Your urologist&rsquo;s advise will be more accurate if there are <b>discrepancies</b>.</p>

<h3>What Is A Nephrectomy?</h3>
<p>Humans have two <b>kidneys</b>, one at each side at the back of the abdomen. They filter the blood in your body to remove waste products, which are passed out of the body in your urine. Urine is carried by a tube (ureter), leading from each kidney to the bladder. When the bladder is full, urine passes out of your body through a tube called the urethra.</p>
<p>A simple <b><Link href="/department/urology/laparoscopic-nephrectomy-information-leaflet-for-patients">nephrectomy </Link></b>involves removing the whole of one kidney. A <b>radical nephrectomy</b> is the removal of one kidney and the tissues around it. These may include the fat around the kidney, adrenal gland, which is attached to the kidney and some lymph nodes situated near the kidney. In some cases, the ureter is also removed (this would be called a nephroureterectomy).</p>
<p>Laparoscopic means the use of telescopic instruments to look inside the abdomen and gain access to the affected kidney. It is also known as key hole surgery.</p>

<h3>Before the operation</h3>
<ul className='common_list'>
    <li>Your urologist will briefly review your history and medications, and will discuss the surgery again with you to confirm your consent.</li>
    <li>You will need to see an anesthetist who will discuss the general anesthetic procedure with you.</li>
    <li>Please tell the <b>urologist </b>if you have:</li>
    <li>an implanted foreign body (stent, joint replacement, pacemaker, heart valve, blood vessel graft);</li>
    <li>a regular prescription for a blood thinning agent (<b>warfarin, aspirin, clopidogrel, rivaroxaban or dabigatran</b>)</li>
    <li>You will usually come into hospital on the day of your operation</li>
    <li>We give a test dose of antibiotic before the operation.</li>
    <li>You will have nothing to eat or drink for about 6 hours before the operation</li>
</ul>

<h3>Details of the procedure</h3>
<ul className='common_list'>
    <li>We normally use a full general anesthetic and you will be asleep throughout the procedure</li>
    <li>we usually give you an injection of antibiotics before the procedure, after you have been checked for any allergies</li>
    <li>An urinary catheter may be placed in the bladder to drain urine</li>
    <li>You will be placed on your side</li>
    <li>The surgeon will make three to five small incisions (cuts) of about 0.5cm to 1 cm in length on the same side of the abdomen as the kidney to be removed. These incisions are called entry sites or ports and the laparoscopic instruments are inserted into the sites and are then used to cut out the kidney</li>
    <li>A small cut may be made in the lower part of the abdomen to remove the whole kidney</li>
</ul>

<h3>After the operation</h3>
<ul className='common_list'>
    <li>Patients usually stay in hospital for three to six days after a <b>laparoscopic nephrectomy</b> but no two patients are the same. This will depend on how well you progress following your operation.</li>
    <li>When you come out of theatre, you will be transferred to the recovery area before you are transferred back to your ward. You may still be very sleepy at first and will be given oxygen through a face mask.</li>
    <li>If you require close monitoring, you may be nursed in the <b>High Dependency Unit (HDU)</b> until you are ready to return to the main ward.</li>
    <li>The ward staff will give you painkillers to control any pain you may have.</li>
    <li>You will have a drip running into a vein to give you fluids until you are able to drink normally. You will gradually increase your fluid and food intake over the next few days and the drip will then be removed.</li>
    <li>You may have a <b>small plastic drain tube,</b> attached to a drainage bag. This is to drain any fluid which collects under your wound and is usually removed one to two days after the operation.</li>
    <li>You will have a catheter (<b>tube into the urethra draining</b> urine from the bladder), so that the amount of urine you pass can be measured. This will be removed when you are more mobile.</li>
    <li>You will be encouraged to breathe deeply after your operation and move your legs in bed. The nursing staff will help you to get out of bed on the first and second day after the operation and help you start walking soon after this. You are normally up and about independently about two to three days after surgery.</li>
</ul>

<h3>After discharge</h3>
<p><b>Going back to work &ndash;</b> This will depend on the type of job that you do and how you feel. You should get back to feeling like your normal self after about two and three weeks following this procedure but may need a longer period of time than this off work, until you are feeling completely well.</p>
<p><b>Driving &ndash;</b> You should avoid driving for three weeks or until you are declared fit to drive by your urologist.</p>
<p><b>Exercise &ndash;</b> Take gentle exercise about two to three weeks after your operation e.g. walking or swimming</p>
<p>Avoid lifting heavy weights for 3 months and any weights for 6 weeks following the operation</p>
<p><b>Fluids &ndash;</b> Drink plenty of fluids and pass urine regularly to help keep your remaining kidney healthy.</p>

<h3>What Are the Benefits?</h3>
<p>Nephrectomy may be carried out because</p>
<ul className='common_list'>
    <li>your kidney is damaged and not working adequately</li>
    <li>you have been suspected to have or diagnosed to have cancer in your <b>kidney</b></li>
    <li>the kidney is damaged due to repeated infections</li>
    <li>the kidney is damaged due to injury</li>
    <li>the kidney is not working properly due to kidney stones</li>
    <li>in order to donate a kidney</li>
</ul>
<p>The aim of the operation is to remove the kidney that is affecting your health. If cancer is present, the aim is to remove all the cancer, so that the extent of the disease can be assessed (staging) and will help the urologist doctors decide if you need further <b>treatment</b>.</p>

<h3>Are There Any Risks Involved?</h3>
<ul className='common_list'>
    <li>Conversion to the standard open operation. There is a one in ten chance (10%) that we would have to convert to the standard open procedure to remove the kidney, if access to the kidney is difficult or if the operation is not progressing as planned. This open procedure involves making a larger cut in the upper abdomen between the lower ribs on the same side as the affected kidney. The recovery period and stay in hospital may be longer following an open procedure</li>
    <li><b>Pain &ndash;</b> The Ward staff will give you painkillers to control any pain you may have</li>
    <li><b>Bleeding &ndash;</b> A blood transfusion may be needed to replace blood lost during the operation. Very occasionally, there may be internal bleeding after the operation making further surgery necessary</li>
    <li><b>Injury to adjacent organs &ndash;</b> like for example spleen requiring the spleen to be removed, injury to pancreas, liver etc.</li>
    <li><b>Bruising or infection in the wound &ndash;</b> If your wound appears very reddened and/or has a discharge (pus), you may require some antibiotics</li>
    <li><b>Blood clots in the leg (deep vein thrombosis/DVT) &ndash;</b> As you are not able to move around immediately after the operation, blood clots may form in your leg, which can occasionally lead to a clot in the lungs (pulmonary embolus/PE). Moving around as soon as possible after your operation can help to prevent this and you may be given special surgical stockings to wear, whilst you are in hospital and possibly injections to thin the blood. You may also be shown how to perform leg exercises, to help prevent blood clots occurring.</li>
    <li><b>Chest infection &ndash;</b> this is due to the effects of the anesthetic and you may be taught deep breathing exercises by a <b>physiotherapist</b>, which you should do regularly after your operation, to help prevent a chest infection.</li>
    <li><b>Possible need for further treatment &ndash;</b> If cancer is present in the kidney and the surgeon is unable to remove it completely, further treatment may be necessary.</li>
    <li><b>Renal dialysis (a procedure to remove waste products from the blood) &ndash;</b> In most cases you will still have one kidney, which will continue to work. However, if you only had one kidney before the operation or if your remaining kidney is not working properly after the operation or becomes damaged you may need renal dialysis.</li>
</ul>

<h3>What Are the Alternatives?</h3>
<p>In some cases, it may be possible to perform:</p>
<ul className='common_list'>
    <li>A <b>partial nephrectomy</b> (only the affected part of the kidney is removed)</li>
    <li>An open nephrectomy (larger abdominal incision)</li>
    <li>embolization of the kidney (a treatment that cuts off the blood supply to the tumor). Your <b>urologist </b>will be able to tell you if any of these is suitable for you.</li>
</ul>
<p>You may choose to do nothing, although if cancer is present, it is likely that this will progress and your health may deteriorate.</p>

<h3>If there is a Problem</h3>
<p>If you have a problem following discharge from hospital, please contact the urology OPD at <a href="tel:+9104466667711">044 6666 7711</a> for a advice or the hospital emergency department at <a href="tel:+9104466667788">044 6666 7788</a>.</p>

</div>

        </div>
    </section>
  )
}
