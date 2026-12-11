import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const PAGE_NAME = 'Nuclear Medicine'

export const treatmentLinks = [
  { name: "Treatments and Procedures", id: "top" },
  { name: "Theranostics Patient Journey", id: "theranostics-patient-journey" },
  { name: "Therapy", id: "therapy" },
  {
    name: "PET/CT", id: "pet-ct",
    subLinks: [
      { name: "Oncologic F-18 FDG PET/CT", id: "oncologic-pet-ct" },
      { name: "Cardiac F-18 FDG PET", id: "cardiac-pet" },
      { name: "Neurologic F-18 FDG PET/CT", id: "neurologic-pet-ct" },
      { name: "F-18 FDG PET/CT for Infection and Inflammation", id: "infection-inflammation-pet-ct" },
    ]
  },
  {
    name: "SPECT/CT", id: "spect-ct",
    subLinks: [
      { name: "Skeletal System", id: "skeletal-system" },
      { name: "Nervous System", id: "nervous-system" },
      { name: "Endocrine System", id: "endocrine-system" },
      { name: "Gastrointestinal System", id: "gastrointestinal-system" },
      { name: "Renal System", id: "renal-system" },
      { name: "Cardiovascular System", id: "cardiovascular-system" },
      { name: "Lymphatic System", id: "lymphatic-system" },
      { name: "Respiratory System", id: "respiratory-system" },
      { name: "Tumour Imaging", id: "tumour-imaging" },
    ]
  },
]

