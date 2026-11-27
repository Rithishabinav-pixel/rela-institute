import React from 'react';
import Link from 'next/link';
import { infraSidebar } from '../../infraSidebar';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';
import GalleryLightbox from '@/app/components/GalleryLightbox';

const galleryImages = [
  { id: 1, imagePath: '/assets/images/paediatric-faciomaxillary-surgery/paediatric-faciomaxillary-surgery-01.jpeg', altText: 'Paediatric Faciomaxillary Surgery gallery photo 1' },
  { id: 2, imagePath: '/assets/images/paediatric-faciomaxillary-surgery/paediatric-faciomaxillary-surgery-02.jpeg', altText: 'Paediatric Faciomaxillary Surgery gallery photo 2' },
  { id: 3, imagePath: '/assets/images/paediatric-faciomaxillary-surgery/paediatric-faciomaxillary-surgery-03.jpeg', altText: 'Paediatric Faciomaxillary Surgery gallery photo 3' },
  { id: 4, imagePath: '/assets/images/paediatric-faciomaxillary-surgery/paediatric-faciomaxillary-surgery-04.jpg', altText: 'Paediatric Faciomaxillary Surgery gallery photo 4' },
  { id: 5, imagePath: '/assets/images/paediatric-faciomaxillary-surgery/paediatric-faciomaxillary-surgery-05.jpg', altText: 'Paediatric Faciomaxillary Surgery gallery photo 5' },
  { id: 6, imagePath: '/assets/images/paediatric-faciomaxillary-surgery/paediatric-faciomaxillary-surgery-06.jpg', altText: 'Paediatric Faciomaxillary Surgery gallery photo 6' },
  { id: 7, imagePath: '/assets/images/paediatric-faciomaxillary-surgery/paediatric-faciomaxillary-surgery-07.jpg', altText: 'Paediatric Faciomaxillary Surgery gallery photo 7' },
  { id: 8, imagePath: '/assets/images/paediatric-faciomaxillary-surgery/paediatric-faciomaxillary-surgery-08.jpg', altText: 'Paediatric Faciomaxillary Surgery gallery photo 8' },
  { id: 9, imagePath: '/assets/images/paediatric-faciomaxillary-surgery/paediatric-faciomaxillary-surgery-09.jpg', altText: 'Paediatric Faciomaxillary Surgery gallery photo 9' },
  { id: 10, imagePath: '/assets/images/paediatric-faciomaxillary-surgery/paediatric-faciomaxillary-surgery-10.jpeg', altText: 'Paediatric Faciomaxillary Surgery gallery photo 10' },
  { id: 11, imagePath: '/assets/images/paediatric-faciomaxillary-surgery/paediatric-faciomaxillary-surgery-11.jpeg', altText: 'Paediatric Faciomaxillary Surgery gallery photo 11' },
  { id: 12, imagePath: '/assets/images/paediatric-faciomaxillary-surgery/paediatric-faciomaxillary-surgery-12.jpg', altText: 'Paediatric Faciomaxillary Surgery gallery photo 12' },
]

const PAGE_NAME = "Women & Children's Hospital";
const DEPT_URL = "department/women-childrens-hospital"


