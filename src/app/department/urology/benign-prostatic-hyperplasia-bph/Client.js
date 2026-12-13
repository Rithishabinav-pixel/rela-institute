import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'benign-prostatic-hyperplasia-bph'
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
<h2 className={style.subHeading}>Benign Prostatic Hyperplasia (BPH)</h2>

{/* page contents here  */}
<p>The prostate gland is found only in men. It lies below the <b>bladder</b>. The tube which passes urine from the bladder (the urethra) runs through the middle of the prostate. The prostate&rsquo;s main function is to produce fluid which protects and enriches sperm.</p>

<h3>Prostate enlargement</h3>
<p><b>Prostate gland</b> can enlarge when one becomes older. The enlargement is most commonly benign (non-cancerous) but can also be caused by other conditions such as prostate cancer, acute prostatitis and chronic prostatitis.</p>
<p>The term <b>Benign Prostatic Hyperplasia (BPH)</b> relates to an enlarged prostate which is not cancerous. Sometimes this enlargement causes blockage to the urine pipe running in its centre and may cause problems in passing urine and we call it lower urinary tract symptoms (<b>LUTS</b>)</p>
<p><b>Benign prostatic hyperplasia</b> is considered a normal process that develops as men get older, the growth in the prostate probably starting in middle age. It may result in bothersome problems in approximately 5 out of ten men between the ages of 51 and 60 and up to 9 out of 10 men over the age of 80.</p>
<p>Typical symptoms include</p>
<ul className='common_list'>
    <li>Difficulty in passing urine- The flow of urine is weaker, and it takes longer to empty your bladder</li>
    <li>Having to go to pass urine frequently or urgently</li>
    <li>Having to get up more than one time to pass urine during the night</li>
    <li>Dribbling at the end of urinary flow and sometimes <b>incontinence</b></li>
    <li>Difficulty in emptying bladder</li>
    <li>Hesitancy &ndash; You may have to wait at the toilet for a while before urine starts to flow.</li>
</ul>
<p>An enlarged prostate does not always cause symptoms. Only a quarter to a half of men with an enlarged prostate will have symptoms. Also, the severity of the symptoms is not always related to the size of the prostate. It depends on how much the prostate obstructs the <b>urine pipe</b>.</p>
<p>Please remember that not all urinary symptoms in men are due to an enlarged prostate. If treatment is delayed, then it may result in the sudden and often painful inability to pass urine (acute urinary retention) leading you to go to hospital urgently and a urine tube (a catheter) will be placed in to your bladder through urine pipe to drain the urine.</p>
<p>Other possible problems that can happen due to enlargement of prostate include urinary tract infection, kidney damage, passing blood in urine, urinary incontinence (overflow due to urinary blockage called chronic retention)</p>
<p>Before seeing an urologist it may be useful to complete and take a voiding diary with you. A downloadable form is given in our website. Complete the diary over a three day period. This will have information about the number of times during the day and night you pass urine, the amount passed and the number and types of drinks you have had.</p>
<p>Urologist will ask you about all the symptoms you have had and the medications you are already on. He will examine your prostate gland with a finger through the back passage (through the anus).</p>
<p>The size of your bladder may be assessed by examining your tummy (abdomen).</p>
<p>Urine and blood tests may be done to check the function of your kidneys, to exclude a urine infection and to check there whether there is blood in the urine not visible to your eyes.</p>
<p>A urine flow test (uroflowmetry) to assess how bad the obstruction to the passage of urine may be done.</p>
<p>An ultrasound scan to see how much urine remains in the bladder after you pass urine (void) and to look at the state of the kidneys may be done.</p>
<p>A prostate specific antigen (PSA) blood test may be required.</p>
<p>A look inside the bladder with a special telescope (cystoscopy) may very rarely be done.</p>

<h3>What are the treatments available?</h3>
<p>Treatment will be required if you are bothered by the symptoms. Prostate enlargement alone does not require treatment.</p>
<p>Treatment can be either with medicines or surgery and this will depend on the severity of symptoms.</p>

<h3>General measures</h3>
<ul className='common_list'>
    <li>Consider reducing or stopping caffeine (commonly found in tea, coffee and cola) and alcohol.</li>
    <li>If you are a smoker then stopping smoking may significantly improve your symptoms, as nicotine in tobacco irritates the bladder</li>
    <li>If passing urine in the night time is a problem, reduce drinking of fluids 1-2 hours before going to bed.</li>
</ul>

<h3>Medicines</h3>
<p>There are two groups of medicines that may help: alpha-blockers (tamsulosin and silodosin) and 5-alpha reductase inhibitors (finasteride and dutasteride). Medicines do not cure the problem but often ease if you take a medicine. Sometimes these two medicines have to be combined.</p>
<p>In these operations, only the central part of the prostate is removed (creating a wide channel for urine to flow through), leaving the outer part behind.</p>
<p>There are many different types of operation now available that can remove prostate tissue.</p>
<ul className='common_list'>
    <li>TURP and Bipolar TURP/ TURIS &ndash; electric current used to remove central portion of prostate.</li>
    <li>Open prostatectomy &ndash; remove the obstructing central portion by an open operation- usually done for larger prostate gland.</li>
    <li>Laser prostatectomy &ndash; using laser to cut away the tissue -can be done by Holmium laser, Thulium Laser or Greenlight laser</li>
    <li>To learn more about TURP, please read leaflet named &ldquo;Having a TURP&rdquo;</li>
</ul>
</div>

        </div>
    </section>
  )
}
