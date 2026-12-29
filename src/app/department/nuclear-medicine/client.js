'use client';

import Accordion from "@/app/components/DepartmentComponents/Accordion/Accordion";
import BgImageFixedSection from "@/app/components/DepartmentComponents/BgImageFixedSection/BgImageFixedSection";
import ContentVectorImage from "@/app/components/DepartmentComponents/contentVectorImage/ContentVectorImage";
import ContentWithBgRight from "@/app/components/DepartmentComponents/ContentWithBgRight/ContentWithBgRight";
import ContentWithSubCards from "@/app/components/DepartmentComponents/ContentWithSubCards/ContentWithSubCards";
import Cta from "@/app/components/DepartmentComponents/Cta/Cta";
import FullImageContent from "@/app/components/DepartmentComponents/FullImageContent/FullImageContent";
import FullImageRightContent from "@/app/components/DepartmentComponents/FullImageRightContent/FullImageRightContent";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import IconBoxGrid from "@/app/components/DepartmentComponents/IconBoxGrid/IconBoxGrid";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";


 const heroSectionData = {
        title:"Department Of Nuclear Medicine & Theranostics",
        content:"The Department of Nuclear Medicine and Theranostics at Rela Hospital brings together molecular imaging, radionuclide therapy, and multidisciplinary clinical decision-making within a single continuum — from initial diagnosis and staging, through personalised treatment planning and therapy, to structured response assessment.",
        image:"../department-images/nuclear-medicine/department-of-nuclear-medicine-&-theranostics.png",
        expertLink:"/department/nuclear-medicine/team"
    }

    const ImageContentData = {
        image:"../department-images/nuclear-medicine/department-overview.png",
        title:"Department Overview",
        text:"Nuclear medicine is a branch of medical imaging and therapy that uses small, carefully measured amounts of radioactive tracers to visualise how organs and tissues are functioning at a molecular level — rather than relying only on structural imaging such as Xray or CT.<br/><br/>Molecular imaging techniques such as PET/CT and SPECT/CT allow physicians to detect disease activity, assess how a condition is behaving biologically, and identify specific molecular targets within a tumour or organ system, often before structural changes become apparent on other scans.<br/><br/>Theranostics combines this diagnostic capability with targeted therapy. The underlying principle is straightforward: image the target, identify the right patient, treat the target, and assess response. A molecular imaging scan first confirms whether a specific biological target — a receptor or protein expressed by the disease — is present in sufficient amount. If confirmed, a matched radioactive therapeutic agent is then used to deliver treatment directly to those same cells, and follow-up imaging is used to assess how the disease has responded.<br/><br/>This integration allows the department to support more individualised treatment decisions, made in collaboration with a patient’s treating oncologist, surgeon, or physician, and reviewed through multidisciplinary discussion where appropriate."
    }

        const IconBoxGridData = {
        title:"Why Patients Turn to Rela for Liver Care",
        cards:[
            {
                icon:"../department-icons/nuclear-medicine/Diagnostic Molecular Imaging.svg",
                title:"Diagnostic Molecular Imaging",
                text:"PET/CT, SPECT/CT, and organ-specific scintigraphy studies"
            },
            {
                icon:"../department-icons/nuclear-medicine/Oncology Imaging.svg",
                title:"Oncology Imaging",
                text:"Cancer detection, staging, restaging, and response assessment"
            },
            {
                icon:"../department-icons/nuclear-medicine/Theranostics.svg",
                title:"Theranostics",
                text:"Radionuclide therapies matched to molecular imaging findings"
            },
            {
                icon:"../department-icons/nuclear-medicine/Personalised Radionuclide Therapy Planning.svg",
                title:"Personalised Radionuclide Therapy Planning",
                text:"dosimetry and multidisciplinary treatment planning, where available"
            }
        ]
    }


