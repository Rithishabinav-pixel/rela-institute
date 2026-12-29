'use client';

import Accordion from "@/app/components/DepartmentComponents/Accordion/Accordion";
import ContentVectorImage from "@/app/components/DepartmentComponents/contentVectorImage/ContentVectorImage";
import ContentWithBgRight from "@/app/components/DepartmentComponents/ContentWithBgRight/ContentWithBgRight";
import ContentWithSubCards from "@/app/components/DepartmentComponents/ContentWithSubCards/ContentWithSubCards";
import Cta from "@/app/components/DepartmentComponents/Cta/Cta";
import FullImageContent from "@/app/components/DepartmentComponents/FullImageContent/FullImageContent";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";
import Specialities from "@/app/components/DepartmentComponents/Specialities/Specialities";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";


 const heroSectionData = {
        title:"Department of Neurology",
        content:"Rela Hospital’s Department of Neurology provides comprehensive evaluation and management of a wide range of neurological conditions. Our nervous system is an incredibly complex structure that transmits signals, communicates with different parts of our body, controls behaviour coordination, movement, and so much more.",
        image:"../department-images/neurology/department-of-neurology.png",
        expertLink:"/department/neurology/team"
    }

    const ImageContentData = {
        image:"../department-images/neurology/department-overview.png",
        title:"Department Overview",
        text:"Our nervous system is an incredibly complex structure that transmits signals, communicates with different parts of our body, controls behaviour coordination, movement, and so much more. Despite all the medical advancements, research and tons of studies, the human nervous system is a delicate part of the body and requires expert handling. Disorders of the nervous system is often caused due to functional problems occurring in the nerves. A neurologist employs a variety of diagnostic techniques to determine neurological illnesses and the affected region in order to prescribe a treatment regimen. Neurological disorders vary greatly by age and neurologists often specialize in one spectrum of the illness. Owing to the extensive and influential mechanism of the nervous system, neurological treatment is often multidisciplinary.<br/><br/>Dr. Rela Hospital’s Department of Neurology provides comprehensive evaluation and management of a wide range of neurological conditions. It has state of the art neurodiagnostic lab catering to different neurological disorders and 24 X 7 neuroradiological services for the finest neuro treatment in Chennai. It also has a dedicated neuro physiotherapy unit for patient rehabilitation. On the whole the department offers a holistic and empathetic environment for management of neurological diseases, making it one of the top neurology hospitals in Chennai."
    }

     const ContentWithBgRightData = {
        title:"What is a Neurologist?",
        text:"A specialist physician known as a neurologist treats disorders of the nervous system, such as the brain, spinal cord, and nerves. They identify, for example, conditions like epilepsy, strokes, and Alzheimer’s. Treatment usually involves the use of medication, therapy, or surgery aimed at promoting the neurological well-being in such patients.<br/><br/>It is recommended to consult a neurologist if you experience any of the following discomforts:",
        image:"../department-images/neurology/what-is-a-neurologist_.png",
        mobileImage:"../department-images/neurology/what-is-a-neurologist_-1.png",
        splitList:[
          {
            title:"",
            list:[
              "Confusion",
              "Dizziness",
              "Headache",
              "Seizures/Fits",
              "Loss of consciousness"
            ]
          },
          {
            title:"",
            list:[
              "Slurred Speech",
              "Coordination problems",
              "Muscle weakness",
              "Changes in sensation",
            ]
          },
        ],
        bottomText:"Although these problems might be indicative of an underlying neurological disorder, they are not exclusive to such diseases. Our neurologists will examine your symptoms and run a sequence of tests to understand the root cause of the issue and will direct you towards the right course of treatment."
    }

    const ContentWithSubCardsData = {
  title: "Supporting Every Step Towards Neurological Recovery",
  text:"Medical science has made monumental leaps in terms of treatment methodologies and the evolving technology has brought recovery all the more closer. Dr. Rela Hospital constantly updates our array of medical equipment and is always in sync with modern innovations. Our team of doctors also keep in touch with the latest research to provide the best care available in the world to all our patients. Recovery from neurological illness is demanding as emotional support also plays a notable role during treatment. In addition to medication and the associated treatment protocols, a patient suffering from neurological diseases requires an environment conducive to recovery. Dr. Rela Hospital believes in comprehensive care and we ensure that our patients receive all the care they need under our roof.<br/><br/>Neurological diseases often extend to the scope of other specialties as well. Our various diagnostic teams are a call away if patients require expert opinion. At Dr. Rela’s Institute and Medical Centre your nervous system is in safe hands. Our Neurology Department is one of the finest in the country. Comprehensive care coupled with years of experience is the backbone of our quality services and our results are testament to our commitment.",
  list: [],
  image: "../department-images/neurology/supporting-every-step-towards-neurological-recovery.png",
  departments: [
    {
      icon: "paediatric-neurology.svg",
      name: "Paediatric Neurology",
      link: "/department/institute-of-advanced-paediatrics/paediatric-neurology"
    },
    {
      icon: "neurosurgery.svg",
      name: "Neurological Disorders",
      link: "/articles/neurological-disorders-causes-symptoms-diagnosis-and-treatment"
    }
  ],

}

 const whyChooseData = {
        image:"../department-images/neurology/milestones.png",
        title:"Milestones",
        text:"",
        list:[
          "The Department of Neurology has emergency stroke services catering to the neighbourhood hospitals. Many patients have benefitted with the comprehensive stroke care that they received resulting in improvement of neurological deficits.",
          "All our neurointerventional procedures have been successful with patients having a better quality of life.",
          "Regular Botox injections are done with many patients having dramatic improvement and a better quality of life.",
          "We also have 24/7 plasma exchange facilities available resulting in prompt and immediate treatment for polyradiculoneuropathies. Many patients have benefitted from this and have achieved complete power restoration."
        ]
    }


    const SpecialitiesData = {
  title:"Specialities",
  text:"Explore the range of neurological care for conditions affecting the brain, spinal cord and nerves, guided by expertise and a comprehensive approach to treatment.",
  buttonLink:"",  
  lists: [{
    icon:"/assets/images/sample-ceo-icon.svg",
    title:"Department of Paediatric Neurology",
    link:"/department/institute-of-cardiac-sciences/heart-transplantation"
  },
  
    ]
  }



  const CtaData = {
    title: "Explore Our<br/><span> Infrastructure</span>",
    content: "Discover our advanced nuclear medicine facilities, state-of-the-art imaging systems and specialised treatment technologies designed to support accurate diagnosis and personalised patient care.",
    link: "/department/neurology/infrastructure-and-technology",
    linkText: "View Infrastructure",
    desktopImage: "your-care.svg",
    mobileImage: "your-care-m.svg"
};


  const treatmentData = [
  {
    title: "Electroencephalogram (EEG)",
    content: "An electroencephalogram (EEG) is an electrophysiological test used to monitor and record brain activity. Electrodes placed on the scalp detect the small electrical signals produced by the brain. During the test, the technician may introduce controlled changes in the environment to observe the brain's responses. EEG is primarily used to help detect and evaluate epilepsy."
  },
  {
    title: "Electromyography (EMG)",
    content: "Electromyography (EMG) is an electrodiagnostic technique used to assess the health of muscles and the nerves controlling them. During the test, small needle electrodes are inserted into selected muscles to record their electrical activity. Another type of EMG uses electrode stickers placed on the skin to measure electrical signals and assess nerve and muscle function."
  },
  {
    title: "Nerve Conduction Studies",
    content: "A Nerve Conduction Study (NCS), also known as a Nerve Conduction Velocity (NCV) test, helps identify and evaluate damage to the peripheral nerves that branch out from the brain and spinal cord. The test measures how quickly electrical impulses travel through the nerves using electrode patches attached to the skin. It is particularly useful in evaluating conditions such as carpal tunnel syndrome and Guillain-Barré syndrome."
  },
  {
    title: "Lumbar Puncture",
    content: "A lumbar puncture, also known as a spinal tap, is a neurological procedure in which a sample of cerebrospinal fluid is collected from the lower back. The collected fluid is sent for laboratory analysis to help identify infections, subarachnoid haemorrhage, and inflammatory conditions. The area is numbed using a local anaesthetic before the procedure, which can generally be completed in under 45 minutes."
  },
  {
    title: "Diagnostic Tests",
    content: "Our neurologists perform a range of diagnostic tests to identify the underlying neurological condition and determine an appropriate treatment plan. These neurological assessments evaluate mental status, reflexes, sensation, autonomic nervous system function, cranial nerves, balance, and coordination."
  },
  {
    title: "Neuro-intervention",
    content: "Our state-of-the-art Catheterisation Laboratory (Cath Lab) supports a wide range of neurointerventional procedures. Our interventional neuroradiologists perform procedures such as mechanical thrombectomy, carotid balloon angioplasty and stenting, glue embolisation, and coiling of aneurysms and arteriovenous (AV) malformations."
  },
  {
    title: "Neuro-palliative Care",
    content: "Certain neurological conditions are progressive or cannot be cured, making symptom management and quality of life essential aspects of care. Our neuro-palliative care services focus on relieving symptoms, managing discomfort, providing supportive care, and improving the quality of life of patients living with serious or life-limiting neurological conditions."
  },
  {
    title: "Neuro-oncology",
    content: "The nervous system can be affected by malignant tumours, particularly in the brain and spinal cord. These neurological tumours require specialised diagnosis and treatment. Our oncologists and neurosurgeons work together to provide comprehensive care, including the diagnosis, treatment, and ongoing management of brain and spinal cord tumours."
  },
  {
    title: "Neuro-ophthalmology",
    content: "Neuro-ophthalmology is a subspecialty that combines neurology and ophthalmology to diagnose and manage visual problems caused by disorders of the nervous system. It focuses on conditions affecting the optic nerves, visual pathways, eye movements, and the neurological functions responsible for vision."
  }
];


 const FullImageContentData={
      bgImage:"../department-images/neurology/diseases-and-conditions.png",
      image:"../department-images/neurology/diseases-and-conditions-1.png",
      title:"Diseases and Conditions",
      text:"Neurological conditions, be it genetic or otherwise, usually exhibit symptoms much later than its onset. Therefore, diagnosis and mitigation of the problem is often delayed owing to this. The main aspect for proper recovery from neurological diseases is to seek right care at the right time. Early intervention is the key. In order to achieve this, the subtle signs of neurological disorders need to be familiarized and a medical professional should be consulted promptly on discovery. The effects of neurological disorders can manifest both physically and emotionally. A person afflicted with a neurological disease will exhibit one or more of the following symptoms:",
    link:"",
    linkText:"",
    list:[
      "Muscle weakness",
      "Partial or complete loss of sensation",
      "Partial or complete paralysis",
      "Degradation in cognitive ability",
      "Mild to moderate spasms or seizures"
    ]
    }


       const ContentVectorImageData = {
  title:"Lethargy and reduced alertness",
  text:"Emotional signs of an underlying neurological condition are often subtle and might be more challenging to decipher. Although not exclusive to neurological diseases, the most prevalent emotional signs are mood swings, depression and sudden bursts of anger.<br/><br/>At first glance, these symptoms do not have a significant impact on daily life. However, turning a blind eye to it could prove to be severely detrimental in the long run. If you or your loved ones exhibit any of the above, it is prudent to visit a specialist. Receiving the right care at the right time can significantly hasten recovery. At Dr. Rela Hospital, our specialists will thoroughly examine your condition and will ensure that you receive the necessary care to restore your health and lead a fulfilling life. We use advanced techniques and technologies to evaluate and treat both complex and common neurological disorders. We work with a team of doctors trained in various areas to determine the most appropriate treatment for your individual needs.",
  image:"../department-images/neurology/lethargy-and-reduced-alertness.png",
}


 const NeurologySubspecialitiesData = {
        image:"../department-images/neurology/neurology-subspecialities.png",
        title:"Neurology Subspecialities",
        text:"Owing to the complexity of our nervous system, neurologists specialize in certain areas following a fellowship training to narrow their focus. Our Neurologists come with years of experience which is essential for formulating the most effective treatment method. Neurological diseases, albeit affecting the same regions, manifest differently in each demographic. Therefore, neurologists specialize in diseases and treatment of neurological diseases that affect a particular demographic. For instance, the onset of neurological diseases such as autism, epilepsy and cerebral palsy occurs at a younger age and pediatric neurologists will be best equipped to deal with the disease.",
    }


   const subSpecialtiesData = [
  {
    title: "Behavioral Neurology",
    content: "Behavioral Neurology focuses on neurological conditions that affect behaviour, memory, cognition, and other aspects of brain function. These conditions can influence an individual's thinking, personality, emotions, and everyday activities."
  },
  {
    title: "Epilepsy",
    content: "Epilepsy is a neurological disorder characterised by recurrent seizures, which may involve fits, altered awareness, or unusual behaviour. Not every seizure indicates epilepsy. Our neurologists specialising in epilepsy focus on accurate diagnosis, evaluation, and appropriate treatment to help manage seizures."
  },
  {
    title: "Headache/Pain",
    content: "Headache and recurring migraines are common neurological conditions that can significantly affect everyday life. They may result from changes in nerve pathways and brain chemicals. Our specialists focus on identifying the underlying causes and providing appropriate treatment to manage Headache and related pain."
  },
  {
    title: "Movement Disorder",
    content: "Movement disorders affect the speed, control, and coordination of body movements and may manifest as tremors, stiffness, or slowed movements. Parkinson's disease is one of the most recognised movement disorders. Our neurologists specialise in evaluating and managing these conditions through appropriate therapeutic approaches."
  },
  {
    title: "Multiple Sclerosis (MS)",
    content: "Multiple Sclerosis (MS) is a disease affecting the central nervous system. It occurs when the immune system damages the protective sheath surrounding nerve fibres, disrupting communication between the brain and the rest of the body. Over time, this damage can lead to neurological symptoms and disability. Early diagnosis and appropriate treatment help manage the condition."
  },
  {
    title: "Neuro-infectious Disease",
    content: "Neuro-infectious diseases are infections that affect the brain, spinal cord, and other parts of the nervous system. They may be caused by bacteria, viruses, fungi, or other pathogens. Early diagnosis and specialist treatment are important to prevent complications and manage potentially serious neurological infections."
  },
  {
    title: "Neuro-muscular Disease",
    content: "Neuromuscular diseases affect the communication between nerves and muscles or the muscles themselves, potentially causing weakness, impaired movement, and reduced muscle function. Our neurologists focus on identifying the underlying cause and providing appropriate treatment and management strategies."
  }
];

