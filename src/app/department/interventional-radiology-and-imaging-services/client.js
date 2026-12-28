'use client';

import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";

const DEPT_URL = "/department/interventional-radiology-and-imaging-services"

const heroSectionData = {
    title:"Department of Interventional Radiology and Imaging Services",
    content:"Interventional radiology (IR) is a radiological subdiscipline providing minimally invasive treatments performed under image guidance.",
    image:"../department-images/interventional-radiology-and-imaging-services/department-of-interventional-radiology-and-imaging-services.png",
    expertLink:`${DEPT_URL}/team`
}

// The conference page has no route in this project, so "Read more" keeps the live URL.
const ImageContentData = {
    image:"../department-images/interventional-radiology-and-imaging-services/department-overview.png",
    title:"Department Overview",
    text:"Interventional radiology (IR) is a radiological subdiscipline providing minimally invasive treatments performed under image guidance. As technology advances and high-quality imaging equipment becomes more widely available, IR is able to offer patients and referral physicians a growing number of new treatment options.<br/><br/><strong>2nd Annual National Conference of the Society of Transplant Imaging & Interventions</strong><br/><br/><a href=\"https://www.relainstitute.com/radiology-conference-2023/\" target=\"_blank\" rel=\"noopener noreferrer\">Read more</a>"
}

// Renders live content blocks: "p" paragraph, "b" bold label, "ul" list.
// A list item may be [boldLabel, text]; "\n" marks a live line break.
const withBreaks = (value) =>
  value.split("\n").map((line, j) => (
    <span key={j}>{j > 0 && <br/>}{line}</span>
  ))

const render = (nodes) => (
  <>
    {nodes.map(([type, value], i) => {
      if (type === "ul") {
        return (
          <ul key={i} className="common_list">
            {value.map((item, j) => (
              <li key={j}>
                {Array.isArray(item) ? <><strong>{item[0]}</strong>{withBreaks(item[1])}</> : withBreaks(item)}
              </li>
            ))}
          </ul>
        );
      }
      if (type === "b") return <p key={i}><strong>{value}</strong></p>;
      return <p key={i}>{withBreaks(value)}</p>;
    })}
  </>
)

const treatmentData = [
  { title: "Peripheral arterial disease (PAD)", content: render([["ul", ["Angioplasty / stenting for peripheral arterialdisease", "Sclerotherapy for Varicose veins", "Puncture site complications treatment, eg:pseudoaneurysm thrombin injection"]]]) },
  { title: "Hepatobilliary (Non vascular and vascular)", content: render([["ul", ["Transcatheter Arterial Chemoembolization of Hepatocellular Carcinoma (TACE)", "Transcatheter arterial Radioembolisation (TARE)/ Y-90therapy", "Radiofrequecy ablation of liver tumours (RFA)", "Transjugular Liver biopsy (TJLB)", "Transjugular intrahepatic portosystemic shunt (TIPSS)", "Percutaneous transhepatic biliary drainage (PTBD)", "Biliary stenting", "Portal vein embolisation (PVE)\nIVC / Hepatic vein stenting – Budd chain management", "Post Liver transplant complications management – CT/ultrasound guided drainages", "Percutaneous liver biopsy"]]]) },
  { title: "Gynecology", content: render([["ul", ["Uterine Fibroid Embolization (UFE)", "Manangement of post-partum", "haemorrhage (PPH)", "Pelvic congestion syndrome", "Fallopian tube recanalization"]]]) },
  { title: "Hemodialysis catheter placement and management", content: render([["ul", ["Tunneled line insertion", "Portacath insertion", "Fistuloplasty", "PICC line insertion"]]]) },
  { title: "Renal (Vascular & Nonvascular) Interventionalprocedures", content: render([["ul", ["Percutaneous nephrostomy", "Percutaneous antegrade ureteric stenting", "Renal angiogram", "Renal angioplasty\nRenal tumour embolization", "Renal artery ablation for hypertension", "Suprapubic catherization"]]]) },
  { title: "Pulmonary & Chest", content: render([["ul", ["Bronchial artery embolization", "Pulmonary angiogram\nPulmonary artery embolectomy", "CT guided and US guided biopsy and drainage", "Radiofrequency ablation of lung tumors", "AVM (Arterio-Venous", "Malformation) embolization", "Lung tumor and nodule\nBiopsy", "RFA lung tumors"]]]) },
  { title: "Venous procedures and interventions", content: render([["ul", ["Central line insertion", "Tunneled line insertion", "IVC filters"]]]) },
  { title: "Aorta", content: render([["ul", ["Aortic aneurysm stent grafts", "Endovascular aneurysm repair (EVAR)"]]]) },
  { title: "Emergency", content: render([["ul", ["GI bleed embolization", "Trauma bleed embolization"]]]) },
  { title: "Bone/Orthopedic", content: render([["ul", ["Bone Biopsies", "RFA for painful lesions", "Steroid injections for painful joints", "Vertebroplasty"]]]) },
  { title: "Image guided cancer management", content: render([["ul", ["Embolization / Ablation", "Cancer – bone", "Cancer – breast", "Cancer – kidney", "Cancer -liver", "Cancer – lung"]]]) }
];

export default function Client({doctorsData, teamLink}) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <DoctorsSlider link={teamLink}
      title="Our Experts"
      text="Meet and talk to our experts !"
      bg="gray_bg"
      doctorsData={doctorsData}/>
      <Treatment id="treatments" 
      treatmentType="with_links"
      bg=""
      cardBg={`gray_bg`}
      title="Treatments and Procedures"
      treatmentData={treatmentData}/>
    </>
  );
}
