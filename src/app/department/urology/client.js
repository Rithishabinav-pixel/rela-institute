'use client';

import Cta from "@/app/components/DepartmentComponents/Cta/Cta";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";
import Specialities from "@/app/components/DepartmentComponents/Specialities/Specialities";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";


 const heroSectionData = {
        title:"Department of Urology",
        content:"The Department of Urology at Rela Hospital is equipped with state-of-the-art facility to diagnose and treat all varieties of urological diseases under one roof.",
        image:"../department-images/urology/department-of-urology.png",
        expertLink:"/department/urology/team"
    }

    const ImageContentData = {
        image:"../department-images/urology/department-overview.png",
        title:"Department Overview",
        text:"The Department of Urology at Rela Hospital is equipped with state-of-the-art facility to diagnose and treat all varieties of urological diseases under one roof. Internationally trained urology doctors at our hospital offer minimally invasive treatments for urological cancers, prostate diseases and stone disease and offer latest treatments for erectile dysfunction and urinary incontinence."
    }

      const betterData = {
        image:"../department-images/urology/how-they-are-better-than-others.png",
        title:"How they are better than others",
        text:"",
        list:[
          "Our urologists have many years of expertise in their field and the Department of Urology offers treatment on par with international standards. All of the latest treatments are offered by the doctors with international experience and international training.",
          "Our urology hospital in Chennai offers international expertise in laparoscopic urological surgery, prostate disease, urogynecological expertise, reconstructive surgery and paediatric urology.",
          "Super specialization in different urological diseases provides unparalleled personal experience and expertise for our patients. We have engaged in many kidney transplant cases with high success rates.",
          "Rela Hospital is a multispeciality hospital and one of our main strengths is the multidisciplinary approach to a variety of urological condition as specialist from various specialties is available 24 hours a day.",
          "We take pride in prompt interventions, minimal hospital stay and a smoother patient experience."
        ]
    }
    
      const achievementsData = {
        image:"../department-images/urology/achievements.png",
        title:"Achievements",
        text:"Every hospital has a steady list of achievements. Our biggest achievement is congregating the best doctors, urologists and urological cancer specialists under one single roof.",
       
    }


    const CtaData = {
    title: "Meet Our<br/><span>Urology Experts</span>",
    content: "Meet our experienced team of urologists and specialists dedicated to providing advanced diagnosis, personalised treatment and comprehensive care for urological and urinary tract conditions.",
    link: "/department/urology/team",
    linkText: "Meet Our Experts",
    desktopImage: "your-care.svg",
    mobileImage: "your-care-m.svg"
};

 const SpecialitiesData = {
  title:"Services",
  text:"Our Department of Urology offers advanced diagnostic and treatment facilities for a wide range of urological conditions, including cancers, prostate diseases and urinary disorders.",
  buttonLink:"/",  
  lists: [
  {
    icon: "/assets/images/sample-ceo-icon.svg",
    title: "Pediatric Surgery and Urology",
    link:"/department/institute-of-advanced-paediatrics/pediatric-surgery-and-urology"
  },
  
]
  }


  const InfraData = {
    title: "Explore Urology<br/><span> Infrastructure</span>",
    content: "Discover our advanced urology facilities, state-of-the-art diagnostic equipment and specialised surgical technologies designed to support accurate diagnosis, minimally invasive procedures and comprehensive urological care.",
    link: "/department/urology/infrastructure-and-technology",
    linkText: "View Infrastructure",
    desktopImage: "your-care.svg",
    mobileImage: "your-care-m.svg"
};