const faqData = [
    {
        title: "What is PET/CT?",
        content: "PET/CT (Positron Emission Tomography–Computed Tomography) is a combined scan that overlays functional (molecular) information from a PET tracer onto detailed anatomical images from CT in a single imaging session. It helps detect areas of abnormal metabolic or receptor activity, which may represent tumour tissue, infection or inflammation. Common indications include cancer diagnosis, staging, restaging, treatment response assessment and selected infection and inflammation work-ups. It helps guide treatment decisions by distinguishing active disease from scar tissue or treated areas and identifying disease that may not be visible on structural imaging alone."
    },
    {
        title: "What is PET/MRI?",
        content: "PET/MRI is a dedicated imaging modality that combines PET's molecular information with MRI's superior soft-tissue contrast. It is useful in selected neurological, pelvic and hepatic indications and is available as a separate modality alongside PET/CT."
    },
    {
        title: "What is SPECT/CT?",
        content: "SPECT/CT (Single Photon Emission Computed Tomography–CT) is a functional imaging technique that uses gamma-emitting tracers fused with CT images for precise anatomical localisation. It is used for bone scintigraphy, thyroid and parathyroid imaging, renal imaging, cardiac perfusion and other clinical applications."
    },
    {
        title: "What is a Whole-Body Bone Scintigraphy?",
        content: "Whole-Body Bone Scintigraphy detects areas of abnormal bone turnover. It is commonly used to evaluate suspected bone metastases, unexplained bone pain and selected orthopaedic and infective conditions."
    },
    {
        title: "What is Renal Scintigraphy?",
        content: "Renal Scintigraphy, available in dynamic and static techniques, assesses individual kidney function, drainage and structural integrity. It is used to evaluate urinary obstruction, renal function before or after surgery and paediatric urological conditions. DTPA (filtration-based) and EC (Ethylenedicysteine, tubular-function-based) renography techniques are selected according to the clinical indication."
    },
    {
        title: "What is a Lung Perfusion Scan (MAA)?",
        content: "A Lung Perfusion Scan uses Tc-99m MAA (Macroaggregated Albumin) to assess pulmonary blood flow. It is commonly used to evaluate suspected pulmonary embolism and for pre-procedure planning in selected liver-directed therapies."
    },
    {
        title: "What is Hepatobiliary Scintigraphy?",
        content: "Hepatobiliary Scintigraphy evaluates gallbladder function and bile flow. It is useful in investigating suspected acute cholecystitis, bile leaks and biliary atresia in infants."
    },
    {
        title: "What is Thyroid Scintigraphy?",
        content: "Thyroid Scintigraphy assesses thyroid gland function and nodule activity. It supports the evaluation of hyperthyroidism and thyroid nodules."
    },
    {
        title: "What is Parathyroid Imaging?",
        content: "Parathyroid Imaging helps localise overactive parathyroid tissue before surgery in patients with hyperparathyroidism."
    },
    {
        title: "What is Myocardial Perfusion Imaging (MPI)?",
        content: "Myocardial Perfusion Imaging (MPI) assesses blood flow to the heart muscle at rest and during stress. It supports the evaluation of coronary artery disease and myocardial viability. Both exercise (treadmill) stress and pharmacological stress protocols are available, selected according to the patient's fitness for exercise and clinical suitability."
    },
    {
        title: "What is Infection/Inflammation Imaging?",
        content: "Infection and Inflammation Imaging helps locate occult infections, investigate fever of unknown origin and evaluate selected prosthetic or device-related infections."
    },
    {
        title: "What is Sentinel Lymph Node and Lymphatic Imaging?",
        content: "Sentinel Lymph Node and Lymphatic Imaging maps the lymphatic drainage pathway of a tumour. It is most commonly used in breast cancer and melanoma surgical planning."
    }
];


