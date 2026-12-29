'use client';

import Accordion from "@/app/components/DepartmentComponents/Accordion/Accordion";
import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import FullImageContent from "@/app/components/DepartmentComponents/FullImageContent/FullImageContent";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";
import Specialities from "@/app/components/DepartmentComponents/Specialities/Specialities";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";

const DEPT_URL = "/department/institute-of-renal-sciences"
const URO_URL = "/department/urology"

const heroSectionData = {
    title:"Institute of Renal Sciences",
    content:"Renal medicine is an intriguing and necessary discipline in the present day, given the rising frequency of metabolic syndrome and diabetes. It is critical to recognise renal illness early to treat or postpone the course of the disease.",
    image:"../department-images/institute-of-renal-sciences/institute-of-renal-sciences.png",
    expertLink:`${DEPT_URL}/team`
}

const ImageContentData = {
    image:"../department-images/institute-of-renal-sciences/department-overview.png",
    title:"Department Overview",
    text:"Renal medicine is an intriguing and necessary discipline in the present day, given the rising frequency of metabolic syndrome and diabetes. It is critical to recognise renal illness early to treat or postpone the course of the disease. Acute kidney damage may be recovered if detected early and the underlying causes are treated. In addition, we sometimes need to assist failing kidneys with renal replacement medicines.<br/><br/>Renal replacement treatment is required for people with chronic renal failure. Hemodialysis (blood purification using an extracorporeal machine), peritoneal dialysis (dialysis utilising the patient’s abdominal cavity), and renal transplant (implanting a new kidney into the patient’s body from a living or deceased donor) are all options. However, renal transplant is the most effective kind of renal replacement treatment.<br/><br/>Ultrasound abdomen, CT KUB with and without contrast, MRI abdomen, conventional renal angiograms, micturating cystourethrogram, intravenous urogram, and renal biopsy are all diagnostic options. In addition, renal biopsies are performed under ultrasound guidance, and angioembolisation of renal arteries is required in the event of excessive bleeding."
}

const KidneyFunctionData = {
    image:"../department-images/institute-of-renal-sciences/what-is-the-primary-function-of-kidneys_.png",
    title:"What is the primary function of Kidneys?",
    text:"The kidneys are essential for life because of their sophisticated system of tubes and tubules that filter the blood of waste materials and excess water. In addition, the kidneys regulate fluid, electrolyte, and acid-base balance, which are affected by various medical states, medications, and poisons."
}

const SpecialitiesData = {
    title:"Specialities",
    text:"",
    buttonLink:"",
    lists:[
        { icon:"/assets/images/sample-ceo-icon.svg", title:"Nephrology", link:"/department/nephrology" },
        { icon:"/assets/images/sample-ceo-icon.svg", title:"Paediatric Nephrology", link:"/department/paediatric-nephrology" },
        { icon:"/assets/images/sample-ceo-icon.svg", title:"Renal Transplantation", link:"/department/renal-transplantation" },
        { icon:"/assets/images/sample-ceo-icon.svg", title:"Urology", link:URO_URL }
    ]
}

const readMore = (title, text, link) => ({
    title,
    text,
    order:"textFirst",
    list:[{ name:"Read More", link }]
})