export default function Client() {
  return (
    <section className={`common_section ${style.treatmentPage}`}>
        <div className={`container section_container ${style.container}`}>
            <TreatmentSidebar
                mode="anchors"
                items={treatmentLinks}
                title={treatmentLinks[0].name}
            />

<div className={style.content}>

{/* back to main department CTA  */}
<BackToDepartmentCTA pageName={PAGE_NAME} link="/department/nuclear-medicine" />


{/* page heading here  */}
<div id="top">
<h1 className={style.pageHeading}>Nuclear Medicine</h1>

{/* sub heading here */}
<h2 className={style.subHeading}>Treatments and Procedures</h2>
</div>

{/* page contents here */}

<h3 id="theranostics-patient-journey">Theranostics Patient Journey</h3>
<p><b>From Molecular Imaging to Targeted Treatment</b></p>
<ul className="common_list">
    <li><b>Clinical Evaluation:</b> Review of history, prior treatment and relevant reports.</li>
    <li><b>Molecular Imaging:</b> PET/CT or SPECT/CT to assess disease extent and target expression.</li>
    <li><b>Target/Receptor Confirmation:</b> Determining suitability for a matched radionuclide therapy.</li>
    <li><b>Multidisciplinary Treatment Decision:</b> Case reviewed with relevant specialists.</li>
    <li><b>Radionuclide Therapy:</b> Administered under supervised, radiation-safety-compliant conditions.</li>
    <li><b>Dosimetry and Radiation-Safety Assessment:</b> Performed where applicable.</li>
    <li><b>Follow-up Molecular Imaging and Clinical Response Assessment:</b> To guide further management.</li>
</ul>

<h3 id="therapy">Therapy</h3>
<p>Nuclear medicine offers targeted radionuclide treatments and therapeutic procedures for selected malignant, endocrine and other medical conditions.</p>
<ul className="common_list">
    <li>Palliative treatment of painful bone metastases.</li>
    <li>Iodine therapy for thyroid carcinoma.</li>
    <li>Radioiodine therapy for hyperthyroidism.</li>
    <li>Lutetium/Actinium therapy for neuroendocrine tumours.</li>
    <li>Lutetium/Actinium therapy for prostatic carcinoma.</li>
</ul>

<h3 id="pet-ct">PET/CT</h3>

<h4 id="oncologic-pet-ct">Oncologic F-18 FDG PET/CT</h4>
<ul className="common_list">
    <li>Benign versus malignant lesions.</li>
    <li>Cancer of Unknown Primary Site (CUPS).</li>
    <li>Staging of known malignancies.</li>
    <li>Therapy response assessment.</li>
    <li>Differentiating fibrosis from viable tumour.</li>
    <li>Detection of tumour recurrence.</li>
    <li>Radiation therapy planning.</li>
</ul>

<h4 id="cardiac-pet">Cardiac F-18 FDG PET</h4>
<ul className="common_list">
    <li>Assessment of viable or hibernating myocardium.</li>
    <li>Coronary Flow Reserve assessment.</li>
</ul>

<h4 id="neurologic-pet-ct">Neurologic F-18 FDG PET/CT</h4>
<ul className="common_list">
    <li>Evaluation of neurodegenerative dementia.</li>
    <li>Assessment of regional cerebral metabolism.</li>
    <li>Detection of epileptogenic focus.</li>
</ul>

<h4 id="infection-inflammation-pet-ct">F-18 FDG PET/CT for Infection and Inflammation</h4>
<ul className="common_list">
    <li>Investigation of long-standing fever or Pyrexia of Unknown Origin (PUO).</li>
    <li>Evaluation of unexplained physical or laboratory findings.</li>
</ul>

<h3 id="spect-ct">SPECT/CT</h3>

<h4 id="skeletal-system">Skeletal System</h4>
<p><b>Bone Scintigraphy</b></p>
<ul className="common_list">
    <li>Detection of bone metastases and arthritides.</li>
    <li>Evaluation of occult fractures, osteomyelitis and stress reactions or stress fractures.</li>
    <li>Assessment of avascular necrosis, bone infarcts and bone graft viability.</li>
    <li>Evaluation of reflex sympathetic dystrophy.</li>
    <li>Investigation of unexplained bone pain.</li>
</ul>

<h4 id="nervous-system">Nervous System</h4>
<p><b>Brain Perfusion SPECT</b></p>
<ul className="common_list">
    <li>Evaluation of cerebrovascular disease.</li>
    <li>Investigation of suspected dementia.</li>
    <li>Localization of epileptic foci.</li>
    <li>Assessment of suspected brain trauma.</li>
</ul>

<p><b>Brain Death Scintigraphy</b></p>
<ul className="common_list">
    <li>Assessment of brain blood flow in suspected brain death.</li>
</ul>

<h4 id="endocrine-system">Endocrine System</h4>
<p><b>Parathyroid (Sestamibi)</b></p>
<ul className="common_list">
    <li>Localization of hyperfunctioning parathyroid tissue.</li>
</ul>

<p><b>Thyroid Uptake/Scan</b></p>
<ul className="common_list">
    <li>Evaluation of thyrotoxicosis.</li>
    <li>Assessment of thyroid nodules.</li>
    <li>Detection of ectopic thyroid tissue.</li>
    <li>Evaluation of thyroglossal duct cysts.</li>
    <li>Investigation of congenital hypothyroidism.</li>
    <li>Assessment of functional thyroid tissue in neck or substernal masses.</li>
</ul>

<p><b>Thyroid Cancer I-131 Scan</b></p>
<ul className="common_list">
    <li>Detection of residual functioning thyroid tissue following surgery or ablative therapy.</li>
    <li>Detection of thyroid cancer metastases.</li>
</ul>

<h4 id="gastrointestinal-system">Gastrointestinal System</h4>
<p><b>Hepatobiliary (HIDA)</b></p>
<ul className="common_list">
    <li>Evaluation of functional biliary pain syndromes and gallbladder ejection fraction (GBEF).</li>
    <li>Investigation of acute cholecystitis.</li>
    <li>Assessment of biliary system patency, bile leakage and choledochal cysts.</li>
    <li>Differentiation of biliary atresia from neonatal hepatitis syndrome.</li>
    <li>Evaluation following biliary-enteric bypass or liver transplantation and assessment of bile reflux.</li>
    <li>Functional assessment before partial hepatectomy.</li>
    <li>Investigation of sphincter of Oddi dysfunction.</li>
</ul>

<p><b>Hepatic/Splenic (Colloid)</b></p>
<ul className="common_list">
    <li>Evaluation of focal nodular hyperplasia of the liver.</li>
    <li>Assessment of the reticuloendothelial system in patients with suspected liver disease.</li>
</ul>

<p><b>Liver Blood Pool Imaging</b></p>
<ul className="common_list">
    <li>Evaluation of liver haemangioma.</li>
</ul>

<p><b>Splenic Blood Pool Imaging</b></p>
<ul className="common_list">
    <li>Investigation of congenital asplenia or polysplenia.</li>
    <li>Evaluation of thrombocytopenia following splenectomy.</li>
</ul>

<p><b>Gastrointestinal Bleeding</b></p>
<ul className="common_list">
    <li>Localization of an actively bleeding gastrointestinal site.</li>
</ul>

<p><b>Meckel's Diverticulum</b></p>
<ul className="common_list">
    <li>Localization of ectopic gastric mucosa in a Meckel's diverticulum.</li>
</ul>

<p><b>Gastric Emptying/Motility</b></p>
<ul className="common_list">
    <li>Investigation of postprandial nausea and upper abdominal discomfort.</li>
    <li>Evaluation of suspected gastroparesis.</li>
    <li>Assessment of gastroesophageal reflux.</li>
</ul>

<h4 id="renal-system">Renal System</h4>
<p><b>Diuretic Renography</b></p>
<ul className="common_list">
    <li>Evaluation of pelviureteric junction obstruction (PUJO) and vesicoureteric junction obstruction (VUJO).</li>
    <li>Assessment of antenatally diagnosed hydronephrosis (HDN).</li>
</ul>

<p><b>ACE Inhibitor Renography</b></p>
<ul className="common_list">
    <li>Evaluation of renovascular hypertension.</li>
</ul>

<p><b>Renal Cortical (DMSA Scan)</b></p>
<ul className="common_list">
    <li>Investigation of acute pyelonephritis and renal scarring.</li>
    <li>Assessment of relative functioning renal mass.</li>
    <li>Localization of solitary or ectopic renal tissue.</li>
    <li>Evaluation of horseshoe kidneys.</li>
</ul>

<p><b>Radionuclide Cystography (DRCG)</b></p>
<ul className="common_list">
    <li>Evaluation of vesicoureteral reflux.</li>
    <li>Assessment of bladder dysfunction.</li>
</ul>

<h4 id="cardiovascular-system">Cardiovascular System</h4>
<p><b>Equilibrium Radionuclide Ventriculography (MUGA)</b></p>
<ul className="common_list">
    <li>Assessment of systolic and diastolic congestive heart failure (CHF).</li>
    <li>Monitoring cardiac function in patients undergoing chemotherapy.</li>
</ul>

<p><b>Myocardial Perfusion (Nuclear Cardiac Scan)</b></p>
<ul className="common_list">
    <li>Diagnosis of coronary artery disease (CAD).</li>
    <li>Assessment of the significance of angiographic lesions.</li>
    <li>Evaluation of viable ischaemic myocardium.</li>
    <li>Follow-up assessment of CAD after therapy.</li>
    <li>Evaluation of ischaemic or idiopathic cardiomyopathy.</li>
    <li>Risk stratification following myocardial infarction (MI).</li>
    <li>Preoperative cardiac risk assessment before major surgery.</li>
</ul>

<h4 id="lymphatic-system">Lymphatic System</h4>
<p><b>Lymphoscintigraphy</b></p>
<ul className="common_list">
    <li>Sentinel lymph node mapping in breast carcinoma and melanoma.</li>
</ul>

<h4 id="respiratory-system">Respiratory System</h4>
<p><b>Lung Scintigraphy</b></p>
<ul className="common_list">
    <li>Evaluation of pulmonary embolism.</li>
    <li>Assessment following lung transplantation.</li>
    <li>Preoperative evaluation before lung surgery.</li>
    <li>Assessment of right-to-left shunts.</li>
</ul>

<h4 id="tumour-imaging">Tumour Imaging</h4>
<p><b>Brain Tumour Imaging (MIBI)</b></p>
<ul className="common_list">
    <li>Differentiation of post-radiation fibrosis from viable tumour.</li>
</ul>

<p><b>Breast Scintigraphy (MIBI)</b></p>
<ul className="common_list">
    <li>Evaluation of breast cancer when mammography is nondiagnostic or equivocal.</li>
    <li>Assessment when MR mammography is indicated but cannot be performed due to technical factors.</li>
</ul>

<p><b>Somatostatin Receptor Scintigraphy</b></p>
<ul className="common_list">
    <li>Imaging of neuroendocrine tumours expressing somatostatin receptors.</li>
</ul>


</div>

        </div>
    </section>
  )
}
