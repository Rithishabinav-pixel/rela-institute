'use client';

import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";

const heroSectionData = {
  title: "Centre for Hearing, Communication &amp; Swallow Sciences",
  content: "Centre for Hearing, communication & swallow sciences is one of the advanced centres to offer comprehensive acute and long-term care to people across age groups, from newborns to geriatrics, with hearing, speaking, swallowing and cognition issues which are important for the development of an individual.",
  image: "../department-images/centre-for-hearing-communication-swallow-sciences/centre-for-hearing,-communication-&-swallow-sciences.png",
  expertLink:"/doctors"
}

const ImageContentData = {
  image: "../department-images/centre-for-hearing-communication-swallow-sciences/department-overview.png",
  title: "Department Overview",
  text: "Centre for Hearing, communication &amp; swallow sciences is one of the advanced centres to offer comprehensive acute and long-term care to people across age groups, from newborns to geriatrics, with hearing, speaking, swallowing and cognition issues which are important for the development of an individual.<br/><br/>This centre works as a core multidisciplinary team consisting of Speech-Language Pathologists and Audiologists to provide inter-professional collaborative care to patients.<br/><br/>Speech Language Pathologists are highly specialised experts involved in identifying, evaluating and treating people with all types of speech, language, social communication, cognitive-communication and swallow disorders.<br/><br/>Audiologists are experts involved in the diagnosis &amp; management of hearing and balance disorders of various origins.<br/><br/>Our experts work closely with Neurologists, Neurosurgeons, Surgical, Radiation, Medical Oncologists, Gastroenterologists, Otorhinolaryngologists, Cardio Thoracic, Critical Care, Internal Medicine, Paediatricians, Nuclear Medicine, Spine &amp; Orthopaedic Specialities."
}