export default function Client() {


  return (
    <section className={`common_section ${style.treatmentPage}`}>
      <div className={`container section_container ${style.container}`}>
        <TreatmentSidebar
          mode="links"
          items={infraSidebar}
          type="infra"
          title="Quick Links"
          deptSlug={DEPT_URL}
        />

       <div className={style.content}>
  <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/women-childrens-hospital" />

  <div id="top">
    <h1 className={style.pageHeading}>
      Paediatric Faciomaxillary Surgery
    </h1>
  </div>

  <h2 className={style.subHeading}>
    About the Department
  </h2>

  <p>
    The Cleft &amp; Craniofacial Centre is located on the 3rd and 4th floor
    of the administrative building. It&rsquo;s a comprehensive facility for
    taking care of children born with cleft lip and palate and other
    craniofacial deformities.
  </p>

  <p>
    This is a state of the art facility with more than 10 specialities
    integrated to look after these children and reassure parents even
    before birth when a deformity is diagnosed till the child completes his
    or her growth.
  </p>

  <h2 className={style.subHeading}>
    Our Team of Experts
  </h2>

  <p>
    Our specialists include plastic surgeon, maxillofacial surgeon, ENT
    surgeon, orthodontist, paediatric dentist, speech pathologist,
    audiologist, nutritionist, patient facilitators and administrators.
  </p>

  <p>
    Our patient and their family have access to all the specialists under
    one roof keeping the hospital visits to minimum.
  </p>

  <p>
    Operations are carried out at the top of the line surgical suites at
    this JCIA accredited hospital which puts the facility at par with the
    best operating facilities across the world.
  </p>

  <p>
    The surgical team takes great pride in getting the best outcome
    possible while doing their best to minimize adverse outcomes and
    complications.
  </p>

  <p>
    The team members have been trained from capable centres across the
    globe and presently are sought after as resource person for several
    workshops, conferences and other knowledge sharing platforms. They have
    several research projects and publications to their credit.
  </p>

  <h2 className={style.subHeading}>
    Out Patient Clinic Timings
  </h2>

  <p>Monday &amp; Thursday &ndash; 9 am to 4 pm</p>

  <p>Saturday &ndash; 9 am to 1 pm</p>

  <h2 className={style.subHeading}>
    Clinical Services Offered
  </h2>

  <h3>Craniofacial Anomalies</h3>

  <h4>The Orofacial Cleft</h4>

  <p>
    An orofacial cleft involves the lip, the tooth bearing part of the upper
    jaw and the hard and soft part of the palate. It affects the nose, the
    ear and the midface. It also affects the person&rsquo;s appearance,
    speech, swallowing, and hearing and causes intense physical and
    psychological suffering for the child and the family.
  </p>

  <p>
    <b>How does this happen?</b>
    <br />
    We know that the orofacial cleft happens due to failure of fusion of
    parts of the embryo between the 4th and 12th week of intrauterine life.
    Often the damage is already done even before the mother realises, she is
    pregnant. However, what we do not know is to tell for sure how it
    happens; leave alone predict it or reliably prevent it, though there are
    several suspect genetic and environmental factors. Our best bet yet
    seems to be to treat the baby once it&rsquo;s born since all the
    deformities are eminently correctable.
  </p>

  <h4>Secondary Deformities Following Primary Cleft Lip and Palate Repair</h4>

  <p>
    Unfortunately, in India like in many other parts of the developing
    world the quality of care varies widely. Several children have their
    lips and palates repaired and are never followed up. Even these
    operations are sometimes done inexpertly by surgeons who either have no
    interest in doing this delicate surgery or just do not have the
    necessary expertise. Because of this, we get patients from all over the
    country that had primary lip and palate repair and little else at other
    centres. So, we went one step ahead and developed a unique protocol to
    suit our situation to deal with these deformities with an integrated
    multi-disciplinary approach.
  </p>

  <p>
    Any child having speech problem in spite of cleft palate repair and
    speech therapy may need another surgery to improve the speech and
    reduce the nasality.
  </p>

  <h4>Rare Craniofacial Clefts</h4>

  <p>
    These are clefts of the face and facial bones resulting in major
    deformities of the face. Some of these defects may involve the eyelids
    and the child may not be able to cover the eyes completely resulting in
    loss of vision. Therefore, it is very essential to reconstruct these
    deformities soon after birth to preserve the vision.
  </p>

  <h3>Non-Cleft Craniofacial Anomalies</h3>

  <h4>Craniosynostosis</h4>

  <p>
    Due to arrest of growth in certain parts of the skull, it gets deformed
    leading to various shape and size of the head. It can either put
    pressure on the orbit leading to protrusion of eyeballs and/ or
    increase the pressure on the brain compromising the growth of the
    brain. Some of these children will have delayed development of brain by
    birth. The craniosynostosis release should be done ideally by the age of
    9 &ndash; 12 months. These surgeries are done either to improve the
    appearance or relieve the pressure on the brain or both.
  </p>

  <h4>Malpositioned Orbits</h4>

  <p>
    The orbit is the bone surrounding the eyeball. Abnormal growth of the
    skull can displace the orbits either outwardly with more space between
    the two eyes or rarely vice versa. The correction of malpositioned
    orbits needs major craniofacial surgery and often more than one
    surgery.
  </p>

  <h4>Facial Asymmetry</h4>

  <p>
    Facial asymmetry, a noticeable difference in features from one side of
    the face to the other happens due to less growth of bones (especially
    lower jaw), muscles and other soft tissue. Often this is associated
    with ear deformities, malposition of orbits and facial nerve paralysis.
    The treatment is planned according to the severity of the deformities.
    However, the latest technique of distraction osteogenesis has shown
    good results for these deformities during growth.
  </p>

  <h4>Ear Deformities</h4>

  <p>
    Various ear deformities are associated with craniofacial anomalies. The
    extent can vary from slightly smaller size to total absent ear. When
    one ear is deformed, most often hearing is near-normal. However,
    hearing screen should be done in all children with ear deformities.
    Children with bilateral involvement may need hearing aids. Ear
    reconstruction is usually done at the age of 8-10 years depending on the
    growth of the child. Minor deformities of the ear can be corrected
    during early childhood.
  </p>

  <h4>Facial Bone Deformities</h4>

  <p>
    Abnormal jaw and facial development can be genetic or acquired due to
    disease or injury. This results in facial deformities, unattractive jaw
    or teeth protrusion, difficulty in chewing, speech, and jaw function.
    &ldquo;Orthognathic&rdquo; means &ldquo;straight jaws&rdquo;, and
    orthognathic surgery corrects the jaws and facial deformities.
    Distraction Osteogenesis is another latest technique to correct these
    deformities during the growing phase. Most of these patients will need
    pre-operative and post-operative orthodontic treatment.
  </p>

  <h4>Temporomandibular Joint Ankylosis</h4>

  <p>
    Fusion of lower jaw joint following unnoticed trauma or infection in
    early childhood leads to this problem. This is commonly found in
    developing countries and the effect is disastrous. Child cannot open
    the mouth and the facial bones do not grow properly. These children
    will need multiple surgeries, first to open the mouth to be able to eat
    and speak properly and later to correct the facial deformities.
  </p>

  <h4>Tumours, Malformations and Facial Fractures</h4>

  <p>
    Advancements in craniofacial surgery now permit the surgeon to repair
    facial fractures with the least possible scarring. The best time to
    correct facial bone fractures is within the first few days of the
    injury. Old fractures, which are misaligned, can be improved by
    craniofacial reconstruction using advanced 3D technology. Tumours and
    vascular malformation of the face can also be addressed in a similar
    way.
  </p>

  <h2 className={style.subHeading}>
    Gallery
  </h2>

  <GalleryLightbox
    images={galleryImages}
    galleryClassName={style.imageGallery}
    cardsClassName={style.imageGallery}
    imageClassName={style.imageGalleryItem}
    heading={null}
  />
</div>


      </div>
    </section>
  );
}
