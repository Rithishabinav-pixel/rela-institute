import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'prostate-cancer'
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
<h2 className={style.subHeading}>Prostate Cancer</h2>

{/* page contents here  */}
<p><b><Link href="/department/urology/prostate-cancer">Prostate cancer</Link></b> is an uncommon disease in the Asian population.</p>
<p>Most cases of prostate cancer develop in older men over the age of 65 years. In many cases the cancer is slow-growing, does not reduce how long the patient lives, and may not need treatment. In some cases, it is more aggressive, spreads to other parts of the body and may benefit from treatment. In general, the more advanced the cancer (the more it has grown and spread), the less chance that treatment will be curative. However, treatment can often slow the progress of the cancer.</p>
<p><b>Prostate cancer</b> is different to most other cancers because small areas of cancer within the prostate are actually very common, especially in older men. These may not grow or cause any problems for many years (if at all).</p>

<h3>What is the prostate gland?</h3>
<p>The <b>prostate gland</b> (just called prostate from now on) is only found in men. It lies just beneath the bladder. The tube which passes urine from the bladder is called the <b>urethra</b>. It runs through the middle of the prostate. The prostate&rsquo;s main function is to produce fluid which protects and enriches sperm.</p>
<p>The prostate often gets bigger (enlarges) gradually after the age of about 50 years. By the age of 70 years, about 8 in 10 men have an enlarged prostate. It is common for older men to have urinary symptoms caused by a <b>non-cancerous</b> (benign) enlargement of the prostate. But some men also develop prostate cancer.</p>

<h3>What are the causes of prostate cancer?</h3>
<p>A cancerous (malignant) tumour starts from one abnormal cell. The exact reason why a cell becomes cancerous is unclear. It is thought that something damages or alters certain genes in the cell. This makes the cell abnormal and multiply out of control. Although the exact cause is unclear, certain risk factors increase the chance that prostate cancer may develop. These include:</p>
<ul className='common_list'>
    <li>Ageing. Most cases occur in older men</li>
    <li>Family history and genetic factors. If your father or brother had prostate cancer at a relatively early age (before the age of 60 years) then you have an increased risk. Also, if the type of breast cancer which is linked to a faulty gene runs in your female relatives then you are at increased risk of prostate cancer</li>
    <li>Ethnic group. <b>Prostate cancer</b> is more common in African-Caribbean men and less common in Asian men</li>
    <li>Diet is possibly a risk factor. As with other cancers, a diet high in fats and low in fruit and vegetables may increase the risk.</li>
    <li>Exposure to the metal cadmium may be a risk.</li>
</ul>

<h3>What are the symptoms of prostate cancer?</h3>
<p>Prostate cancer is often slow-growing. There may be no symptoms at first, even for years. As the tumour grows, it may press on and irritate the urethra, or cause a partial blockage to the flow of urine. Symptoms may then develop and can include one or more of the following:</p>
<ul className='common_list'>
    <li><b>Poor stream &ndash;</b> The flow of urine is weaker, and it takes longer to empty your bladder</li>
    <li><b>Hesitancy &ndash;</b> You may have to wait at the toilet for a while before urine starts to flow</li>
    <li><b>Dribbling &ndash;</b> A bit more urine may trickle out and stain your underwear soon after you finish at the toilet</li>
    <li><b>Frequency &ndash;</b> You may pass urine more often than normal</li>
    <li><b>Urgency &ndash;</b> You may have to get to the toilet quickly</li>
    <li><b>Poor emptying &ndash;</b> You may have a feeling of not quite emptying your bladder</li>
</ul>
<p>Most men who develop the above symptoms do not have prostate cancer but have a non-cancerous (benign) enlargement of the prostate. However, it is best to have any new symptoms checked out by a doctor.</p>

<h3>How is prostate cancer diagnosed?</h3>
<ul className='common_list'>
    <li>Examination of the prostate.</li>
    <li>Do a blood test to measure the level of prostate specific antigen (PSA). PSA is a chemical which is made by both normal and cancerous (malignant) prostate cells. Basically, the higher the level of PSA, the more likely that you have cancer of the prostate. However, a mild-to-moderately raised PSA can occur in conditions other than prostate cancer. (If you have confirmed prostate cancer, the PSA blood test is also used to monitor treatment. If treatment is working and cancer cells are killed then the level of PSA falls).</li>
    <li>Biopsy &ndash; to confirm the diagnosis. A biopsy is a procedure where a small sample of tissue is removed from a part of the body. The sample is then examined under the microscope to look for abnormal cells. A biopsy can usually confirm the presence of prostate cancer.</li>
    <li>Assessing the severity and spread of prostate cancer by examination of the biopsy samples under the microscope and by tests such as bone scan, a CT scan, an MRI scan, a tummy (abdominal) ultrasound scan or other tests. This will give information about how much the tumour has grown and whether it has grown through the wall of the prostate and into nearby structures such as the bladder wall, whether the cancer has spread to local lymph nodes, whether the cancer has spread to other areas of the body (metastasized).</li>
</ul>
<p>Treatment options which may be considered include: surgery, radiotherapy, hormone treatment and, less commonly, chemotherapy. Often a combination of two or more of these treatments is used.</p>
<p>Treatment may aim to cure the cancer. In particular, the earlier the stage of the cancer, the better the chance of a cure.</p>
<p>Treatment may aim to control the cancer. If a cure is not realistic, with treatment it is often possible to limit the growth or spread of the cancer so that it progresses less rapidly. This may keep you free of symptoms for some time</p>
</div>

        </div>
    </section>
  )
}