const treatmentData = [
  {
    title: "Men’s Sexual Health",
    list: [
      "Penile Prosthesis Insertion",
      "Vasectomy and Vasectomy Reversal",
      "Erectile Dysfunction",
      "Micro Surgical Varicocelectomy",
      "Peyronie’s Disease Correction",
      "Laparoscopic Varicocele Ligation"
    ]
  },
  {
    title: "Endourological Procedures",
    list: [
      "Transurethral Resection of the Prostate (TURP)",
      "Transurethral Resection of Bladder Tumour (TURBT)",
      "Internal Urethrotomy",
      "Cystolitholapaxy",
      "Laser Prostatectomy –ThulEP"
    ]
  },
  {
    title: "Urological Oncology or Cancer Treatment",
    list: [
      "Radical Nephrectomy – Open and Laparoscopic",
      "Radical Cystectomy and Orthotopic Bladder/Neobladder & Urinary Diversion",
      "Radical Prostatectomy – Open and Laparoscopic",
      "Retroperitoneal Lymph Node Dissection [RPLND]",
      "Total Penectomy with Perineal Urethrostomy",
      "Partial Penectomy",
      "Glansectomy With Skin Graft",
      "Ilioinguinal Lymph Nodal Block Dissection",
      "Radical Orchidectomy",
      "NephroUreterectomy – Open and Laparoscopic"
    ]
  },
  {
    title: "Urinary Incontinence Treatment/Surgery",
    list: [
      "TOT/TVT Tapes",
      "Male Urethral Slings"
    ]
  },
  {
    title: "Other Procedures",
    list: [
      "Open Prostatectomy",
      "Urethroplasty",
      "Laparoscopic Pyeloplasty"
    ]
  },
  {
    title: "Stone Treatment",
    list: [
      "PCNL And Mini-PCNL",
      "Flexible Ureteroscopy",
      "Rigid Ureteroscopy",
      "Laser Lithotripsy",
      "Cystolitholapaxy",
      "ESWL (Extracorporeal Shock Wave Lithotripsy)"
    ]
  },
  {
    title: "Diagnostic Procedures",
    list: [
      "TRUS Biopsy of Prostate",
      "Flexible Cystoscopy",
      "Uroflowmetry",
      "Urodynamics",
      "Penile Doppler Ultrasound"
    ]
  },
  readMore("Renal Transplantation", "A renal transplant is a surgical procedure that involves implanting a healthy kidney from a living or deceased donor into a person whose kidneys are no longer functioning properly.", "/department/renal-transplantation"),
  readMore("Bedwetting", "Bedwetting, also called nighttime incontinence or nocturnal enuresis – is passing urine in the night time in the bed while sleeping without realizing it.", `${URO_URL}/bedwetting`),
  readMore("Benign Prostatic Hyperplasia (BPH)", "The prostate gland is found only in men. It lies below the bladder. The tube which passes urine from the bladder (the urethra) runs through the middle of the prostate.", `${URO_URL}/benign-prostatic-hyperplasia-bph`),
  readMore("Difficulties in passing urine in males", "Difficulties in passing urine in males can be due to Urinary tract infections, prostate problems in older people and urethral stricture in younger people and ureteric stones. In some people, more than one condition is present.", `${URO_URL}/difficulties-in-passing-urine-in-males`),
  readMore("Erectile Dysfunction", "Inability to get or sustain an erection sufficient for sexual intercourse is called erectile dysfunction. One in ten men will suffer from this and 1 in 3 diabetic men suffer from it.", `${URO_URL}/erectile-dysfunction`),
  readMore("Circumcision", "A circumcision is an operation to cut away the foreskin of the penis. The foreskin is the sleeve of loose skin that covers the end (head) of the penis.", `${URO_URL}/circumcision`),
  readMore("Having a trans-rectal ultrasound (TRUS) and prostate biopsy", "The prostate gland is only found in men and lies at the base of your bladder and surrounds your urethra (tube that carries urine and semen out of your body).", `${URO_URL}/having-a-trans-rectal-ultrasound-trus-and-prostate-biopsy`),
  readMore("Transurethral Resection of The Prostate (TURP)", "TURP involves removal of the obstructing, central part of the prostate with telescope(cystoscope) and heat created by electric current(diathermy), creating a wide channel to allow urine to flow more easily.", `${URO_URL}/transurethral-resection-of-the-prostate-turp`),
  readMore("Ureteroscopy", "This involves using a telescope (semi-rigid or flexible) passed into yourbladder through your urethra (waterpipe) to fragment and/or removestones from your ureter or kidney.", `${URO_URL}/ureteroscopy`),
  readMore("Blood in Urine", "Patients can present to an urologist because they have noticed blood in the urine(visible haematuria), or after being referred by another doctor because urine routine tests have shown blood under the microscope (microscopic haematuria).", `${URO_URL}/blood-in-urine`),
  readMore("Holmium Laser Enucleation of the Prostate", "HolEP/ThulEP is a modern alternative to the standard Transurethral Resection of the Prostate (TURP) procedure for bladder outflow obstruction due to prostate enlargement (BPH). It is a minimally invasive treatment for BPH done using laser.", `${URO_URL}/holmium-laser-enucleation-of-the-prostate`),
  readMore("Loin Pain", "Loin pain is a common reason why patients come to a urologist.", `${URO_URL}/loin-pain`),
  readMore("Frequent Urination", "Frequent urination also called frequency means having an urge to pass urine more often than usual. It can disrupt one’s normal routine, interrupt the sleep cycle, and it can be a sign of an underlying medical condition.It is normally only a problem if it affects a person’s quality of life or interferes with your routine work.", `${URO_URL}/frequent-urination`),
  readMore("Pelvic Floor Exercises in Females", "The pelvic floor is a complex layer of muscles and ligaments which stretches like a hammock from the pubic bone at the front of your pelvis to the coccyx at the bottom of your spine", `${URO_URL}/pelvic-floor-exercises-in-females`),
  readMore("Prostate Cancer", "Prostate cancer is an uncommon disease in the Asian population.", `${URO_URL}/prostate-cancer`),
  readMore("Kidney Stones", "Kidney stones in the urinary tract are common, between 8-15% of people will get a kidney stone in their lifetime.", `${URO_URL}/kidney-stones`),
  readMore("Diet and lifestyle advice for the prevention of kidney stones", "The function of the kidney is to excrete waste products in the urine from your body. These waste products are in the form of salts like creatinine, sodium, uric acid, oxalate and others.", `${URO_URL}/diet-and-lifestyle-advice-for-the-prevention-of-kidney-stones`),
  readMore("Urine leakage on coughing or sneezing in females", "It is the complaint of involuntary leakage of urine during coughing or sneezing or any other strain like lifting weight. Stress incontinence is usually the result of the weakening of or damage to the muscles used to prevent urination, such as the pelvic floor muscles and the urethral sphincter.", `${URO_URL}/urine-leakage-on-coughing-or-sneezing-in-females`),
  readMore("Swelling or Pain in Scrotum", "Swelling or pain in the scrotum is one of the common reasons why patients see an urologist. Many times, it may coexist", `${URO_URL}/swelling-or-pain-in-scrotum`),
  readMore("Ureteric stones", "Ureteric stones are very common especially in a hot country like India. Stones form in kidney and may remain there without giving trouble for many years. They can grow and when it becomes sufficient size can drop down into the tube draining urine from kidney (called ureter).", `${URO_URL}/ureteric-stones`),
  readMore("Urethral Stricture", "A urethral stricture is scarring in or around the urethra (urine pipe draining urine out from the bladder) that narrows or blocks the passageway through which urine flows from the bladder.", `${URO_URL}/urethral-stricture`),
  readMore("Urge Urine Leakage - Unable to Get to Toilet on Time", "It is the complaint of involuntary leakage of urine accompanied by or immediately preceded by urgency.Urge incontinence is usually the result of overactivity of the muscles of the bladder (detrusor muscles), which control the bladder.", `${URO_URL}/urge-urine-leakage-unable-to-get-to-toilet-on-time`),
  {
    title: "Urinary Incontinence",
    html: "<p>Urinary incontinence is the unintentional passing of urine.</p><p>There are several types of urinary incontinence</p>",
    order:"textFirst",
    list:[{ name:"Read More", link:`${URO_URL}/urinary-incontinence` }]
  },
  readMore("Urinary Tract Infections", "Urinary tract infection (UTI) is an infection from microbes. These are organisms that are too small to be seen without a microscope. Most UTIs are caused by bacteria, but some are caused by fungi and in rare cases by viruses. UTIs are among the most common infections in humans.", `${URO_URL}/urinary-tract-infections`),
  readMore("Prostate Specific Antigen (PSA)", "PSA(Prostate Specific Antigen) is a small protein molecule which is released from the prostate gland into the bloodstream. As you get older, your prostate slowly enlarges and your PSA gradually increases. The larger your prostate, the higher the PSA.", `${URO_URL}/prostate-specific-antigen-psa`),
  readMore("Laparoscopic nephrectomy Information leaflet for patients", "You have been advised to have a nephrectomy by your urologist. This leaflet explains about the procedure and what to expect from the operation. This information in this leaflet is meant to be a guide only. Your urologist’s advise will be more accurate if there are discrepancies.", `${URO_URL}/laparoscopic-nephrectomy-information-leaflet-for-patients`)
];

