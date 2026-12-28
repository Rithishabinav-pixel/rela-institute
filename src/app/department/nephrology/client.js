'use client';

import Cta from "@/app/components/DepartmentComponents/Cta/Cta";
import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";

const DEPT_URL = "/department/nephrology"

const heroSectionData = {
    title:"Department of Nephrology",
    content:"Renal medicine is an exciting field in modern era and essential one considering the growing prevalence of diabetes and metabolic syndrome. It is important to diagnose renal disease at an early stage as it helps to treat or delay the progression of renal disease",
    image:"../department-images/nephrology/department-of-nephrology.png",
    expertLink:`${DEPT_URL}/team`
}

const ImageContentData = {
    image:"../department-images/nephrology/department-overview.png",
    title:"Department Overview",
    text:"Renal medicine is an exciting field in modern era and essential one considering the growing prevalence of diabetes and metabolic syndrome. It is important to diagnose renal disease at an early stage as it helps to treat or delay the progression of renal disease. Acute kidney injury may be fully recoverable, if diagnosed early and provided the inciting factors are duly addressed. At times, we need to support kidneys if they are failing, with renal replacement therapies (Intermittent hemodialysis for hemodynamically stable patients and slow low efficiency dialysis and continuous renal replacement therapy for hemodynamically unstable patients).<br/><br/>For patients with long standing renal failure, renal replacement therapy is necessary. Options include hemodialysis (blood purification with extracorporeal machine), peritoneal dialysis (dialysis using patients own abdominal cavity), renal transplant (implanting new kidney into the patient’s body from a voluntary live donor or from a deceased donor). The best form of renal replacement therapy is renal transplant.<br/><br/>Diagnostic field includes ultrasound abdomen, CT KUB with and without contrast, MRI abdomen, conventional renal angiograms, micturating cystourethrogram, intravenous urogramand renal biopsy. Renal biopsies are done under ultrasound guidance and needs angioembolization of renal arteries in the scenario of undue bleeding.<br/><br/>We, at Rela’s institute, offer state of art preventive, diagnostic, therapeutic and interventional nephrology services. We are reputed to have best nephrologist in Chennai, Tamil Nadu. In simpler terms, we have the top kidney specialist in Chennai."
}

const AchievementsData = {
    image:"../department-images/nephrology/achievements.png",
    title:"Achievements",
    list:[
        "Performed combined liver and kidney transplant; sequential liver and kidney transplant with very good outcomes.",
        "Handled highly complicated renal transplants.",
        "Extracorporeal procedures handled routinely includes hemoperfusion, plasma perfusion, for various indications.",
        "CRRT and sequential procedures done routinely for critical care AKI.",
        "Pioneering work on low cost CRRT."
    ]
}

const InfraData = {
    title: "Explore Our<br/><span> Infrastructure</span>",
    content: "Discover the infrastructure and technology used by our Nephrology department.",
    link: `${DEPT_URL}/infrastructure-and-technology`,
    linkText: "View Infrastructure",
    desktopImage: "your-care.svg",
    mobileImage: "your-care-m.svg"
};

const treatmentData = [
  {
    title: "Preventive Nephrology",
    text: "We offer cost-effective renal screening, which helps you know your kidney status and treat or delay progression of disease. Early diagnosis and treatment delay the time on RRT (Delays starting dialysis or transplant) and gives a good quality morbidity free time which is priceless."
  },
  {
    title: "Diagnostic Nephrology",
    text: "Ultrasound abdomen, CT – KUB without and with contrast, MRI Abdomen with and without contrast. Conventional angiograms, carbon dioxide angiograms, MR angiograms and state of art laboratories to diagnose auto immune disease, malignancy associated renal disease, mineral bone disease, metabolic and electrolyte imbalances. We offer renal pathology support with light microscopy and immune fluorescent microscopy and equipped to outsource for electron microscopy."
  },
  {
    title: "Therapeutic Nephrology:",
    text: "Under the label of Therapeutic Nephrology, we offer:"
  },
  {
    title: "Hemodialysis",
    text: "We offer hemodialysis equipped to run for 30 patients simultaneously. Machines, other equipment and spacing is per international standards at an affordable cost. Monthly surveillance program for clearance and session wise ultrafiltration surveillance helps us to sustain care.We offer online hemodiafiltration for selected cases. Maintenance team is in place to ensure the quality of services."
  },
  {
    title: "Slow Low Efficiency Dialysis",
    text: "We offer SLED and SLED – F for hemodynamically unstable patients who are not able to afford CRRT."
  },
  {
    title: "Continuous Renal Replacement Therapy",
    text: "We have dedicated CRRT machines to do continuous venovenous hemodialysis,continuous venovenous hemofiltration, and continuous venovenoushemodialfiltration. Tandem procedures including simultaneous endotoxin and cytokine adsorption are done as and when required."
  },
  {
    title: "Plasmapheresis",
    text: "We offer plasmapheresis with conventional membrane filtration and centrifugal technique. We also perform Sequential procedures like double filtration plasmapheresis, columns for Immunoglobulin removal and plasmadiafiltration."
  },
  {
    title: "Peritoneal Dialysis",
    text: "We do both percutaneous and surgical CAPD catheter placements. CAPD for suitable candidates helps them carry day to day activity without any hinderance and minimizes hospital visits. We perform and train our patients to be equipped with manual exchanges and automated cycler exchanges. We offer continuous ambulatory peritoneal dialysis, daytime ambulatory peritoneal dialysis, nocturnal intermittent peritoneal dialysis, continuous cyclical peritoneal dialysis and peritoneal dialysis plus."
  },
  {
    title: "Renal Transplant",
    text: "We have an experienced renal transplant team which includes well trained nephrologists, well trained urologists and specially trained transplant surgeons, well equipped anesthesia team with state of art transplant recovery rooms. Our inhouse transplant pathologist ensure early diagnosis and saves a lot of nephrons."
  },
  {
    title: "Interventional Nephrology",
    html: "We offer tunneled cuff catheter insertion and percutaneous peritoneal dialysis catheter insertion. Our interventional radiology team is well equipped to do renal angioembolization in unexpected renal biopsy bleed and to do renal angiograms. Vascular surgeon constructs fine AV fistula access and offer vascular grafts in difficult access. AVFfistulograms, stenting and venoplasties are done, if need arises to ensure good functioning of Av fistula and adequate clearance. The treatments we offer also include: ",
 list: [
  "Live related and spousal donor transplants",
  "ABO incompatible renal transplants after appropriate desensitization",
  "Swap transplants for suitable pair, if it offers survival advantage to recipients and grafts",
  "Transplant highly sensitized recipients when their cross match is positive by effective desensitization program in selected cases",
  "Transplant in pediatric and geriatric age group",
  "Combined liver kidney and combined pancreas kidney transplants for suitable patients",
  "We also have a well-organized deceased donor program, and patients are evaluated periodically to ensure their fitness."
],
order:"textFirst"

  }
];

export default function Client({doctorsData, teamLink}) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <ImageSpaceContent bg={`gray_bg`} reverse={true} ImageSpaceContentData={AchievementsData}/>
      <DoctorsSlider link={teamLink}
      title="Our Experts"
      text="Meet and talk to our experts !"
      doctorsData={doctorsData}/>
      <Cta paddingTop={0} CtaData={InfraData}/>
      <Treatment id="treatments" 
      treatmentType="with_links"
      bg="gray_bg"
      title="Treatments and Procedures"
      treatmentData={treatmentData}/>
    </>
  );
}
