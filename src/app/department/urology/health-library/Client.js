import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';
import DepartmentReleaseSections from '@/app/components/DepartmentComponents/ReleaseSection/DepartmentReleaseSections';

const PAGE_NAME = 'Urology';
const DEPT_URL = "department/urology"


export default function Client() {


  return (
    <>
    <section className={`common_section ${style.treatmentPage}`}>
      <div className={`container section_container ${style.container}`}>
        <TreatmentSidebar
          mode="links"
          items={infraSidebar}
          type="infra"
          title="Quick Links"
          deptSlug={DEPT_URL}
        />

       <div className={style.content}>
  <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/urology" />

  <div id="top">
    <h1 className={style.pageHeading}>
      Health Library
    </h1>
  </div>

  <h3>Overview of the common urological diseases</h3>

  <h4>Prostatic diseases</h4>

  <p>
    Infections in the younger age group and prostatic enlargement in older age group either due to
    Benign Prostatic Hypertrophy (BPH) or cancer are the common conditions affecting prostate. We have
    the up-to-date diagnostic and treatment facilities at the hospital for the above conditions.
  </p>

  <p>
    The symptoms caused by prostate enlargement vary widely from getting up frequently in the night,
    going to toilet frequently in the day, slow flow of urine to blood in urine and urinary retention.
    Some of these symptoms may be due to cancer of the prostate. Early diagnosis can lead to cure.
    Cancer can be detected at an early stage by screening for cancer by performing a blood test for PSA
    and by doing a biopsy of prostate (TRUS biopsy).
  </p>

  <p>
    We provide both bipolar TURP as well as laser treatment of the prostate (Thulium Laser enucleation
    of prostate- latest laser treatment) for BPH and open and laparoscopic radical prostatectomy for
    cancer of the prostate.
  </p>

  <h4>Stone disease</h4>

  <p>
    Holmium laser facilities available in the hospital enables even the hardest stone and difficultly
    placed stones to be treated. Laser allows us to turn the stone to dust thereby minimizing repeat
    stone formation.
  </p>

  <Image
    src="/assets/images/urology-health-library/prostatic-diseases.jpg"
    alt="Prostatic diseases"
    width={283}
    height={303}
  />

  <p>
    Flexible ureteroscopy allows us to reach the difficultly placed stones in kidney and ureter which
    previously was treatable only by invasive surgery like PCNL.
  </p>

  <p>
    We also provide comprehensive stone prevention advice including specialised test to prevent stone
    formation.
  </p>

  <p>
    Stone not amenable to treatment by flexible ureteroscopy can be treated by PCNL. We provide
    miniature version of PCNL called mini-PCNL which is less invasive than the standard technique
    thereby preventing injury to the kidney and minimising blood loss.
  </p>

  <p>
    Holmium laser also enables to treat urethral stricture and bladder tumors with minimal blood loss.
  </p>

  <h4>Urological Cancers</h4>

  <p>
    We provide comprehensive diagnostic and treatment service for all types of urological cancers like
    kidney cancer, bladder cancer, prostate cancer, testicular cancer and penile cancer. The key to cure
    of all cancers is finding it early. Surgery will be the gold standard of treatment if identified
    early. Chemotherapy and radiotherapy has a role in the management of urological cancers identified
    at a later stage. We have a dedicated multidisciplinary oncology team comprising medical oncologist,
    radiation oncologist, nuclear medicine specialist as well as pathologist and radiologist to provide
    the latest treatment for even the most advanced cancers. We discuss all the patients diagnosed with
    cancer in a weekly multidisciplinary meeting to try and find the optimal treatment option for a
    particular patients taking into consideration the specific wishes of the patient and their family.
  </p>

  <p>
    At Dr Rela Hospital, we offer all types of laparoscopic procedures for all types of urological
    cancers enabling quicker recovery of patients
  </p>

  <h4>Erectile Dysfunction</h4>

  <p>
    Erectile dysfunction (ED) is the inability of a man to achieve or maintain an erection sufficient
    for his sexual needs or the needs of his partner. About 50% of men above 50 years of age suffer from
    it. Erectile dysfunction has many causes, most of which are treatable. Vascular diseases, diabetes,
    hypertension, renal diseases, neurological disease, smoking, alcohol are few of the causes. We offer
    a full diagnostic and treatment service for this condition including penile implants depending on
    the response to treatment.
  </p>

  <h4>Male Infertility</h4>

  <p>
    Infertility is currently a problem in one out of five couples trying to have children. If after a
    year of trying to conceive a couple is not successful, a basic infertility evaluation may be
    started. Infertility testing involves a complete medical history and physical examination of both
    partners. Blood tests including hormonal evaluation and radiological investigations are needed to
    identify the cause.
  </p>

  <p>
    Semen evaluation and rarely testicular biopsy may be needed in men. Treatment depends on the cause
    of infertility. Education, counselling, medications to treat infections and to improve ovulation,
    along with fertility treatments such as assisted reproductive techniques [IUI, IVF, ICSI].
  </p>

  <p>
    Varicocele or dilated veins above testicles are found commonly in evaluation of men with
    infertility. Availability of a high power microscope in the hospital enables us to do Micro Surgical
    Varicocelectomy which has the best cure rates for varicocele surgery. We also offer laparoscopic
    varicocele ligation for the same condition. This will lead to improved sperm counts.
  </p>

  <h4>Urinary incontinence</h4>

  <p>
    Many females suffer from leakage of urine while coughing or straining but suffer in silence. This
    can be cured by appropriate diagnosis and treatment putting an end to silent suffering for many
    years. Radiological studies and additional bladder studies such as Urodynamics and cystoscopy may be
    required. Surgical management for such conditions include TVT, TVTO/TOT, Surgical treatment for
    pelvic organ prolapse [pelvic floor repair] is also available.
  </p>

  <p>
    Many males also suffer from incontinence after surgery for prostate cancer or TURP. This can be
    treated by slings or sphincter placement.
  </p>

  <h4>Urethral stricture</h4>

  <p>
    We provide diagnosis and treatment of anterior urethral strictures even for complex urethral
    strictures including single stage and staged urethroplasty including buccal mucosal graft
    urethroplasty.
  </p>

  <h4>Speciality areas</h4>

  <ul className="common_list">
    <li>Holmium laser for stones</li>
    <li>Flexible cystoscopy to enable cystoscopy under local anesthesia</li>
    <li>Flexible ureteroscope to enable minimally invasive surgery for stones in kidney and for difficult stones</li>
    <li>TRUS biopsy service</li>
    <li>Urodynamics service</li>
    <li>Male incontinence treatment</li>
    <li>Penile prosthesis insertion</li>
    <li>Advanced laparoscopic procedures</li>
    <li>Renal Transplant</li>
  </ul>
</div>


      </div>
    </section>

   <DepartmentReleaseSections departmentSlug="urology" />

    </>
  );
}
