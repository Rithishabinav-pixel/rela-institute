import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'prostate-specific-antigen-psa'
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
<h2 className={style.subHeading}>Prostate Specific Antigen (PSA)</h2>

{/* page contents here  */}
<p><b><Link href="/department/urology/prostate-specific-antigen-psa">PSA (Prostate Specific Antigen)</Link></b> is a small protein molecule which is released from the prostate gland into the bloodstream. As you get older, your prostate slowly enlarges and your PSA gradually increases. The larger your prostate, the higher the PSA.</p>
<p><b>Prostate cancer</b> also becomes commoner with increasing age. By the age of 90 years, almost all men will have areas of tumour in the prostate that can be seen only under the microscope. This does not mean that they have active prostate cancer. Many elderly men live a normal lifespan without requiring treatment for these <b>&ldquo;incidental&rdquo; tumours.</b></p>
<p>Only detailed <b>urological </b>investigation can determine whether a prostate cancer is &ldquo;<b>incidental</b>&rdquo; (requiring no treatment) or &ldquo;significant&rdquo; (requiring active treatment).</p>
<p><b>PSA </b>is not a specific test for prostate cancer; raised levels may also be caused by inflammation, benign enlargement, retention of urine or previous surgery. If there is a high suspicion of prostate cancer on the basis of the blood tests, you will normally be advised to have <b>biopsy samples</b> taken from your prostate gland called ad prostate biopsies <b>(TRUS biopsy)</b>. Even negative biopsies do not always rule out prostate cancer; further biopsies may be needed if your <b>PSA </b>remains raised or increases with time.</p>

<h3>Tests that may be required</h3>
<p>Clinical examination is done first that will include examination of the prostate through a finger in the back passage. TRUS biopsy of the prostate</p>
<p>Samples are taken from the prostate through the back passage guided by an ultrasound probe in your back passage. For more information &ndash; click here.</p>

<h3>MRI (Magnetic Resonance Imaging) scan of your prostate</h3>
<p>This uses strong magnetic fields to produce a detailed image of the prostate. Experienced radiologists can examine these images and see whether there are any suspicious areas within the prostate that may be prostate cancer; any abnormal areas can then be targeted by a prostate biopsy. Recent evidence suggests that mp-MRI (multiparametric) may be especially useful in identifying high-risk (significant) prostate cancers. It is important to note, however, that some prostate cancers (including low-risk cancers) are not visible on MRI scan. Sometimes we may arrange for you to have a mp-MRI before arranging a prostate biopsy.</p>
<p>mp-MRI may also be arranged as a staging investigation after a prostate cancer diagnosis (see below)</p>

<h3>Negative prostate biopsy</h3>
<p>If your <b>prostate biopsies</b> are negative for prostate cancer, you will normally be advised about treatment of any prostate symptoms you may have and your urologist will arrange for you to have regular (6-monthly) blood tests to check your PSA.</p>
<p>If the PSA level remains raised or increases with time, you may be advised to have repeat biopsies or to have biopsies performed under a <b>general anaesthetic</b> (saturation biopsies). The latter allows more extensive sampling and is more likely to detect prostate cancer if it is present.</p>

<h3>Positive prostate biopsy</h3>
<p>If your prostate biopsies are positive for prostate cancer, then your <b>urologist </b>will then discuss the following:</p>

<h3>Staging investigations</h3>
<p>To find out the extent of your prostate cancer, your urologist may arrange a <b>CT scan, an MRI scan</b> or a bone scan). Together with the Gleason grade found on the biopsies, these will determine what treatment is needed. Not all patients, however, require staging investigations before treatment.</p>

<h3>Treatment options</h3>
<p>Once the results of all the tests are available, your urologist will discuss what treatment options are available and what is best for you. This will consider your age, general health, <b>PSA </b>level, Gleason grade and stage of the tumour.</p>
<p>Your urologist will help you decide whether treatment by surgery, hormones, <b>chemotherapy </b>or <b>radiotherapy </b>is best for you. If your tumour is at low risk of progression, it may be more appropriate for your cancer to be monitored closely and treated only if there are signs of progression (active surveillance).</p>

</div>

        </div>
    </section>
  )
}