const servicesData = [
  {
    title: "Healthy Hearing at Rela Hospital",
    html: "<p>Centre for Hearing, communication &amp; Swallow Sciences provides hearing health care of the highest calibre to people affected by hearing loss and listening challenges.</p><p>The specialists are uniquely skilled in addressing all ages’ hearing and communication needs with an upgraded Audiology lab with high-end Audiological equipment for assessment &amp; habilitation.</p><p>With the state-of-the-art technology available, the centre is equipped to perform</p><ul class=\"common_list\"><li>Universal New-born hearing screening at birth in babies as young as one day old &amp; High-risk babies</li><li>School-going children who have trouble focusing in academics due to hearing loss or auditory processing disorder</li><li>Pre &amp; post operative hearing evaluation for brain tumours</li><li>Baseline Hearing evaluation before delivery of Chemotherapy</li><li>Monitoring of hearing loss during chemotherapy</li><li>Annual hearing evaluations for people at risk for developing hearing loss due to noise exposure at the workplace</li><li>Hearing evaluation post trauma</li><li>Post-viral illness, Diabetes, Kidney diseases, ear infections</li><li>Age-related hearing loss</li></ul><p>We offer Hearing restoration &amp; Aural Habilitation using technologies such as hearing aids, Implantable hearing solutions.</p>"
  },
  {
    title: "Vestibular & Balance Clinic at Rela Hospital",
    html: "<p>The human ear also serves as an organ of body balance. As a result, one may experience dizziness with a change in posture or due to underlying nerve damage which can eventually result in a fall or injury.</p><p>The Specialists in the Balance clinic at Rela Hospital evaluate the disorders of balance &amp; provide treatment along with the other team of specialists in alleviating the condition.</p>"
  },
  {
    title: "Rela Hospital  Speech, Language, Swallow & Cognition Care",
    html: "<p>Centre for Hearing, Communication &amp; Swallow Sciences provides high-end care for individuals with multiple issues related to speech, communication &amp; cognitive abilities.</p>"
  },
  {
    title: "Deglutology",
    html: "<p>Disorders of swallowing can be extremely debilitating as they can interfere with the nutrition and health of an individual and lead to life-threatening complications such as recurrent chest infections.</p><p>At Rela Hospital, we provide rehabilitation for swallowing after a thorough clinical examination &amp; further imaging, if necessary, to understand the pathophysiology of swallowing.</p><p>Specialists work with the following population with swallowing disorders:</p><ul class=\"common_list\"><li>Head &amp; neck tumour/ cancer</li><li>Brain Stroke</li><li>Cardiac surgery</li><li>Head trauma</li><li>Cervical Spine injury/fixation</li><li>Neurodegenerative disorders – Motor Neuron diseases, Parkinson’s disease, Alzheimer’s disease, Ataxia</li><li>Gastro-Intestinal Disorders</li><li>Critical Illness Neuropathy</li><li>Developmental disorders, Eg. Cerebral Palsy, Autism, ADHD, Syndromes</li><li>Feeding issues in children</li><li>Early intervention for high-risk children</li><li>Congenital malformations</li><li>Dementia</li></ul><p>The Specialists are involved in recommending the mode of nutrition that is most suitable for the person &amp; rehabilitate to acquire the swallowing ability.</p>"
  },
  {
    title: "Speech & Language",
    html: "<p>Communication is an integral part of all living beings. This centre has been working towards facilitating communication in adults.</p><p>People who have lost the ability to speak and communicate due to:</p><ul class=\"common_list\"><li>Brain stroke</li><li>Head trauma</li><li>Developmental disorders, Eg. Cerebral Palsy, Autism, ADHD, Delayed speech</li><li>Presence of Tracheostomy</li><li>Throat cancer, Oral cancer</li><li>Brain tumour – Post Surgery/Radiation</li><li>Neurological disorders</li><li>Any other medical condition that impairs one’s ability to communicate &amp; interact verbally</li></ul>"
  },
  {
    title: "Vocology",
    text: "Voice disorders are common nowadays, especially among professional voice users. We have specialised software that helps analyse the acoustics of voice. Furthermore, our specialists trained in vocology provide recommendations to improve the aesthetics of voice for singers and other professional voice users."
  },
  {
    title: "Cognition",
    text: "This highly specialised centre is involved in evaluating and rehabilitating cognitive disorders. We perform a cognitive diagnostic evaluation along with brain functional imaging (FDG PET) for people with complaints of memory loss. In addition, our team provides cognitive rehabilitation to people with Alzheimer’s disease, Frontotemporal dementia, Post-traumatic cognitive disorders, Cognitive disorders of vascular origin, etc."
  },
  {
    title: "Brain Stimulation & Mapping",
    html: "<p>Our Specialists are involved in pre-operative &amp; intra-operative language evaluation in patients undergoing Awake Craniotomy for brain tumour excision, which helps the neurosurgeons avoid disabling language or communication deficits post-surgery.</p><p>The specialists are involved in pre-operative &amp; intra-operative speech assessment in patients with Parkinsons’ Disease undergoing Deep Brain Stimulation.</p>"
  },
  {
    title: "Paediatrics",
    html: "<p>The Speech Language Pathologists provide evaluation and treatment of a variety of disorders in the paediatric population, such as</p><ul class=\"common_list\"><li>Children having issues acquiring speech, developmental delay, autism spectrum disorder</li><li>Children with stuttering, misarticulation, voice disorders</li><li>Children with feeding &amp; swallowing disorders</li><li>Children with reading &amp; writing disorders</li></ul><p>After a thorough developmental assessment, the SLPs diagnose &amp; provide therapeutic interventions.</p>"
  }
]

const whyRelaData = {
  image: "../department-images/centre-for-hearing-communication-swallow-sciences/why-rela.png",
  title: "Why Rela",
  text: "Centre for Hearing, Communication &amp; Swallow Sciences at Rela Hospital serves as a holistic unit caring for people across age groups from birth to senescence multidimensionally, including Hearing, Speech, Swallow, Cognition, Development, and Communication making it one of its kind."
}

export default function Client() {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData} />
      <ImageContent ImageContentData={ImageContentData} />
      <Treatment id="treatments"         treatmentType="with_links"
        bg="gray_bg"
        title="Services"
        text="The centre provides in-patient, out-patient and on tele mode services as clinically indicated."
        treatmentData={servicesData} />
      <ImageSpaceContent ImageSpaceContentData={whyRelaData} />
    </>
  );
}