const DiseasesData = {
    bgImage:"../department-images/institute-of-renal-sciences/diseases-and-conditions-1.png",
    image:"../department-images/institute-of-renal-sciences/diseases-and-conditions.png",
    title:"Diseases and Conditions",
    text:"Nephrology is the study of the normal functioning of the kidneys as well as their disorders. The following illnesses are under the purview of nephrology:",
    list:[
        "Glomerular diseases affect the microscopic filtration systems of the kidneys, known as the glomerulus.",
        "Urine anomalies include excessive protein, sugar, blood, casts, crystals, etc.",
        "Tubulointerstitial disorders are conditions that affect the tubules of the kidneys.",
        "Renal vascular disorders are conditions that damage the blood vessel networks inside the kidneys.",
        "Renal failure can be abrupt, acute, long-term, or chronic.",
        "Stones in the kidneys and bladder",
        "Infections of the kidneys",
        "Kidney, bladder, and urethral cancers",
        "Diabetes and high pressure have adverse effects on the kidneys.",
        "Disproportions of acid and base",
        "Nephrotic syndrome and nephropathy",
        "Kidney damage caused by medications and toxins",
        "Dialysis and its long-term consequences – Dialysis encompasses both hemodialysis and peritoneal dialysis.",
        "Autoimmune disorders such as autoimmune vasculitis, lupus, and others.",
        "Polycystic kidney disease is a congenital and hereditary or genetic illness in which enormous cysts or fluid-filled sacs grow within the kidney, affecting its functioning.",
        "Hydronephrosis"
    ]
}