const FullImageRightContentData ={
  image:"../department-images/nuclear-medicine/oncology-imaging-1.png",
  bgImage:"../department-images/nuclear-medicine/oncology-imaging.png",
  title:"Oncology Imaging",
  text:"Molecular imaging plays a role across the full cancer care pathway:",
  list:[
    "<b>Detection</b> — identifying disease not always visible on structural imaging",
    "<b>Initial staging </b>— assessing the true extent of disease before treatment planning",
    "<b>Restaging</b> — reassessing disease extent after treatment",
    "<b>Recurrence detection</b> — identifying suspected relapse",
    "<b>Treatment planning</b> — informing surgical, radiation, or systemic therapy decisions",
    "<b>Response assessment</b> — evaluating how a tumour is responding to treatment",
    "<b>Prognostic assessment</b> — supporting risk stratification in selected cancers"
  ],
}

  const whyChooseData = {
        image:"../department-images/nuclear-medicine/tracers-used,-depending-on-clinical-indication-and-availability.png",
        title:"Tracers used, depending on clinical indication and availability",
        text:"",
        list:[
          "¹⁸F-FDG — the most widely used PET tracer, reflecting glucose metabolism, applicable across many cancer types",
          "⁶⁸Ga/¹⁸F-PSMA — targets prostate-specific membrane antigen, used in prostate cancer",
          "⁶⁸Ga-DOTATATE — targets somatostatin receptors, used in neuroendocrine tumours",
          "¹⁸F-FDOPA — used in selected neuroendocrine and neurological indications"
        ]
    }


    const theranosticsData = [
    {
        title: "What is Radioiodine (I-131) Therapy?",
        content: "Radioiodine (I-131) Therapy is a targeted treatment for iodine-avid thyroid tissue. It is used in differentiated thyroid cancer for post-surgical ablation or treatment of recurrent or metastatic disease, as well as in selected benign hyperthyroid conditions. Thyroid cells selectively absorb iodine, allowing radioactive iodine to deliver targeted radiation to these cells. Patient selection is guided by histopathology, surgical findings, and thyroid function and imaging assessments."
    },
    {
        title: "What is Lu-177 PSMA Therapy?",
        content: "Lu-177 PSMA Therapy is a targeted radionuclide treatment for appropriately selected patients with metastatic castration-resistant prostate cancer, typically following standard hormonal therapy and chemotherapy. A PSMA-targeting molecule carrying Lutetium-177 binds to PSMA-expressing cancer cells and delivers localised radiation. Eligibility is confirmed through pre-therapy PSMA PET/CT to verify adequate target expression. Imaging is also used to monitor treatment response over subsequent cycles."
    },
    {
        title: "What is Lu-177 DOTATATE / DOTATOC Therapy (PRRT)?",
        content: "Lu-177 DOTATATE / DOTATOC Therapy, also known as Peptide Receptor Radionuclide Therapy (PRRT), is a targeted treatment for appropriately selected patients with neuroendocrine tumours of the gastrointestinal tract, pancreas and lungs. A somatostatin receptor-targeting peptide carrying Lutetium-177 binds to receptor-expressing tumour cells and delivers targeted radiation. Patient eligibility is confirmed through pre-therapy DOTATATE PET/CT. Treatment is typically administered as a course of cycles at defined intervals, with imaging and biochemical monitoring between cycles."
    },
    {
        title: "What is Yttrium-90 Radioembolisation (SIRT) / SIR-Spheres?",
        content: "Yttrium-90 Radioembolisation, also known as Selective Internal Radiation Therapy (SIRT), is a targeted treatment for primary liver cancer or liver-dominant metastatic disease that is not amenable to surgery. Yttrium-90 microspheres are delivered through the hepatic artery, concentrating radiation within the blood vessels supplying the tumour. Before the procedure, hepatic angiography and a Tc-99m MAA mapping scan are performed to assess feasibility, calculate dosimetry and identify potentially unsafe extrahepatic shunting."
    },
    {
        title: "What is Y-90 Hydroxyapatite Radiosynovectomy?",
        content: "Y-90 Hydroxyapatite Radiosynovectomy is a targeted treatment for chronic, recurrent joint synovitis, including cases associated with haemophilic arthropathy, rheumatoid arthritis or pigmented villonodular synovitis that have not responded adequately to conservative treatment. Yttrium-90 hydroxyapatite particles are injected directly into the affected joint space, delivering localised radiation to reduce inflamed synovial tissue, recurrent joint bleeding and inflammation. Patient selection is determined through assessment by the orthopaedic or rheumatology team in consultation with nuclear medicine specialists."
    },
    {
        title: "What is I-131 MIBG Therapy?",
        content: "I-131 MIBG Therapy is a targeted radionuclide treatment for selected MIBG-avid neuroendocrine conditions, including neuroblastoma, pheochromocytoma and paraganglioma. MIBG (metaiodobenzylguanidine) labelled with Iodine-131 is selectively taken up by tumour cells through the noradrenaline transporter, delivering targeted radiation. Eligibility is confirmed through pre-therapy diagnostic MIBG scintigraphy."
    },
    {
        title: "What is Lu-177 EDTMP Therapy for Bone Pain Palliation?",
        content: "Lu-177 EDTMP Therapy is a targeted treatment for patients with painful, widespread skeletal metastases, commonly arising from prostate or breast cancer, when pain is not adequately controlled with standard analgesia. Lu-177 EDTMP localises to areas of increased bone turnover at metastatic sites and delivers targeted radiation to help relieve pain. Patient selection is guided by bone scintigraphy demonstrating tracer-avid metastatic disease."
    },
    {
        title: "What is Ac-225 PSMA Therapy (Targeted Alpha Therapy)?",
        content: "Ac-225 PSMA Therapy is a targeted alpha-radionuclide treatment for appropriately selected patients with metastatic castration-resistant prostate cancer, including selected patients who have had an inadequate response to Lu-177 PSMA Therapy. An alpha-emitting radionuclide, Actinium-225, is attached to a PSMA-targeting molecule that binds to PSMA-expressing cancer cells and delivers high-energy, short-range alpha radiation. Patient selection is confirmed through pre-therapy PSMA PET/CT and multidisciplinary review, particularly in patients previously treated with Lu-177 PSMA therapy."
    }
];


  const ContentWithBgRightData = {
        title:"Personalised Radionuclide Therapy Planning",
        text:"Radionuclide therapy at the department is approached as an individualised process:",
        image:"../department-images/nuclear-medicine/personalised-radionuclide-therapy-planning.png",
        mobileImage:"../department-images/nuclear-medicine/personalised-radionuclide-therapy-planning-1.png",
        splitList:[
          {
            title:"",
            list: [
    "Target identification — confirming the relevant molecular target through diagnostic imaging",
    "Patient selection — assessed jointly by nuclear medicine and the referring specialist",
    "Dosimetry — where appropriate and available, estimating radiation dose to tumour and critical organs to guide treatment planning",
    "Personalised treatment planning — determined through multidisciplinary discussion",
    "Targeted radiation delivery — administered under radiation safety protocols",
    "Response assessment — via follow-up imaging and relevant biomarkers",
    "Repeat treatment decisions — based on documented response and tolerability"
]
          },
          
        ],
        splitType:'',
        bottomText:"All therapy decisions are made following appropriate multidisciplinary clinical evaluation, not by the Nuclear Medicine department in isolation."
    }


     const multidisciplinaryData = {
        image:"../department-images/nuclear-medicine/multidisciplinary-care.png",
        title:"Multidisciplinary Care",
        text:"The department works closely with medical oncology, surgical oncology, radiation oncology, urology, endocrinology, gastroenterology, hepatobiliary surgery, cardiology, neurology, radiology, pathology, and radiation safety/medical physics teams.<br/><br/>This collaborative structure supports more informed patient selection, coordinated treatment planning, and consistent follow-up — particularly for patients being considered for theranostic therapy, where imaging findings, histopathology, and clinical status are reviewed together before a treatment decision is made.",
      
    }

    const ContentVectorImageData = {
  title:"Why Choose Our Nuclear Medicine & Theranostics Centre?",
  text:"",
  image:"../department-images/nuclear-medicine/why-choose-our-nuclear-medicine-&-theranostics-centre_.png",
  list:[
    "Integrated diagnostics and therapy within a single department, supporting continuity of care",
    "Multidisciplinary clinical decision-making for therapy candidacy and planning",
    "Access to a range of molecular imaging modalities, subject to institutional availability Radionuclide therapies matched to confirmed molecular targets, not offered as one-size-fits-all treatment",
    "A surgery-less, targeted treatment option for appropriately selected patients, delivered without an operative procedure",
    "Radiation safety protocols aligned with regulatory requirements",
    "Coordinated patient support throughout diagnosis, therapy, and follow-up",
    "Collaboration with specialist oncology, endocrinology, urology, and other clinical teams"
  ]
}

