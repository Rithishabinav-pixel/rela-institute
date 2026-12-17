import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const PAGE_NAME = 'Neurosurgery'

export const treatmentLinks = [
  { name: "Treatments and Procedures", id: "top" },
  { name: "Treatment for Injuries and Medical Conditions Affecting the Spine and Brain", id: "brain-spine-injuries-and-conditions" },
  { name: "We treat the following conditions that affect the spine and spinal cord", id: "spine-and-spinal-cord-conditions" },
  { name: "Advanced Neurosurgery", id: "advanced-neurosurgery" },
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
<BackToDepartmentCTA pageName={PAGE_NAME} link="/department/neurosurgery" />

{/* page heading here  */}
<div id="top">
<h1 className={style.pageHeading}>Neurosurgery</h1>

{/* sub heading here */}
<h2 className={style.subHeading}>Treatments and Procedures</h2>
</div>

{/* page contents here */}

<h4 id="brain-spine-injuries-and-conditions">Treatment for Injuries and Medical Conditions Affecting the Spine and Brain</h4>
<ul className="common_list">
  <li>Neurotrauma</li>
  <li>Neuro-oncology
    <ul>
      <li>Glioma/Astrocytoma</li>
      <li>Meningioma</li>
      <li>Vestibular schwannoma</li>
      <li>Brainstem glioma</li>
      <li>Metastatic Brain tumour</li>
    </ul>
  </li>
  <li>Neurovascular
    <ul>
      <li>Aneurysm</li>
      <li>AVM</li>
      <li>Intracranial haemorrhage</li>
      <li>Cavernoma</li>
      <li>Moyamoya disease</li>
    </ul>
  </li>
  <li>Congenital/ Paediatric
    <ul>
      <li>Hydrocephalus</li>
      <li>Encephalocele</li>
      <li>Craniosynostosis</li>
      <li>Tumours</li>
    </ul>
  </li>
</ul>

<h4 id="spine-and-spinal-cord-conditions">We treat the following conditions that affect the spine and spinal cord</h4>
<ul className="common_list">
  <li>CVJ anomalies</li>
  <li>Spinal tumours
    <ul>
      <li>Intradural tumours</li>
      <li>Extradural tumours</li>
    </ul>
  </li>
  <li>Spinal vascular malformations
    <ul>
      <li>Spinal AVM</li>
      <li>Spinal AVF</li>
    </ul>
  </li>
  <li>Paediatric spine disorders
    <ul>
      <li>Spinal dysraphyism</li>
      <li>Syrinx- Syringo-subarachnoid shunt</li>
    </ul>
  </li>
  <li>Cervical radiculopathy</li>
  <li>Cervical herniated disc</li>
  <li>Spondylolisthesis</li>
  <li>Spinal stenosis</li>
</ul>
<p>Even if you do not see your condition listed above, we may still be able to help.</p>

<h4 id="advanced-neurosurgery">Advanced Neurosurgery:</h4>
<ul className="common_list">
  <li>Fully equipped dedicated state of art Neuro OT and Neuro ICU</li>
  <li>High End Microscope with FL-580, ICG</li>
  <li>High end Neuro-endoscope</li>
  <li>Intraoperative monitoring- Awake craniotomy, electrocorticography, SSEP, BAER, Nerve monitoring</li>
  <li>Neuro navigation</li>
  <li>Real time ICP monitoring</li>
  <li>Transcranial Doppler</li>
  <li>Minimal invasive spine procedure -like endoscopic discectomy, MIMS stabilization</li>
</ul>

</div>

        </div>
    </section>
  )
}