const faqData = [
  {
    title: "Why should you consult a neurologist?",
    text: "If you have symptoms or medical concerns related to the nervous system, you should consult a neurologist. These may include Headache, seizures, memory problems, or conditions such as Parkinson's disease, multiple sclerosis, or neuropathies. Neurologists specialise in diagnosing and treating these disorders. Consulting a neurologist is important for proper evaluation, diagnosis, and management of neurological conditions."
  },
  {
    title: "What are the primary symptoms of neurological disorders?",
    text: "The primary symptoms of neurological disorders can vary depending on the specific condition. Common symptoms include Headache, seizures, weakness or numbness, memory problems, dizziness or loss of balance, vision problems, muscle tremors or spasms, changes in coordination, difficulty with speech or swallowing, and sensations such as tingling or pain. Since neurological disorders cover a wide range of conditions, symptoms may differ considerably. Consult a neurologist if you experience unusual neurological symptoms that persist or do not improve."
  },
  {
    title: "How common are autoimmune neurological disorders?",
    text: "The prevalence of autoimmune neurological disorders depends on the specific disease. Some conditions, such as multiple sclerosis (MS) and myasthenia gravis, are relatively more common, while others, including neuromyelitis optica and stiff person syndrome, are considered rare. The prevalence and risk factors can vary based on geographical region and population demographics. Consulting a neurologist can help establish an accurate diagnosis, understand individual risk factors, and determine appropriate treatment."
  },
  {
    title: "What does a neurologist do?",
    text: "A neurologist is a medical specialist who diagnoses and manages diseases affecting the nervous system, including the brain, spinal cord, and peripheral nerves. They treat conditions such as epilepsy, stroke, multiple sclerosis, Alzheimer's disease, and migraine. Neurologists develop individualised treatment plans that may include medications, rehabilitation, other therapies, or referral for surgical intervention when required. They also monitor patients to manage symptoms and improve their quality of life."
  },
  {
    title: "What are neurologist problems?",
    text: "Neurologists are medical specialists who diagnose and treat disorders related to the nervous system, which includes the brain, spinal cord, nerves, and muscles. Neurologist problems refer to the various neurological disorders and conditions that they diagnose and treat."
  },
  {
    title: "What are the top 10 neurological diseases?",
    text: "The top 10 neurological diseases include Alzheimer’s disease, Parkinson’s disease, multiple sclerosis, epilepsy, stroke, migraines, ALS, Huntington’s disease, peripheral neuropathy, and traumatic brain injury."
  },
  {
    title: "Can neurological problems be cured?",
    text: "The treatment and prognosis of neurological problems vary depending on the specific disorder. While some neurological conditions can be managed and controlled with medications and therapies, others may have no cure but can be treated to improve symptoms and quality of life."
  },
  {
    title: "Can neurological problems cause death?",
    text: "Some neurological problems, especially those affecting vital functions like breathing and heart rate, can be life-threatening. Conditions like severe strokes, traumatic brain injuries, and certain brain infections can lead to death if not treated promptly."
  },
  {
    title: "At what age are neurological conditions most common?",
    text: "Neurological conditions can occur at any age, but some may have age-specific prevalence. For instance, neurodegenerative disorders like Alzheimer’s and Parkinson’s disease are more common in older adults, while conditions like pediatric epilepsy or certain congenital neurological disorders are more prevalent in children."
  },
  {
    title: "Is neurological damage brain damage?",
    text: "Neurological damage refers to any impairment or injury to the nervous system, which includes the brain, spinal cord, and nerves. Brain damage is a type of neurological damage specifically affecting the brain."
  },
  {
    title: "What are the signs of brain damage?",
    text: "Signs of brain damage can include cognitive impairment, memory problems, difficulty speaking or understanding speech, changes in behaviour or personality, Headache, seizures, and motor function issues, depending on the severity and location of the brain damage."
  },
  {
    title: "Can the brain recover from damage?",
    text: "The brain has some capacity to recover from certain types of damage. This process is known as neuroplasticity, where the brain rewires and reorganises itself to compensate for the damaged areas. The extent of recovery depends on various factors, such as the cause of the damage, the individual’s overall health, and the specific brain regions affected. Rehabilitation, therapy, and treatments can also aid in the recovery process. However, the brain’s ability to recover is not infinite, and some damage may be permanent."
  },
  {
    title: "What are some common symptoms of neurological disorders?",
    text: `
      <p>Common symptoms of neurological disorders:</p>
      <ul class="common_list">
        <li>Headache</li>
        <li>Seizures</li>
        <li>Dizziness or balance problems</li>
        <li>Numbness or tingling in the limbs</li>
        <li>Muscle weakness or paralysis</li>
        <li>Memory problems or cognitive impairment</li>
        <li>Difficulty speaking or understanding speech</li>
        <li>Vision problems</li>
        <li>Tremors or involuntary movements</li>
        <li>Changes in coordination or gait</li>
        <li>Changes in behaviour or mood</li>
        <li>Sleep disturbances</li>
      </ul>
    `
  },
  {
    title: "How to diagnose neurological disorders?",
    text: `
      <p>Diagnosing neurological disorders involves a comprehensive evaluation by a qualified medical professional, typically a <b>neurologist.</b> The process may include:</p>
      <ul class="common_list">
        <li>Medical history: Gathering information about the patient’s symptoms, family history, and past medical conditions.</li>
        <li>Physical examination: Assessing the patient’s neurological function, reflexes, coordination, and sensory responses.</li>
        <li>Neurological tests: Conducting specific tests to evaluate the nervous system’s function, such as MRI, CT scans, EEG, nerve conduction studies, and lumbar puncture.</li>
        <li>Blood tests: Checking for certain markers or abnormalities that may indicate neurological issues.</li>
        <li>Cognitive assessments: Testing memory, cognitive abilities, and mental function to assess any cognitive impairment.</li>
        <li>Electromyography (EMG): Measuring electrical activity in muscles to diagnose neuromuscular disorders.</li>
      </ul>
    `
  },
  {
    title: "When should you consult a neurologist? What are some common neurological disorders?",
    text: "You should consider consulting a neurologist if you experience any persistent or concerning neurological symptoms, such as chronic Headache, unexplained seizures, weakness, numbness, or difficulties with movement or coordination. Additionally, if you have a family history of neurological disorders or have been referred by another healthcare professional, it’s advisable to seek a neurological evaluation."
  }
];