const CtaData = {
    title: "Explore Our<br/><span> Infrastructure</span>",
    content: "Discover our advanced nuclear medicine facilities, state-of-the-art imaging systems and specialised treatment technologies designed to support accurate diagnosis and personalised patient care.",
    link: "/department/nuclear-medicine/infrastructure-and-technology",
    linkText: "View Infrastructure",
    desktopImage: "your-care.svg",
    mobileImage: "your-care-m.svg"
};


const BgImageFixedSectionData = {
  bgImage:"../department-images/nuclear-medicine/for-referring-physicians.png",
  image:"../department-images/nuclear-medicine/for-referring-physicians-1.png",
  title:"For Referring Physicians",
  text:"The Department of Nuclear Medicine and Theranostics welcomes referrals for diagnostic molecular imaging and theranostic evaluation.",
  boldText:"Consider referral when:",
  list:[
    "Structural imaging is inconclusive or additional functional/molecular information is required",
    "Cancer staging, restaging, or recurrence assessment is needed",
    "A patient may be a candidate for radionuclide therapy (e.g., confirmed PSMA-avid metastatic prostate cancer, or neuroendocrine tumours being considered for PRRT)",
    "Evaluation of thyroid, parathyroid, renal, hepatobiliary, or cardiac function is clinically indicated"
  ]
}