const treatmentData = [
    {
        title: "Men’s Sexual Health",
        list: [
            { name: "Penile Prosthesis Insertion", link: "" },
            { name: "Vasectomy and Vasectomy Reversal", link: "" },
            { name: "Erectile Dysfunction", link: "/department/urology/erectile-dysfunction" },
            { name: "Microsurgical Varicocelectomy", link: "" },
            { name: "Peyronie’s Disease Correction", link: "" },
            { name: "Laparoscopic Varicocele Ligation", link: "" }
        ]
    },
    {
        title: "Endourological Procedures",
        list: [
            { name: "Transurethral Resection of the Prostate (TURP)", link: "/department/urology/transurethral-resection-of-the-prostate-turp" },
            { name: "Transurethral Resection of Bladder Tumour (TURBT)", link: "" },
            { name: "Internal Urethrotomy", link: "" },
            { name: "Cystolitholapaxy", link: "" },
            { name: "Laser Prostatectomy (ThulEP)", link: "" }
        ]
    },
    {
        title: "Urological Oncology or Cancer Treatment",
        list: [
            { name: "Radical Nephrectomy – Open and Laparoscopic", link: "" },
            { name: "Radical Cystectomy and Orthotopic Bladder/Neobladder & Urinary Diversion", link: "" },
            { name: "Radical Prostatectomy – Open and Laparoscopic", link: "" },
            { name: "Retroperitoneal Lymph Node Dissection (RPLND)", link: "" },
            { name: "Total Penectomy with Perineal Urethrostomy", link: "" },
            { name: "Partial Penectomy", link: "" },
            { name: "Glansectomy with Skin Graft", link: "" },
            { name: "Ilioinguinal Lymph Nodal Block Dissection", link: "" },
            { name: "Radical Orchidectomy", link: "" },
            { name: "Nephroureterectomy – Open and Laparoscopic", link: "" }
        ]
    },
    {
        title: "Urinary Incontinence Treatment/Surgery",
        list: [
            { name: "TOT/TVT Tapes", link: "" },
            { name: "Male Urethral Slings", link: "" }
        ]
    },
    {
        title: "Other Procedures",
        list: [
            { name: "Open Prostatectomy", link: "" },
            { name: "Urethroplasty", link: "" },
            { name: "Laparoscopic Pyeloplasty", link: "" }
        ]
    },
    {
        title: "Stone Treatment",
        list: [
            { name: "PCNL and Mini-PCNL", link: "" },
            { name: "Flexible Ureteroscopy", link: "/department/urology/ureteroscopy" },
            { name: "Rigid Ureteroscopy", link: "/department/urology/ureteroscopy" },
            { name: "Laser Lithotripsy", link: "" },
            { name: "Cystolitholapaxy", link: "" },
            { name: "ESWL (Extracorporeal Shock Wave Lithotripsy)", link: "" }
        ]
    },
    {
        title: "Diagnostic Procedures",
        list: [
            { name: "TRUS Biopsy of Prostate", link: "/department/urology/having-a-trans-rectal-ultrasound-trus-and-prostate-biopsy" },
            { name: "Flexible Cystoscopy", link: "" },
            { name: "Uroflowmetry", link: "" },
            { name: "Urodynamics", link: "" },
            { name: "Penile Doppler Ultrasound", link: "" }
        ]
    },
    {
        title: "Renal Transplantation",
        list: [
            { name: "Bedwetting", link: "/department/urology/bedwetting" },
            { name: "Benign Prostatic Hyperplasia (BPH)", link: "/department/urology/benign-prostatic-hyperplasia-bph" },
            { name: "Difficulties in Passing Urine in Males", link: "/department/urology/difficulties-in-passing-urine-in-males" },
            { name: "Erectile Dysfunction", link: "/department/urology/erectile-dysfunction" },
            { name: "Circumcision", link: "/department/urology/circumcision" },
            { name: "Having a Transrectal Ultrasound (TRUS) and Prostate Biopsy", link: "/department/urology/having-a-trans-rectal-ultrasound-trus-and-prostate-biopsy" },
            { name: "Transurethral Resection of the Prostate (TURP)", link: "/department/urology/transurethral-resection-of-the-prostate-turp" },
            { name: "Ureteroscopy", link: "/department/urology/ureteroscopy" },
            { name: "Blood in Urine", link: "/department/urology/blood-in-urine" },
            { name: "Holmium Laser Enucleation of the Prostate", link: "/department/urology/holmium-laser-enucleation-of-the-prostate" },
            { name: "Loin Pain", link: "/department/urology/loin-pain" },
            { name: "Frequent Urination", link: "/department/urology/frequent-urination" },
            { name: "Pelvic Floor Exercises in Females", link: "/department/urology/pelvic-floor-exercises-in-females" },
            { name: "Prostate Cancer", link: "/department/urology/prostate-cancer" },
            { name: "Kidney Stones", link: "/department/urology/kidney-stones" },
            { name: "Diet and Lifestyle Advice for the Prevention of Kidney Stones", link: "/department/urology/diet-and-lifestyle-advice-for-the-prevention-of-kidney-stones" },
            { name: "Urine Leakage on Coughing or Sneezing in Females", link: "/department/urology/urine-leakage-on-coughing-or-sneezing-in-females" },
            { name: "Swelling or Pain in Scrotum", link: "/department/urology/swelling-or-pain-in-scrotum" },
            { name: "Ureteric Stones", link: "/department/urology/ureteric-stones" },
            { name: "Urethral Stricture", link: "/department/urology/urethral-stricture" },
            { name: "Urge Urine Leakage – Unable to Get to Toilet on Time", link: "/department/urology/urge-urine-leakage-unable-to-get-to-toilet-on-time" },
            { name: "Urinary Incontinence", link: "/department/urology/urinary-incontinence" },
            { name: "Urinary Tract Infections", link: "/department/urology/urinary-tract-infections" },
            { name: "Prostate Specific Antigen (PSA)", link: "/department/urology/prostate-specific-antigen-psa" },
            { name: "Laparoscopic Nephrectomy Information Leaflet for Patients", link: "/department/urology/laparoscopic-nephrectomy-information-leaflet-for-patients" }
        ]
    }
];


export default function Client() {
  return (
  <>
  
 <HeroSection heroSectionData={heroSectionData}/>
  <ImageContent ImageContentData={ImageContentData}/>
<ImageSpaceContent bg={`gray_bg`} reverse={true} ImageSpaceContentData={betterData}/>
<ImageSpaceContent ImageSpaceContentData={achievementsData}/>
 <Cta paddingTop={0} CtaData={CtaData}/>
   <Specialities id="specialities" bg="gray_bg" SpecialitiesData={SpecialitiesData}/>
    <Cta bg="gray_bg" paddingTop={0} CtaData={InfraData}/>


    <Treatment id="treatments" 
    treatmentType="with_links"
cardBg={`gray_bg`}
    title="Treatments and Procedures"
    text="The Department of Urology is dedicated to providing expert diagnosis and treatment of treatment for kidney stones in males, all types of kidney diseases, urologic disease treatment, including urology surgery. Our experienced urologists and our dedicated Kidney specialist in Rela Hospital,Chennai are highly skilled in performing the latest leading-edge surgical procedures and treat the full spectrum of urologic conditions."
    treatmentData={treatmentData}/>

  </>
  );
}
