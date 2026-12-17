import React from 'react';
import { treatmentLinks } from './treatmentLinks';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Institute of Neuro Sciences';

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
          <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/institute-of-neuro-sciences" />

          <div id="top">
            <h1 className={style.pageHeading}>
              Institute of Neuro Sciences: Treatments &amp; Procedures
            </h1>
          </div>

          <h2 id="diagnosis" className={style.subHeading}>Diagnosis</h2>
          <h3>Neuropathology &ndash; Precision Diagnostics</h3>
          <p>
            A dedicated neuropathology laboratory enhances diagnostic accuracy across
            all neurological and neurosurgical conditions.
          </p>
          <p><b>Neuropathology Services Include:</b></p>

          <h4 id="nerve-muscle-biopsy-services">Nerve &amp; Muscle Biopsy Services</h4>
          <ul className="common_list">
            <li>Peripheral nerve biopsy (for vasculitis, amyloid neuropathy, demyelinating neuropathies)</li>
            <li>Muscle biopsy (myopathies, dystrophies, inflammatory myositis, mitochondrial disorders)</li>
            <li>Special stains, immunohistochemistry, frozen sections</li>
            <li>Electron microscopy support (if applicable / optional)</li>
          </ul>

          <h4 id="neuroinflammation-infection-panel">Neuroinflammation &amp; Infection Panel</h4>
          <ul className="common_list">
            <li>Comprehensive Neuroencephalitis Panel</li>
            <li>Autoimmune encephalitis (NMDA-R, LGI1, CASPR2, GABA, AMPA, etc.)</li>
            <li>Paraneoplastic antibodies</li>
            <li>Viral encephalitis markers</li>
            <li>Immune-mediated demyelination markers (MOG, AQP4)</li>
            <li>Cytology, PCR-based testing, molecular profiling</li>
            <li>Rapid diagnosis for neurocritical care triage</li>
          </ul>

          <h4 id="epilepsy-surgery-pathology">Epilepsy Surgery Pathology</h4>
          <ul className="common_list">
            <li>Focal cortical dysplasia (FCD) classification</li>
            <li>Hippocampal sclerosis grading</li>
            <li>Low-grade epilepsy-associated tumours</li>
            <li>Gliosis &amp; developmental malformations</li>
            <li>Tailored reporting essential for prognosis and therapeutic planning</li>
          </ul>

          <h4 id="tumour-biopsy-diagnostics">Tumour &amp; Biopsy Diagnostics</h4>
          <ul className="common_list">
            <li>Intraoperative smear / frozen section</li>
            <li>Tumour typing with molecular markers</li>
            <li>Integrated WHO 2021 CNS tumour classification</li>
          </ul>

          <p>
            This integrated neuropathology unit is a major pillar of accuracy, safety,
            and precision in neurosurgical and neurological care.
          </p>

          <h2 id="treatments-and-procedures" className={style.subHeading}>Treatments and Procedures</h2>
          <h3>Our key specialities</h3>

          <h4 id="functional-neurosciences">Functional Neuro Sciences</h4>
          <ul className="common_list">
            <li>Deep Brain Stimulation (DBS) for Parkinson&rsquo;s disease, tremors &amp; dystonia</li>
            <li>Spinal Cord Stimulation (SCS) for chronic neuropathic pain</li>
            <li>Epilepsy Surgery resection surgery, SEEG-guided procedures, neuromodulation</li>
            <li>Neuromodulation therapies for movement, pain, and select psychiatric disorders</li>
          </ul>
          <p>
            Supported by experts in epileptology, movement disorders, and neuromodulation programming.
          </p>

          <h4 id="cerebrovascular-endovascular-neurosurgery">Cerebrovascular &amp; Endovascular Neurosurgery</h4>
          <h5>Open Cerebrovascular Surgery</h5>
          <ul className="common_list">
            <li>Aneurysm Clipping</li>
            <li>AVM Microsurgical Excision</li>
            <li>EC&ndash;IC Bypass Procedures</li>
            <li>Complex skull base vascular surgery</li>
          </ul>
          <h5>Endovascular Neurosurgery &amp; Neurointervention</h5>
          <ul className="common_list">
            <li>Aneurysm Coiling (Simple &amp; Balloon/ Stent-assisted)</li>
            <li>Flow Diverter Embolization for wide-neck, complex aneurysms</li>
            <li>Mechanical Thrombectomy for acute ischemic stroke (24/7 pathway)</li>
            <li>Intracranial &amp; Extracranial Stenting for carotid/vertebral stenosis</li>
            <li>AVM/AVF Embolization</li>
            <li>Tumour embolization</li>
          </ul>
          <p>
            This dual open&ndash;endovascular capability ensures precise and timely
            management of all cerebrovascular disorders.
          </p>

          <h4 id="neuro-oncology-skull-base-surgery">Neuro-Oncology &amp; Skull Base Surgery</h4>
          <p>Comprehensive tumour care including:</p>
          <ul className="common_list">
            <li>All types of brain tumours: gliomas, meningiomas, pituitary tumours, metastasis</li>
            <li>Spinal cord tumours: intramedullary, extramedullary, nerve sheath</li>
            <li>Skull base &amp; complex tumours using neuronavigation and microsurgery</li>
          </ul>
          <p>
            A dedicated Neuropathologist provides real-time diagnosis, including
            intraoperative smear/frozen section and molecular profiling for
            personalized treatment planning.
          </p>

          <h4 id="epileptology-neuromodulation">Epileptology &amp; Neuromodulation</h4>
          <ul className="common_list">
            <li>Long-term video EEG monitoring</li>
            <li>SEEG implantation &amp; mapping</li>
            <li>Medically refractory epilepsy surgery</li>
            <li>VNS, RNS &amp; DBS for epilepsy</li>
            <li>Paediatric &amp; adult epilepsy pathways</li>
            <li>Integrated pre- and post-surgical rehabilitation</li>
          </ul>

          <h4 id="movement-disorders-clinic">Movement Disorders Clinic</h4>
          <p>Management &amp; advanced interventions for:</p>
          <ul className="common_list">
            <li>Parkinson&rsquo;s disease</li>
            <li>Tremors</li>
            <li>Dystonia</li>
            <li>Ataxia</li>
            <li>Spasticity management (Botulinum toxin therapy, intrathecal pump evaluation)</li>
            <li>DBS programming &amp; gait analysis</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