const ContentWithSubCardsData = {
  title: "Please provide at referral, where available",
  text:"Multidisciplinary discussion: Cases being considered for radionuclide therapy are typically reviewed through multidisciplinary discussion; referring physicians are welcome to participate in or request this discussion for their patients.",
  list: [
   "Relevant clinical history and current treatment status",
   "Prior imaging (with reports, ideally with images for comparison)",
   "Relevant histopathology",
   "Renal and haematological parameters, where therapy is being considered",
  ],
  image: "../department-images/nuclear-medicine/please-provide-at-referral,-where-available.png",
  departments: [
    {
      icon: "renal-sciences.svg",
      name: "Renal Sciences",
      link: "/department/institute-of-renal-sciences"
    },
    {
      icon: "radiation-oncology.svg",
      name: "Radiology and Imaging Services",
      link:"/department/interventional-radiology-and-imaging-services"
    }
  ],
  contactDetail:{
    title:"To refer a patient or discuss a case",
    mobile:"+91 9840059268",
    email:"nuclearmedicine@relainstitute.com"
  }
}

const TreatmentCtaData = {
    title: "Explore Advanced<br/><span>Treatment Options</span>",
    content: "Discover our specialised nuclear medicine treatments, offering targeted radionuclide therapies and personalised treatment approaches guided by advanced imaging and expert clinical care.",
    link: "/department/nuclear-medicine/treatment-and-procedures",
    linkText: "View Treatments",
    desktopImage: "your-care.svg",
    mobileImage: "your-care-m.svg"
};

   const FullImageContentData={
      bgImage:"../department-images/nuclear-medicine/diseases-and-conditions.png",
      image:"../department-images/nuclear-medicine/diseases-and-conditions-1.png",
      title:"Diseases and Conditions",
      text:"",
    link:"",
    linkText:"",
    list:[
      "Oncology Prostate cancer, including selected patients considered for targeted alpha therapy (Ac-225 PSMA) · Neuroendocrine tumours· Differentiated thyroid cancer. Metastatic bone disease, including bone pain palliation · Selected liver tumours. Neuroblastoma and other MIBG-avid neuroendocrine disorders (e.g., pheochromocytoma, paraganglioma)· Other cancers requiring molecular imaging",
      "Musculoskeletal / Rheumatological Chronic joint synovitis and related disorders considered for radiosynovectomy (e.g., haemophilic arthropathy, rheumatoid arthritis, pigmented villonodular synovitis)",
      "Endocrinology Thyroid disorders. Hyperthyroidism. Thyroid cancer. Parathyroid disorders",
      "Cardiology Myocardial perfusion and viability assessment",
      "Neurology Movement disorders, Dementia, inflammatory brain disorder",
      "Infection and Inflammation Fever of unknown origin. Occult infection. Inflammatory disorders. Selected prosthetic/device-related infections",
      "Other Renal function assessment. Hepatobiliary disorders. Lymphatic disorders. Sentinel lymph node mapping"
    ]
    }


  const accData = [
    {
        title: "What is Nuclear Medicine?",
        content: "Nuclear Medicine is a field of medicine that uses small amounts of radioactive tracers to evaluate how organs and tissues function and, in certain conditions, to deliver targeted radiation therapy."
    },
    {
        title: "What is a PET/CT scan?",
        content: "PET/CT is a combined imaging scan that shows both the function of tissues through a radioactive tracer and their anatomical structure through CT imaging. It is commonly used in cancer diagnosis, staging and treatment monitoring."
    },
    {
        title: "Is PET/CT safe?",
        content: "Yes. The radiation dose used in PET/CT is carefully calculated and regulated. The clinical information gained is generally considered to outweigh the small radiation exposure involved. Your physician can address any specific concerns before the scan."
    },
    {
        title: "What is theranostics?",
        content: "Theranostics is an approach that combines diagnostic imaging with targeted radionuclide therapy. The same molecular target is first identified through a diagnostic scan and then treated using a corresponding therapeutic radioactive agent."
    },
    {
        title: "How does radionuclide therapy work?",
        content: "Radionuclide therapy uses a radioactive substance designed to bind to a specific target on disease cells. It delivers radiation directly to these cells while limiting exposure to surrounding healthy tissue."
    },
    {
        title: "Is radionuclide therapy the same as chemotherapy?",
        content: "No. Chemotherapy uses medicines that affect rapidly dividing cells throughout the body, whereas radionuclide therapy delivers targeted radiation to cells expressing a specific molecular target."
    },
    {
        title: "Who is eligible for Lu-177 PSMA therapy?",
        content: "Appropriately selected patients with metastatic castration-resistant prostate cancer may be eligible if their tumours show sufficient PSMA expression on PET/CT. Treatment is typically considered after standard therapies, and final eligibility is determined by the treating team."
    },
    {
        title: "Who is eligible for PRRT?",
        content: "Patients with neuroendocrine tumours that demonstrate sufficient somatostatin receptor expression on DOTATATE PET/CT may be considered for Peptide Receptor Radionuclide Therapy (PRRT). Suitability is determined following evaluation by the multidisciplinary team."
    },
    {
        title: "What preparation is required before a nuclear medicine procedure?",
        content: "Preparation varies depending on the imaging study or treatment. It may include fasting, medication adjustments or specific hydration instructions. The nuclear medicine team will provide individual preparation guidelines before your appointment."
    },
    {
        title: "Can family members accompany patients?",
        content: "Yes. Family members may accompany patients, although certain restrictions may apply during or after radionuclide therapy administration for radiation safety reasons. The care team will explain any necessary precautions."
    },
    {
        title: "What radiation precautions are required after radionuclide therapy?",
        content: "Radiation safety precautions depend on the specific therapy and the dose administered. Patients receive individualised instructions regarding contact with others, personal hygiene and other necessary precautions. A radiation safety card may also be provided where applicable."
    },
    {
        title: "How long does radionuclide therapy take?",
        content: "Treatment duration varies depending on the type of radionuclide therapy. Some procedures are performed on an outpatient basis and take a few hours, while others may require a short inpatient stay. Your care team will confirm the expected duration in advance."
    },
    {
        title: "How is treatment response assessed?",
        content: "Treatment response is assessed through a combination of follow-up imaging, relevant blood tests or biomarkers and clinical evaluation. The timing and type of assessment depend on the specific therapy and the patient's clinical condition."
    },
    {
        title: "Does PET/CT or radionuclide therapy replace surgery or chemotherapy?",
        content: "Not routinely. Molecular imaging and radionuclide therapy are used alongside and in coordination with other standard treatments, including surgery, chemotherapy and external radiation therapy. The appropriate treatment combination depends on individual clinical evaluation and multidisciplinary recommendations."
    }
];


