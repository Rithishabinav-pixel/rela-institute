'use client';

import React from 'react'
import Image from 'next/image'
import style from './fellowship.module.css'
import academicStyle from '../academic.module.css'
import Accordion from '@/app/components/DepartmentComponents/Accordion/Accordion'
import AcademicForm from '@/app/components/AcademicForm/AcademicForm'

function ApplyNowButton() {
  const handleClick = (e) => {
    e.preventDefault()
    document.getElementById('apply_now')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <a href="#apply_now" className="common_btn orange_btn" onClick={handleClick}>
      Apply Now
      <Image src="/assets/images/btn-arrow.svg" width={24} height={24} alt="" />
    </a>
  )
}

const sidebarLinks = [
    { title: "BIHER Fellowship Programmes", href: "#biher" },
    { title: "National Board of Examinations in Medical Sciences (NBEMS)", href: "#nbems" },
    { title: "Liver Transplant Society of India (LTSI)", href: "#ltsi" },
    { title: "Intensive Care Fellowship Programme – ISCCM", href: "#isccm" },
    { title: "Society for Emergency Medicine India (SEMI)", href: "#semi" },
    { title: "M.Sc. Physician Associate in Clinical Neuroscience", href: "#neuroscience" },
    { title: "Individual Fellowship Programmes", href: "#individual-programmes" },
    { title: "Frequently Asked Questions", href: "#faq" },
];

const faqData = [
    {
        title: "What fellowship programmes are offered at Rela Hospital?",
        content: "Rela Hospital offers fellowship programmes across several specialities and subspecialities, including liver transplantation, critical care, emergency medicine, interventional radiology, gastroenterology, minimal access surgery, orthopaedics and other clinical disciplines."
    },
    {
        title: "What are the eligibility requirements for Post-Doctoral Fellowship Programmes?",
        content: "Candidates who have completed recognised postgraduate medical qualifications such as MD, MS, DM, MCh or DNB in the relevant speciality may be eligible. Candidates with equivalent postgraduate qualifications from institutions outside India may also apply, subject to applicable requirements."
    },
    {
        title: "Does Rela Hospital offer NBEMS programmes?",
        content: "Yes. Dr. Rela Institute & Medical Centre is a recognised NBEMS training centre offering DNB, DrNB and FNB programmes across selected medical specialities."
    },
    {
        title: "Which institutions and professional bodies collaborate with Rela Hospital for fellowship programmes?",
        content: "Rela Hospital collaborates with academic institutions and professional bodies, including Bharath Institute of Higher Education and Research (BIHER), Liver Transplant Society of India (LTSI), Indian Society of Critical Care Medicine (ISCCM) and Society for Emergency Medicine India (SEMI)."
    },
    {
        title: "Do the fellowship programmes include practical clinical training?",
        content: "Yes. The Post-Doctoral Fellowship Programmes emphasise hands-on clinical training, supported by structured academic learning and periodic evaluations by experienced teaching faculty."
    },
    {
        title: "How can I apply for a fellowship programme at Rela Hospital?",
        content: "Candidates can explore the available programmes and refer to the respective programme details for eligibility, admission procedures and other requirements. For further information, contact the Academic Department at Rela Hospital."
    }
];

