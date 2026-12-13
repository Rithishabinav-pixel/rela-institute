import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'oral-maxillofacial-surgery'
const PAGE_NAME = 'Dental Surgery'

export default function Client() {
  return (
    <section className={`common_section ${style.treatmentPage}`}>
        <div className={`container section_container ${style.container}`}>
            <TreatmentSidebar
                mode="links"
                items={treatmentLinks}
                deptSlug="dental-surgery"
                currentSlug={CURRENT_SLUG}
                title="Treatments & Procedures"
            />

<div className={style.content}>

{/* back to main department CTA  */}
<BackToDepartmentCTA pageName={PAGE_NAME} link="/department/dental-surgery" />


{/* page heading here  */}
<h1 className={style.pageHeading}>Department of Dental Surgery</h1>

{/* sub heading here  */}
<h2 className={style.subHeading}>Oral & Maxillofacial Surgery</h2>

{/* page contents here  */}
<p>Specializes in Surgery of face, mouth, and jaws. It is an internationally recognized surgical specialty. Oral and Maxillofacial surgeon is regional specialist surgeon treating entire Craniomaxillo facial complex and anatomical area of the mouth, jaws, face and skull as well as associated structure.</p>
<p>This speciality attends to all dental emergencies like RTA (Road Traffic Accidents) and trauma due to assault, fall and sports injuries. At Rela Hospital, our team provides treatment for</p>
<ul className='common_list'>
    <li>Maxillofacial trauma- Many individuals from RTA can fracture their facial bones. The lower jaw is most prone for fracture during injury. The other bones which can fracture are nasal bone, zygoma or cheek bone and upper jaw or maxilla. Oral and maxillofacial surgeons in joint with emergency physician and plastic surgeons can give you the first line of emergency treatment. It may include Airway maintenance, bleeding control, asepsis, tissue repair and reduction of fracture.</li>
    <li>Orthognathic surgery- Severe disproportion between upper and lower jaws are corrected by a procedure called orthognathic surgery where jaws can be pushed front or to the back to give a pleasing facial profile. Along-with orthognathic surgery, the patient also wear braces to correct the teeth alignment.</li>
    <li>Wisdom teeth & grossly decayed teeth removal – the wisdom teeth or the last molars which usually erupts after 18 yrs of age often get blocked inside the bone. The gums surrounding this tooth also swell and become painful causing a condition called pericoronitis. It requires tooth removal through incision and bone guttering. Oral surgeons at Rela Hospital offer the minimally invasive, less painful tooth removal procedures.</li>
</ul>
<h3>Surgical Procedure:</h3>
<p>Treatment will be performed on the Craniomaxillofacial complex: Mouth, jaws, face, neck and skull.</p>
<ul className='common_list'>
    <li>Head and neck Cancers: Micro vasular recontruction.</li>
    <li>Cancers operating head and neck</li>
    <li>Oral Cancers</li>
    <li>Salivary gland Cancers</li>
    <li>Nasal cavity and paranasal sinus cancers</li>
    <li>Thyroid cancers</li>
    <li>Skull base tumors</li>
    <li>craniofacial surgery</li>
    <li>Pediatric Maxillofacial surgery</li>
    <li>Cleft lip palate repair , surgery for craniosyntosis</li>
    <li>Cranio maxillofacial trauma</li>
    <li>Dento alveolar surgery :
        <ul className='common_list'>
            <li>Surgery to remove Impacted teeth</li>
            <li>Difficult tooth extraction</li>
            <li>Extraction for medically compromised patients</li>
            <li>Bone grafting</li>
            <li>Preprosthetic surgery</li>
        </ul>
    </li>
    <li>Dental Implants and Maxillofacial Implants for attaching craniofacial prosthesis and bone anchored hearing aids.</li>
    <li>Cosmetic Surgery Of Head And Neck Facelift, Browlift, Blepharoplasty, Otoplasty, Rhinoplasty, Septoplasty, Cheek Augmentation, Chin Augmentation, Genioplasty, Neck Liposuction, Lip Enchancement, Injectable Cosmetic Treatments like Botox, Fillers, Platelet Rich Plasma, Stem Cells, Chemical Peel, Mesotherapy</li>
    <li>Orthognathic surgery deformaties and Sleep apnea.</li>
</ul>

</div>

        </div>
    </section>
  )
}
