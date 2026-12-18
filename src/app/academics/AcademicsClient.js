"use client"
import React, { useEffect, useState } from 'react'
import style from './academic.module.css'
import Button from '../components/UI/Button'
import Image from 'next/image'
import Link from 'next/link'
import AcademicForm from '../components/AcademicForm/AcademicForm'

const biherData = [
    {
        icon: "/assets/images/sample-ceo-icon.svg",
        title: "HPB Surgery and Liver Transplantation",
        link: "/"
    },
    {
        icon: "/assets/images/sample-ceo-icon.svg",
        title: "Liver Intensive Care",
        link: "/"
    },
    {
        icon: "/assets/images/sample-ceo-icon.svg",
        title: "Liver Transplant and HPB Anaesthesia",
        link: "/"
    },
    {
        icon: "/assets/images/sample-ceo-icon.svg",
        title: "Transplant Hepatology",
        link: "/"
    },
    {
        icon: "/assets/images/sample-ceo-icon.svg",
        title: "Paediatric Gastroenterology & Hepatology",
        link: "/"
    },
    {
        icon: "/assets/images/sample-ceo-icon.svg",
        title: "Paediatric Transplant Hepatology",
        link: "/"
    },
    {
        icon: "/assets/images/sample-ceo-icon.svg",
        title: "Interventional Radiology",
        link: "/"
    },
    {
        icon: "/assets/images/sample-ceo-icon.svg",
        title: "General Surgery (Minimal Access)",
        link: "/"
    },
    {
        icon: "/assets/images/sample-ceo-icon.svg",
        title: "Gynaecological Surgery (Minimal Access)",
        link: "/"
    },
    {
        icon: "/assets/images/sample-ceo-icon.svg",
        title: "High-Risk Obstetrics",
        link: "/"
    },
    {
        icon: "/assets/images/sample-ceo-icon.svg",
        title: "Critical Care",
        link: "/"
    },
    {
        icon: "/assets/images/sample-ceo-icon.svg",
        title: "Orthopaedics – Sports Medicine",
        link: "/"
    },
    {
        icon: "/assets/images/sample-ceo-icon.svg",
        title: "Orthopaedics – Spine Medicine",
        link: "/"
    },
    {
        icon: "/assets/images/sample-ceo-icon.svg",
        title: "Orthopaedics – Arthroplasty",
        link: "/"
    },
    {
        icon: "/assets/images/sample-ceo-icon.svg",
        title: "Apheresis Medicine",
        link: "/"
    },
    {
        icon: "/assets/images/sample-ceo-icon.svg",
        title: "Medical Gastroenterology and Advanced Endoscopy",
        link: "/"
    },
    {
        icon: "/assets/images/sample-ceo-icon.svg",
        title: "Neonatology",
        link: "/"
    },
    {
        icon: "/assets/images/sample-ceo-icon.svg",
        title: "Infectious Disease",
        link: "/"
    },
    {
        icon: "/assets/images/sample-ceo-icon.svg",
        title: "Infection Prevention & Control",
        link: "/"
    },
    {
        icon: "/assets/images/sample-ceo-icon.svg",
        title: "Reproductive Medicine",
        link: "/"
    }
];


const NBEMSData = [
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "General Anaethesia (DNB)",
    link: "/"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Paediatrics (DNB)",
    link: "/"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Internal Medicine (DNB)",
    link: "/"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Radiology (DNB)",
    link: "/"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Surgical Gastroenterology (DrNB)",
    link: "/"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Medical Gastroenterology (DrNB)",
    link: "/"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Critical Care (DrNB)",
    link: "/"
  },
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Transplant Anesthesia (FNB)",
    link: "/"
  }
];

const liverInterLinks = [
  {
       icon: "/assets/images/sample-ceo-icon.svg",
    title: "Liver Transplant Surgery",
    link: "/"
  },
    {
       icon: "/assets/images/sample-ceo-icon.svg",
    title: "Liver Transplant Anesthesia and Critical Care",
    link: "/"
  },
    {
       icon: "/assets/images/sample-ceo-icon.svg",
    title: "Transplant Hepatology",
    link: "/"
  },
]