export default function Client() {
  return (
  <>
  
  <HeroSection heroSectionData={heroSectionData}/>
  <ImageContent ImageContentData={ImageContentData}/>
  <ContentWithBgRight bg={`gray_bg`} ContentWithBgRightData={ContentWithBgRightData}/>
   <ContentWithSubCards reverse={true} ContentWithSubCardsData={ContentWithSubCardsData}/>
   <ImageSpaceContent reverse={true} bg={`gray_bg`} ImageSpaceContentData={whyChooseData}/>
  <Specialities id="specialities" SpecialitiesData={SpecialitiesData}/>
 <Cta paddingTop={0} CtaData={CtaData}/>

  <Treatment id="treatments" 
     treatmentType="with_links"
     bg="" 
     cardBg={`gray_bg`}
     paddingTop={"no_padding_top"}
     title="Treatments and Procedures"
     text="Our treatment approaches combine clinical expertise, advanced techniques and coordinated care to address neurological conditions and support better patient outcomes."
     treatmentData={treatmentData}/>
 <FullImageContent  bg="gray_bg" FullImageContentData = {FullImageContentData}/>
  <ContentVectorImage ContentVectorImageData={ContentVectorImageData}/>
   <ImageSpaceContent bg={`gray_bg`} ImageSpaceContentData={NeurologySubspecialitiesData}/>
 <Accordion cardBg={`gray`} title="Some of the sub-specialties, we cater to are" AccordionData={subSpecialtiesData}/>
 <Accordion bg={`gray_bg`} positionStyle="single"  title="Frequently Asked Questions" AccordionData={faqData}/>


  </>
  );
}