export default function Client() {
  return (
    <>
    <section className={`common_section ${style.treatmentPage}`}>
        <div className={`container section_container ${style.container}`}>

          <div className={style.sidebar}>
            <div className={style.heading}>Fellowship Programmes</div>
            <ul>
              {sidebarLinks.map((item, i) => (
                <li key={i}><a href={item.href}>{item.title}</a></li>
              ))}
            </ul>
          </div>

<div className={style.content}>

<h1 className={style.pageHeading}>Fellowship Programmes</h1>

<h2 id="biher" className={style.subHeading}>BIHER Fellowship Programmes</h2>
<p>Bharath Institute of Higher Education and Research (BIHER) is a deemed-to-be university recognised by the University Grants Commission (UGC) and accredited by NAAC. Based in Chennai, BIHER offers undergraduate, postgraduate and doctoral programmes across disciplines including medicine, dentistry, nursing and engineering.</p>
<p>Through its academic collaboration with BIHER, Dr. Rela Institute & Medical Centre offers fellowship programmes that combine structured academic learning with clinical training.</p>
<p>The programmes are designed to support professional development through experienced faculty, clinical exposure and an academic environment aligned with the university&rsquo;s standards and regulations.</p>
<ul className='common_list'>
    <li><b>HPB Surgery and Liver Transplantation</b></li>
    <li><b>Liver Intensive Care</b></li>
    <li><b>Liver Transplant and HPB Anaesthesia</b></li>
    <li><b>Transplant Hepatology</b></li>
    <li><b>Paediatric Gastroenterology & Hepatology</b></li>
    <li><b>Paediatric Transplant Hepatology</b></li>
    <li><b>Interventional Radiology</b></li>
    <li><b>General Surgery (Minimal Access)</b></li>
    <li><b>Gynaecological Surgery (Minimal Access)</b></li>
    <li><b>High-Risk Obstetrics</b></li>
    <li><b>Critical Care</b></li>
    <li><b>Orthopaedics – Sports Medicine</b></li>
    <li><b>Orthopaedics – Spine Medicine</b></li>
    <li><b>Orthopaedics – Arthroplasty</b></li>
    <li><b>Apheresis Medicine</b></li>
    <li><b>Medical Gastroenterology and Advanced Endoscopy</b></li>
    <li><b>Neonatology</b></li>
    <li><b>Infectious Disease</b></li>
    <li><b>Infection Prevention & Control</b></li>
    <li><b>Reproductive Medicine</b></li>
</ul>
<ApplyNowButton/>

<h2 id="nbems" className={style.subHeading}>National Board of Examinations in Medical Sciences (NBEMS)</h2>
<p>The National Board of Examinations in Medical Sciences (NBEMS) is an autonomous organisation under the Ministry of Health and Family Welfare, Government of India. It conducts postgraduate medical examinations and offers diploma, degree and fellowship programmes across various medical specialities.</p>
<p>As a recognised NBEMS training centre, Dr. Rela Institute & Medical Centre provides postgraduate medical education through DNB, DrNB and FNB programmes.</p>
<p>With structured academic training, clinical exposure and guidance from experienced faculty, these programmes support candidates in developing the knowledge and clinical skills required in their chosen specialities.</p>
<p><b>DNB Programmes</b></p>
<ul className='common_list'>
    <li>General Anaesthesia (DNB)</li>
    <li>Paediatrics (DNB)</li>
    <li>Internal Medicine (DNB)</li>
    <li>Radiology (DNB)</li>
</ul>
<p><b>DrNB Programmes</b></p>
<ul className='common_list'>
    <li>Surgical Gastroenterology (DrNB)</li>
    <li>Medical Gastroenterology (DrNB)</li>
    <li>Critical Care (DrNB)</li>
</ul>
<p><b>FNB Programmes</b></p>
<ul className='common_list'>
    <li>Transplant Anaesthesia (FNB)</li>
</ul>
<ApplyNowButton/>

<h2 id="ltsi" className={style.subHeading}>Liver Transplant Society of India (LTSI)</h2>
<p>In collaboration with the Liver Transplant Society of India (LTSI), Rela Institute & Medical Centre offers fellowship programmes focused on specialised training in liver transplantation and related disciplines.</p>
<p>The programmes combine structured academic learning with clinical training, providing candidates with focused exposure to liver transplant specialities.</p>
<h3>Programme Highlights</h3>
<ul className='common_list'>
    <li><b>Course Regulations:</b> Developed by LTSI</li>
    <li><b>Candidate Selection and Training:</b> Conducted and regulated by RIMC</li>
    <li><b>Intake Sessions:</b> January and June</li>
    <li><b>Programme Duration:</b> 1 and 2 years</li>
    <li><b>Fees and Examination:</b> Managed by LTSI</li>
</ul>
<h3>Specialities Offered</h3>
<ul className='common_list'>
    <li><b>Liver Transplant Surgery</b></li>
    <li><b>Liver Transplant Anaesthesia and Critical Care</b></li>
    <li><b>Transplant Hepatology</b></li>
</ul>
<ApplyNowButton/>

<h2 id="isccm" className={style.subHeading}>Intensive Care Fellowship Programme – ISCCM</h2>
<p>In collaboration with the Indian Society of Critical Care Medicine (ISCCM), Rela Institute & Medical Centre offers a one-year Intensive Care Fellowship Programme (IDCCM).</p>
<p>The programme provides specialised training in intensive care medicine, combining clinical exposure with structured learning:</p>
<ul className='common_list'>
    <li><b>Course Regulations:</b> Designed by ISCCM</li>
    <li><b>Candidate Selection, Training and Stipends:</b> Managed and regulated by RIMC</li>
    <li><b>Exit Examination and Degree Certificate:</b> Conducted and awarded by ISCCM</li>
    <li><b>Course Start Dates:</b> January and July</li>
    <li><b>Programme Duration:</b> 1 year</li>
</ul>
<h3>Speciality Offered</h3>
<ul className='common_list'>
    <li><b>Intensive Care</b></li>
</ul>
<ApplyNowButton/>

<h2 id="semi" className={style.subHeading}>Society for Emergency Medicine India (SEMI)</h2>
<p>In collaboration with the Society for Emergency Medicine India (SEMI), Rela Institute & Medical Centre offers a three-year Emergency Medicine Fellowship Programme.</p>
<p>The programme is designed to provide structured training and clinical exposure in emergency medicine, supported by experienced faculty and a focused learning environment.</p>
<h3>Programme Highlights</h3>
<ul className='common_list'>
    <li><b>Course Regulations:</b> Designed by SEMI</li>
    <li><b>Programme Duration:</b> 3 years</li>
    <li><b>Candidate Selection, Training and Stipend:</b> Managed and regulated by RIMC</li>
    <li><b>Exit Examination and Degree Certificate:</b> Conducted and awarded by SEMI</li>
</ul>
<h3>Speciality Offered</h3>
<ul className='common_list'>
    <li><b>Emergency Medicine</b></li>
</ul>
<ApplyNowButton/>

<h2 id="neuroscience" className={style.subHeading}>M.Sc. Physician Associate in Clinical Neuroscience</h2>
<p>Dr. Rela Institute & Medical Centre offers the M.Sc. Physician Associate in Clinical Neuroscience programme in affiliation with Bharath Institute of Higher Education & Research (BIHER).</p>
<p>The programme combines academic learning with clinical training to prepare candidates for roles in specialised neuroscience care.</p>
<h3>Programme Details</h3>
<ul className='common_list'>
    <li><b>Duration:</b> 2 years + clinical training</li>
    <li><b>Course Start Date:</b> 1 August 2026</li>
    <li><b>Last Date for Applications:</b> 15 July 2026</li>
    <li><b>Interview Date:</b> 23 July 2026</li>
    <li><b>Fees:</b> ₹2 lakhs per annum</li>
</ul>
<h3>Programme Highlights</h3>
<ul className='common_list'>
    <li>Exposure to advanced neurodiagnostic techniques.</li>
    <li>Simulation-based learning.</li>
</ul>
<h3>Eligibility for Admission</h3>
<ul className='common_list'>
    <li>B.Sc. in Allied Health Sciences or Life Sciences.</li>
    <li>Background in Biology preferred.</li>
    <li>Eligibility as per institutional and NCAHP norms.</li>
</ul>
<ApplyNowButton/>

<h2 id="individual-programmes" className={style.subHeading}>Individual Fellowship Programmes</h2>

<h3 id="ir-fellowship">Fellowship in Endovascular and Non-Vascular Interventional Radiology</h3>
<h4>Overview</h4>
<p>Dr. Rela Institute & Medical Centre (RIMC) is a 450 bedded multi-speciality quaternary care medical facility. Applications are invited for a 2 year Postdoctoral Fellowship in Endovascular and Non-Vascular Interventional Radiology, affiliated with Bharath Institute of Higher Education & Research (BIHER).</p>
<h4>Programme Highlights</h4>
<ul className='common_list'>
    <li>Affiliated with Bharath Institute of Higher Education & Research (BIHER)</li>
    <li>2 year Postdoctoral Fellowship</li>
    <li>Number of available posts: 1</li>
    <li>Course duration: 2 Years</li>
    <li>Last date of application: 10th June 2026</li>
    <li>Interview on 11th July 2026 at Rela Hospital, Chennai</li>
</ul>
<h4>Eligibility for Admission</h4>
<ul className='common_list'>
    <li>Post MD / DNB Radiology</li>
</ul>
<ApplyNowButton/>

<h3 id="neonatology-fellowship">Fellowship in Neonatology</h3>
<h4>Overview</h4>
<p>Rela Institute and Medical Centre started its Neonatology Department and Perinatal Centre in Chennai with a goal of providing quality care. Our NICU team of experienced consultants, associate consultants and neonatal fellows is available round the clock to care for extreme preterm and sick babies.</p>
<h4>Programme Highlights</h4>
<ul className='common_list'>
    <li>The course is accredited by the Medical Council of India</li>
    <li>Number of posts available: 2</li>
    <li>Course duration: 1 Year (for DCh) / 2 Years</li>
    <li>Starting date: 02nd January 2027</li>
    <li>Last date of application: 15th December 2026</li>
    <li>Exposure to all neonatal specialities and daily bedside classes</li>
    <li>Presence in Neonatal Conference</li>
    <li>Care of extreme premature and low birth weight babies</li>
    <li>Non-invasive ventilation and conventional ventilation</li>
    <li>HFOV, inhaled nitric oxide (NO), therapeutic hypothermia (whole body cooling) and ECMO</li>
    <li>Management of all neonatal surgical problems (congenital diaphragmatic hernia, tracheo-oesophageal fistula and others)</li>
    <li>CPAP, phototherapy, exchange transfusion and total parenteral nutrition are commonly done</li>
    <li>Specialities: Family Centered Neonatal Care and Neonatal Neuro Critical Care</li>
    <li>24x7 neonatal transport and resuscitation backup for hospitals and birthing centres</li>
</ul>
<h4>Eligibility for Admission</h4>
<ul className='common_list'>
    <li>MD (Ped.) / DNB (Ped.) / D.Ch</li>
    <li>Selection process through interview</li>
</ul>
<ApplyNowButton/>

<h3 id="ipc-fellowship">Fellowship in Infection Prevention & Control</h3>
<h4>Overview</h4>
<p>The Infection Prevention & Control (IPC) Training Program at Dr. Rela Institute and Medical Centre is dedicated to provide the best infection control practices in health care through a multi-disciplinary forum and highly efficient Infection Control Team. The Department of IPC functions hand in hand with the Department of Microbiology.</p>
<h4>Programme Highlights</h4>
<ul className='common_list'>
    <li>Accredited by Bharath Institute of Higher Education and Research (BIHER)</li>
    <li>Number of available posts: 1</li>
    <li>Course duration: 1 Year</li>
    <li>Starting date: 1st February 2027</li>
    <li>Last date of application: 18th December 2026</li>
    <li>Acquire the skills of Clinical Microbiology reporting across sections of diagnostic microbiology, including Infectious Molecular Diagnostics</li>
    <li>Acquire competency and knowledge of Infection Control by taking part in surveillance, follow-up and infection prevention activities</li>
    <li>Training covers education, surveillance, auditing of IPC practices, monitoring of appropriate antimicrobial use, and staff health care activities</li>
    <li>State-of-the-art microbiology infrastructure, including:
        <ul className='common_list'>
            <li>MALDI-TOF</li>
            <li>Automated colorimetry identification and susceptibility systems</li>
            <li>CMIA, ELFA and CLIA for serology</li>
            <li>Real-time PCR (open and closed systems)</li>
            <li>Fluorescent microscopy</li>
        </ul>
    </li>
    <li>NABL and NABH accredited laboratory and hospital</li>
</ul>
<h4>Eligibility for Admission</h4>
<ul className='common_list'>
    <li>DNB / MD (Microbiology) or equivalent international degrees</li>
    <li>Allocation of seat purely on merit basis</li>
</ul>
<ApplyNowButton/>

<h3 id="id-fellowship">Fellowship in Infectious Diseases</h3>
<h4>Overview</h4>
<p>The Infectious Disease Training Program at Dr. Rela Institute and Medical Centre is dedicated to providing the best clinical and research experience for our fellows. We offer a comprehensive clinical experience with a diverse patient population, specifically dealing with evaluation and management of infections in immunosuppressed host.</p>
<h4>Programme Highlights</h4>
<ul className='common_list'>
    <li>Accredited by Bharath Institute of Higher Education and Research (BIHER)</li>
    <li>Number of available posts: 1</li>
    <li>Course duration: 2 Years</li>
    <li>Starting date: 1st January 2027</li>
    <li>Last date of application: 23rd November 2026</li>
    <li>Advanced understanding of the aetiology, pathogenesis, diagnosis and therapy of community acquired, device related and hospital acquired infections</li>
    <li>Transplant evaluation, and management of infections in immunosuppressed hosts (solid organ and bone marrow transplant, and patients on immune suppressive therapy)</li>
    <li>Competency in clinical infection control, management of antibiotic use and antimicrobial stewardship</li>
</ul>
<h4>Eligibility for Admission</h4>
<ul className='common_list'>
    <li>DNB / MD (General Medicine) or equivalent international degrees; Microbiology, Family Medicine and Paediatrics</li>
    <li>Allocation of seat purely on merit basis</li>
</ul>
<ApplyNowButton/>

<h3 id="tm-fellowship">Fellowship in Transfusion Medicine</h3>
<h4>Overview</h4>
<p>Dr. Rela Institute & Medical Centre (RIMC) is a 450 bedded JCI accredited multispeciality quaternary care medical facility. Department of Transfusion Medicine is NABH accredited and plays an active role in blood collection, patient blood management, stem cell collection and processing, donor and therapeutic apheresis, and HLA and transplant immunogenetics.</p>
<h4>Programme Highlights</h4>
<ul className='common_list'>
    <li>Affiliated with Bharath Institute of Higher Education & Research (BIHER)</li>
    <li>1 year Post Doctoral Fellowship</li>
    <li>Number of available posts: 1</li>
    <li>Course duration: 1 Year</li>
    <li>Starting date: 2nd January 2027</li>
    <li>Last date of application: 25th November 2026</li>
    <li>Scope:
        <ul className='common_list'>
            <li>Donor Apheresis</li>
            <li>Therapeutic Apheresis</li>
            <li>PBSC Collection & Processing</li>
            <li>HLA & Transplant Immunology</li>
        </ul>
    </li>
</ul>
<h4>Eligibility for Admission</h4>
<ul className='common_list'>
    <li>Post MD / DNB Transfusion Medicine</li>
</ul>
<ApplyNowButton/>

</div>

        </div>
    </section>

<div id="faq">
<Accordion AccordionData={faqData} title={"Frequently Asked Questions"} positionStyle="single" bg={`gray_bg`} />
</div>

<section className={`common_section ${academicStyle.form_section}`} id="apply">
    <div className={`container section_container ${academicStyle.container}`}>
        <div className={academicStyle.content}>
            <div className={`top_heading`}>
                <h2 className='common_heading'>Take the Next Step in Your Medical Career</h2>
                <p>Interested in advancing your medical career at Rela Hospital? Share your details and academic interests with us. Our academic team will get in touch to guide you through the available programmes and application process.</p>
               
             
            </div>
        </div>
        <div className={academicStyle.formArea} id='apply_now'>
            <AcademicForm bgStyle={``}/>
        </div>
    </div>
</section>

    </>
  )
}