export default function Client() {
  return (
   <>
   
   <HeroSection heroSectionData={heroSectionData}/>
           <ImageContent ImageContentData={ImageContentData}/>
           <IconBoxGrid bgType="gray_bg" IconBoxGridData={IconBoxGridData}  />
           <Accordion noPaddingBottomMobile bg="" title="Molecular Imaging (Diagnostic Services)" cardBg="gray" AccordionData={faqData}/>
           <FullImageRightContent noPaddingMobile FullImageRightContentData={FullImageRightContentData}/>
                 <ImageSpaceContent reverse={true} ImageSpaceContentData={whyChooseData}/>
           <Accordion  bg="gray_bg" title="Theranostics" text="Theranostics applies the “image, select, treat, assess” principle to deliver radionuclide therapy matched to a confirmed molecular target, in appropriately selected patients following multidisciplinary evaluation. For eligible patients, this offers a targeted, surgeryless treatment option delivered through the bloodstream or direct administration, rather than an operative procedure." AccordionData={theranosticsData}/>
<ContentWithBgRight bg={``} ContentWithBgRightData={ContentWithBgRightData}/>
  <ImageSpaceContent bg="gray_bg" ImageSpaceContentData={multidisciplinaryData}/>
   <ContentVectorImage ContentVectorImageData={ContentVectorImageData}/>
   <Cta CtaData={CtaData}/>

<BgImageFixedSection BgImageFixedSectionData={BgImageFixedSectionData}/>
 <ContentWithSubCards reverse={true} ContentWithSubCardsData={ContentWithSubCardsData}/>
 <Cta CtaData={TreatmentCtaData}/>
 <FullImageContent  bg="gray_bg" FullImageContentData = {FullImageContentData}/>
 <Accordion  positionStyle="single" cardBg={`gray`} title="Your Questions About Liver Care, Answered." AccordionData={accData}/>
 
   </>
  );
}