const faqData = [
  {
    title: "What is renal science?",
    content: "Renal medicine is an intriguing and necessary discipline in the present day, given the rising frequency of metabolic syndrome and diabetes. It is critical to recognise renal illness early to treat or postpone the course of the disease. Acute kidney damage may be recovered if detected early and the underlying causes are treated. In addition, we sometimes need to assist failing kidneys with renal replacement medicines"
  },
  {
    title: "What is the study of kidneys called?",
    content: "Nephrology is an internal medicine speciality that focuses on the treatment of kidney problems. You have got two kidneys that are placed on either side of your spine, underneath your ribs."
  },
  {
    title: "what causes kidney stones",
    content: "Kidney stones occur when your urine contains more crystal-forming chemicals than the fluid in your urine can dilute, such as calcium, oxalate, and uric acid. Simultaneously, your urine may be lacking in chemicals that keep crystals from staying together, producing an ideal environment for kidney stones to grow."
  },
  {
    title: "How to pass a kidney stone in 24 hours?",
    content: "You might be able to get around a little stone by drinking water. Drinking 2 to 3 quarts (1.8 to 3.6 litres) of water per day will dilute your pee and may prevent stones from developing. Unless otherwise directed by your doctor, drink enough liquids — preferably primarily water — to create clear or almost clear urine."
  }
];

export default function Client({doctorsData, teamLink}) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <ImageSpaceContent bg={`gray_bg`} reverse={true} ImageSpaceContentData={KidneyFunctionData}/>
      <DoctorsSlider link={teamLink}
      title="Our Experts"
      text="Meet and talk to our experts !"
      doctorsData={doctorsData}/>
      <Specialities id="specialities" bg={`gray_bg`} SpecialitiesData={SpecialitiesData}/>
      <Treatment id="treatments" 
      treatmentType="with_links"
      bg=""
      cardBg={`gray_bg`}
      title="Treatments and Procedures"
      treatmentData={treatmentData}/>
      <FullImageContent bg={`gray_bg`} FullImageContentData={DiseasesData}/>
      <Accordion positionStyle={`single`} bg="" cardBg="gray" title="Frequently Asked Questions" AccordionData={faqData}/>
    </>
  );
}