export default function page() {

      const [mobile,setMobile] = useState(false);
  

      useEffect(()=>{
          
              const checkDevice = () =>{
              setMobile(window.innerWidth<1200);
              }
          
              checkDevice();
              window.addEventListener("resize",checkDevice);
          
              return(()=>{
              window.removeEventListener("resize",checkDevice);
              })
          
          
            },[])

  return (
   <>
   
    {/* hero section  */}
         <section className={`${style.bannerSection}`}>
        <div className={`${style.container} container`}>
            <div className={`top_heading ${style.top_heading} left`} data-aos="fade-up">
                <h1 className='white_text common_heading'>Learning Today To Lead Tomorrow's Healthcare: <br className='desktop_break'/><span>Fellowships at Rela Hospital
</span></h1>
                <p className='white_text'>Explore structured fellowship and postgraduate programmes designed to strengthen clinical skills, build specialised expertise and support the next generation of healthcare professionals.
</p>
           <Button classname="orange_btn" text="Explore Our Programmes " link="/health-packages"/>
            </div>
        </div>
    </section>


    {/* about section  */}
   <section className={`common_section ${style.about_section}`}>
    <div className={`container section_container ${style.container}`}>
        <div className={style.image} data-aos="fade-right">
            <Image src="/assets/images/academic-about.png" width={1920} height={500} alt='Advance Your Practice Through Specialised Medical Training'/>
        </div>
        <div className={`${style.content} top_heading left`} data-aos="fade-left">
<h2 className='common_heading'>Advance Your Practice Through Specialised Medical Training</h2>
<div className={style.text}>
  <p>Advance your clinical knowledge, strengthen your practical skills and explore new areas of medical expertise at Rela Institute & Medical Centre. Our Academic Department offers postgraduate and fellowship programmes designed to help medical professionals deepen their specialisation through structured learning, hands-on clinical experience and research-driven education.</p>
  <p>Through collaborations with institutions and professional bodies such as Bharath Institute of Higher Education and Research (BIHER), Liver Transplant Society of India (LTSI), Society for Emergency Medicine India (SEMI) and the Indian Diploma in Critical Care Medicine (IDCCM), we offer specialised training opportunities across various medical disciplines.</p>
  <p>Rela Institute is also a recognised centre for the National Board of Examinations in Medical Sciences (NBEMS), offering Diplomate of National Board (DNB), Doctorate of National Board (DrNB) and Fellowship of National Board (FNB) programmes across multiple specialities.</p>
  <p>With experienced faculty, interdisciplinary learning and opportunities for hands-on clinical exposure, our programmes aim to equip aspiring specialists with the knowledge and practical capabilities to take their medical careers further.</p>
</div>
        </div>
    </div>
   </section>

{/* overview section  */}
<section className={`common_section no_padding_bottom ${style.overview_section}`}>
    <div className={`container section_container column ${style.container}`}>
        <div className={`top_heading ${style.top_heading} left`} data-aos="fade-right">
            <h2 className='common_heading white_text'>Your Guide to Fellowship Programmes at Rela</h2>
        </div>

<div className={style.cards}>
    <div className={`${style.card} ${style.card1} top_heading left`} data-aos="fade-right">
<h3 className='orange_text'>Overview</h3>
<div className={style.text}>
    <p className='white_text'>As medical knowledge and clinical practices continue to advance, specialised training plays an important role in developing expertise across different disciplines. Rela Hospital, in association with Bharath Institute of Higher Education and Research (BIHER), offers Post-Doctoral Fellowship Programmes across various specialities and subspecialities.</p>
    <p className='white_text'>Designed for medical professionals seeking to deepen their expertise, these programmes emphasise focused clinical exposure and practical skill development. Through intensive hands-on training and periodic evaluations by experienced teaching faculty, candidates have the opportunity to strengthen their clinical knowledge, refine their skills and gain valuable experience in their chosen fields.</p>
</div>
    </div>

<div className={style.image} data-aos="fade-up">
    {mobile?
    <Image src="/assets/images/academic-overview-bg-m.png" width={393} height={439} alt='Your Guide to Fellowship Programmes at Rela'/>:
    <Image src="/assets/images/academic-overview.png" width={628} height={543} alt='Your Guide to Fellowship Programmes at Rela'/>}
</div>

   <div className={`${style.card} ${style.card2} top_heading left`} data-aos="fade-left">
<h3 className='orange_text'>Who Can Apply?</h3>
<div className={style.text}>
    <p className='white_text'>Candidates who have completed postgraduate medical degree programmes recognised by the Medical Council of India are eligible to apply for the Post-Doctoral Fellowship Programmes. Eligible qualifications include MD, MS, DM, MCh and DNB in the relevant speciality.</p>
    <p className='white_text'>Medical professionals who have completed their postgraduate medical education outside India may also apply. Candidates holding qualifications such as postgraduate medical degrees, diplomas in clinical disciplines, FRCS, MRCP, MRCS, FRACS, AB or other equivalent speciality qualifications recognised in their respective countries are eligible for admission to the relevant fellowship programmes.</p>
    <Button type={`link`} text={`Read more`} classname={`orange_btn`} link={`/eligibility-for-admission`}/>
</div>
    </div>

</div>

    </div>
</section>




<section className={`common_section ${style.excellenceSection}`}>
  <div className={`container ${style.container}`}>

<div className={`section_container ${style.section_container}`}>
    <div className={style.left} data-aos="fade-right">
      <div className={`top_heading ${style.top_heading}`}>
<h2 className="common_heading">BIHER Fellowship Program</h2>
<ul className='common_list'>
    <li>Bharath Institute of Higher Education and Research (BIHER) is a deemed-to-be university recognised by the University Grants Commission (UGC) and accredited by NAAC. Based in Chennai, BIHER offers undergraduate, postgraduate and doctoral programmes across disciplines including medicine, dentistry, nursing and engineering.</li>
    <li>Through its academic collaboration with BIHER, Dr. Rela Institute & Medical Centre offers fellowship programmes that combine structured academic learning with clinical training.</li>
    <li>The programmes are designed to support professional development through experienced faculty, clinical exposure and an academic environment aligned with the university's standards and regulations.</li>
</ul>
      </div>
    </div>

    <div className={style.right} data-aos="fade-left">

      {biherData.map((item,i)=>(
        <Link href={item.link} key={i} className={style.card}>
          <div className={style.icon}>
          <Image src={item.icon} className={style.icon} width={40} height={40} alt=""/>
          </div>
          <h3 className={style.title}>{item.title}</h3>
          <button> <Image src="/assets/images/dept_arrow.svg" width={24} height={24} alt=""/> </button>
        </Link>
      ))}

    </div>
</div>
  </div>
</section>


<section className={`common_section gray_bg ${style.excellenceSection}`}>
  <div className={`container ${style.container}`}>

<div className={`section_container ${style.section_container}`}>
    <div className={style.left} data-aos="fade-right">
      <div className={`top_heading ${style.top_heading}`}>
<h2 className="common_heading">National Board of Examinations in Medical Sciences (NBEMS)</h2>
<ul className='common_list'>
    <li>The National Board of Examinations in Medical Sciences (NBEMS) is an autonomous organisation under the Ministry of Health and Family Welfare, Government of India. It conducts postgraduate medical examinations and offers diploma, degree and fellowship programmes across various medical specialities.
</li>
    <li>As a recognised NBEMS training centre, Dr. Rela Institute & Medical Centre provides postgraduate medical education through DNB, DrNB and FNB programmes.
</li>
    <li>With structured academic training, clinical exposure and guidance from experienced faculty, these programmes support candidates in developing the knowledge and clinical skills required in their chosen specialities.
</li>
</ul>
      </div>
    </div>

    <div className={style.right} data-aos="fade-left">

      {NBEMSData.map((item,i)=>(
        <Link href={item.link} key={i} className={style.card}>
          <div className={style.icon}>
          <Image src={item.icon} className={style.icon} width={40} height={40} alt=""/>
          </div>
          <h3 className={style.title}>{item.title}</h3>
          <button> <Image src="/assets/images/dept_arrow.svg" width={24} height={24} alt=""/> </button>
        </Link>
      ))}

    </div>
</div>
  </div>
</section>


<section className={`common_section no_padding_bottom ${style.liver_section}`}>
    <div className={`container section_container ${style.container}`}>
        <div className={`${style.content} top_heading left`}>
            <h2 className='common_heading'>Liver Transplant Society of India (LTSI)</h2>
            <p>In collaboration with the Liver Transplant Society of India (LTSI), Rela Institute & Medical Centre offers fellowship programmes focused on specialised training in liver transplantation and related disciplines. The programmes combine structured academic learning with clinical training, providing candidates with focused exposure to liver transplant specialities.
</p>
            <h3 className='orange_text'>Programme Highlights</h3>
            <ul className='common_list'>
                <li><b>Course Regulations:</b> <span>Developed by LTSI</span></li>
                <li><b>Candidate Selection and Training:</b> <span>Conducted and regulated by RIMC</span></li>
                <li><b>Intake Sessions:</b> <span>Twice a year (January and June)</span></li>
                <li><b>Program Duration:</b> <span>1 and 2 years</span></li>
                <li><b>Specialties :</b> <span>Liver Transplant Surgery<br/>Liver Transplant Anesthesia and Critical Care<br/>Transplant Hepatology</span></li>
                <li><b>Fees and Examination:</b> <span>Managed by LTSI</span></li>

            </ul>
        </div>
        <div className={style.image}>
          <Image className={style.mainImg} src="/assets/images/academic-liver.png" width={604} height={619} alt='Liver Transplant Society of India (LTSI)'/>
{liverInterLinks.map((item,index)=>(
  <Link href={item.link} key={index}>
    <Image src={item.icon} width={40} height={40} alt=''/>
    <h3>{item.title}</h3>
  </Link>
))}
        </div>
    </div>
</section>


<section className={`common_section gray_bg no_padding_bottom ${style.isccm_section}`}>
    <div className={`container section_container ${style.container}`}>
       
        <div className={style.image}>
          <Image className={style.mainImg} src="/assets/images/isccm-img.png" width={452} height={680} alt='Intensive Care Fellowship Programme – ISCCM'/>

  <Link href="/">
    <Image className={style.icon} src="/assets/images/sample-ceo-icon.svg" width={40} height={40} alt=''/>
    <h3>Intensive Care</h3>
  </Link>

    <Link href="/">
    <Image className={style.logo} src="/assets/images/isscm.png" width={260} height={100} alt='ISCCM logo'/>
  </Link>

        </div>

         <div className={`${style.content} top_heading left`}>
            <h2 className='common_heading'>Intensive Care Fellowship Programme – ISCCM</h2>
            <p>In collaboration with the Indian Society of Critical Care Medicine (ISCCM), Rela Institute & Medical Centre offers a one-year Intensive Care Fellowship Programme (IDCCM).
              The programme provides specialised training in intensive care medicine, combining clinical exposure with structured learning:
            </p>
            <h3 className='orange_text'>Key features</h3>
            <ul className='common_list'>
                <li><b>Course Regulations:</b> <span>Designed by ISCCM</span></li>
                <li><b>Candidate Selection, Training, and Stipends:</b> <span>Managed and regulated by RIMC</span></li>
                <li><b>Exit Exam and Degree Certificate:</b> <span> Conducted and awarded by ISCCM</span></li>
                <li><b>Course Start Dates:</b> <span> January and July</span></li>
                <li><b>Programme Duration:</b> <span> 1 year</span></li>

            </ul>
        </div>

    </div>
</section>


<section className={`common_section no_padding_bottom ${style.semi_section}`}>
    <div className={`container section_container ${style.container}`}>
       

         <div className={`${style.content} top_heading left`}>
            <h2 className='common_heading'>Society for Emergency Medicine India (SEMI)</h2>
            <p>In collaboration with the Society for Emergency Medicine India (SEMI), Rela Institute & Medical Centre offers a three-year Emergency Medicine Fellowship Programme. The programme is designed to provide structured training and clinical exposure in emergency medicine, supported by experienced faculty and a focused learning environment.</p>
            <h3 className='orange_text'>Programme Highlights</h3>
            <ul className='common_list'>
                <li><b>Course Regulations:</b> <span>Designed by SEMI</span></li>
                <li><b>Program Duration: </b> <span>3 years</span></li>
                <li><b>Candidate Selection, Training, and Stipend:</b> <span>  Managed and regulated by RIMC</span></li>
                <li><b>Exit Exam and Degree Certificate: </b> <span> Conducted and awarded by SEMI</span></li>

            </ul>
        </div>

        
        <div className={style.image}>
          <Image className={style.mainImg} src="/assets/images/semi-img.png" width={656} height={597} alt='Society for Emergency Medicine India (SEMI)'/>

  <Link href="/">
    <Image className={style.icon} src="/assets/images/sample-ceo-icon.svg" width={40} height={40} alt=''/>
    <h3>Emergency Medicine</h3>
  </Link>

    <Link href="/">
    <Image className={style.logo} src="/assets/images/semi.png" width={96} height={83} alt='SEMI logo'/>
  </Link>

        </div>

    </div>
</section>



<section className={`common_section gray_bg no_padding_bottom ${style.neuroscience_section}`}>
    <div className={`container section_container ${style.container}`}>
        

        <div className={style.image}>
          
        
          <Image className={style.mainImg} src="/assets/images/neuroscience-img.png" width={750} height={716} alt='M.Sc. Physician Associate in Clinical Neuro Sciences'/>

        </div>

         <div className={`${style.content} top_heading left`}>
            <h2 className='common_heading'>M.Sc. Physician Associate in Clinical Neuro Sciences</h2>
            <p>Dr. Rela Institute & Medical Centre offers the M.Sc. Physician Associate in Clinical Neuro Sciences programme in affiliation with Bharath Institute of Higher Education & Research (BIHER). The programme combines academic learning with clinical training to prepare candidates for roles in specialised Neuro Sciences care.</p>

            <h3 className='orange_text'>Programme Highlights:</h3>
           <ul className='common_list'>
    <li><b>Duration:</b> <span>2 years + clinical training</span></li>
    <li><b>Course Start Date:</b> <span>1 August 2026</span></li>
    <li><b>Last Date for Applications:</b> <span>15 July 2026</span></li>
    <li><b>Interview Date:</b> <span>23 July 2026</span></li>
    <li><b>Fees:</b> <span>₹2 lakhs per annum</span></li>
</ul>


<h3 className='orange_text'>Programme Highlights</h3>
            <ul className='common_list'>
    <li>Exposure to advanced neurodiagnostic techniques.</li>
    <li>Simulation-based learning.</li>
</ul>

             <h3 className='orange_text'>Eligibility for Admission</h3>
           <ul className='common_list'>
    <li>B.Sc. in Allied Health Sciences or Life Sciences.</li>
    <li>Background in Biology preferred.</li>
    <li>Eligibility as per institutional and NCAHP norms.</li>
</ul>

            <Button classname="orange_btn" text="Read More" link="/eligibility-for-admission"/>

        </div>

    </div>
</section>


<section className={`common_section ${style.form_section}`} id='book'>
    <div className={`container section_container ${style.container}`}>
        <div className={style.content}>
            <div className={`top_heading`}>
                <h2 className='common_heading'>Apply for an Academic Programme</h2>
                <p>Interested in advancing your medical career at Rela Hospital? Share your details and academic interests with us. Our academic team will get in touch to guide you through the available programmes and application process.
</p>
            </div>
        </div>
        <div className={style.formArea}>
            <AcademicForm bgStyle={``}/>
        </div>
    </div>
</section>


   </>
  )
}
