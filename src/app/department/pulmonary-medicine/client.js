'use client';

import Accordion from "@/app/components/DepartmentComponents/Accordion/Accordion";
import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import Specialities from "@/app/components/DepartmentComponents/Specialities/Specialities";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";

 const heroSectionData = {
        title:"Department of Pulmonary Medicine",
        content:"At Rela Department of Pulmonary Medicine, we provide world-class patient care by combining our strengths in clinical care, research and education.",
        image:"../department-images/pulmonary-medicine/department-of-pulmonary-medicine.png",
        expertLink:"/department/pulmonary-medicine/team"
    }

    const ImageContentData = {
        image:"../department-images/pulmonary-medicine/department-overview.png",
        title:"Department Overview",
        text:"Department of Pulmonary Medicine at Rela Hospital provides world-class patient care by combining our strengths in clinical care, research and education. With a sizeable number of experienced pulmonologists, who are the <b>best doctors in Chennai</b>, allergists/immunologists, infectious disease experts and critical care specialists, the <b>Department of Pulmonary Medicine</b> staff diagnose and treat a wide spectrum of disorders in our outpatient offices, inpatient hospital floors, and intensive care units.<br/><br/>Our expertise in pulmonary and critical care medicine continues the department&rsquo;s tradition of delivering exceptional patient care by using innovative techniques, cutting-edge diagnostic tools and minimally invasive procedures. This has enabled our pulmonologists to establish a reputation for excellence and life-saving care that helps each of our patients breathe a little easier, making us the best chest hospital in Chennai."
    }

const pulmonaryInfoData = [
  {
    title: "Who is a Pulmonologist?",
    content: "A pulmonologist is a doctor who specialises in respiratory or lung disorders. They identify the conditions like asthma, COPD, and lung infections and prescribe the medication accordingly. They develop treatment plans, which most often involve medication and lifestyle changes, using tests and imaging. Pulmonologists focus on enhancing lung wellness and work with other doctors for holistic support."
  },
  {
    title: "What conditions can a pulmonologist diagnose and treat?",
    content: "A pulmonologist can diagnose and treat a wide range of respiratory or lung-related conditions, including but not limited to: Therefore, pulmonologists utilise several diagnostic tools to evaluate and manage these conditions so that the patient can breathe much easier and enhance their lung efficiency.",
    list: [
      "Asthma",
      "Chronic obstructive pulmonary disease (COPD)",
      "Pneumonia",
      "Bronchitis",
      "Interstitial lung disease",
      "Pulmonary fibrosis",
      "Lung infections",
      "Examples of sleep disorders such as sleep apnea",
      "Lung cancer",
      "Allergies affecting the respiratory system",
      "Pleural diseases",
      "Tuberculosis",
      "Pulmonary embolism",
      "Cystic fibrosis",
      "Occupational lung diseases",
    ],
  },
  {
    title: "What are some common symptoms of pulmonary disorders?",
    content: "Common symptoms of pulmonary disorders include:",
    list: [
      "Persistent cough",
      "Shortness of breath",
      "Chest pain or tightness",
      "Wheezing or noisy breathing",
      "Coughing up blood or mucus",
      "Fatigue",
      "Difficulty breathing during physical activity",
      "Recurrent respiratory infections",
    ]
  },
  {
    title: "Can pollution impact lung health?",
    content: "Yes, exposure to air pollution, industrial fumes, and other environmental toxins can harm lung health and increase the risk of respiratory conditions, particularly in vulnerable individuals like children and the elderly."
  },
  {
    title: "What are the tests done for diagnosing lung conditions?",
    content: "Diagnostic tests for lung conditions may include:",
    list: [
      "Chest X-ray",
      "CT scan or MRI",
      "Pulmonary function tests (spirometry)",
      "EBUS Endobronchial ultrasound",
      "Arterial blood gas analysis",
      "Bronchoscopy",
      "Thoracentesis (removal of fluid from the chest cavity)",
      "Biopsy (tissue sample analysis)",
    ]
  },
  {
    title: "How is sleep apnea diagnosed and treated?",
    content: "Sleep apnea is diagnosed through a sleep study, such as polysomnography, which monitors breathing patterns, oxygen levels and other vital signs during sleep. Treatment may include CPAP therapy, lifestyle modifications or other interventions based on the severity and underlying cause of the condition."
  },
  {
    title: "What does a pulmonologist treat?",
    content: "Pulmonologists are medical specialists who diagnose and treat disorders of the respiratory system, including:",
    list: [
      "Asthma",
      "Chronic obstructive pulmonary disease (COPD)",
      "Pneumonia",
      "Interstitial lung diseases",
      "Pulmonary embolism",
      "Lung cancer",
      "Sleep disorders (sleep apnea)",
      "Pulmonary hypertension",
      "Cystic fibrosis",
      "Bronchitis",
    ]
  },
  {
    title: "At what age are your lungs fully developed?",
    content: "Lungs typically reach full maturity by the age of 25. Before this age, lung growth and development continue, and young individuals may experience changes in lung function during this period."
  },
  {
    title: "When should you see a pulmonologist?",
    content: "You should consider seeing a pulmonologist if you experience:",
    list: [
      "Persistent cough or shortness of breath",
      "Recurrent respiratory infections",
      "Wheezing or noisy breathing",
      "Chest pain related to breathing",
      "Suspected lung or respiratory disorders",
    ]
  },
  {
    title: "Can smoking cause other respiratory problems besides lung cancer?",
    content: "Yes, smoking is a significant risk factor for various respiratory problems, including chronic bronchitis, emphysema (COPD), and exacerbation of asthma symptoms. It can also lead to respiratory infections and worsen existing lung conditions."
  },
];

const SpecialitiesData = {
  title:"Specialities",
  text:"Rela Hospital provides specialised care for respiratory and lung conditions, supported by experienced pulmonologists, advanced diagnostic facilities and comprehensive treatment approaches, including heart and lung transplantation.",
  buttonLink:"",
  lists: [
    { icon:"/assets/images/sample-ceo-icon.svg", title:"Heart and Lung Transplantation", link:"/department/heart-and-lung-transplantation" },
    { icon:"/assets/images/sample-ceo-icon.svg", title:"Lung Transplantation", link:"/department/heart-and-lung-transplantation/lung-transplantation" },
  ]
}

const treatmentData = [
    {
        title: "Treatments and Procedures",
        list: [
            { title: "Asthma", link: "" },
            { title: "Bronchiectasis", link: "" },
            { title: "Bronchitis", link: "" },
            { title: "Chronic obstructive pulmonary disease (COPD)", link: "" },
            { title: "Chronic bronchitis", link: "" },
            { title: "Emphysema.", link: "" },
            { title: "Interstitial lung disease", link: "" },
            { title: "Asbestosis", link: "" },
            { title: "Byssinosis (brown lung disease)", link: "/department/pulmonary-medicine/byssinosis-causes-symptoms-and-diagnosis" },
            { title: "Farmer’s lung.", link: "" },
            { title: "Hypersensitivity pneumonitis.", link: "" },
            { title: "Pulmonary fibrosis.", link: "" },
            { title: "Silicosis", link: "" },
        ]
    },
];

const pulmonaryFaqData = [
  {
    title: "What are pulmonary problems?",
    content: "Pulmonary problems refer to medical conditions that affect the respiratory system, including the lungs and airways. These problems can range from acute infections like pneumonia to chronic conditions such as asthma or COPD."
  },
  {
    title: "What are the causes of lung cancer?",
    content: "The primary cause of lung cancer is tobacco smoking, including cigarettes, cigars, and exposure to secondhand smoke. Other risk factors include exposure to environmental pollutants, radon gas, asbestos, and a family history of lung cancer."
  },
  {
    title: "What is the final stage pulmonary disease?",
    content: "The final stage of pulmonary disease often refers to end-stage lung disease, where the lungs’ function is severely impaired. In these cases, patients may require continuous oxygen therapy and have significant difficulty breathing even at rest"
  },
  {
    title: "Which lung disease is not curable?",
    content: "Idiopathic pulmonary fibrosis (IPF) is a lung disease that currently has no cure. It is a progressive condition where lung tissue becomes scarred, leading to breathing difficulties and reduced lung function over time."
  },
  {
    title: "Can damaged lungs repair?",
    content: "Lungs have some ability to repair minor damage caused by infections or irritants. However, extensive damage from conditions like chronic smoking or advanced lung diseases may not be fully reversible."
  },
  {
    title: "What is normal lung capacity?",
    content: "The normal lung capacity varies depending on factors like age, sex, and body size. On average, the total lung capacity of an adult ranges between 4 to 6 liters"
  },
  {
    title: "Does exercise increase lung capacity?",
    content: "Regular exercise can improve lung function and increase lung capacity over time. Aerobic activities like running, swimming, or cycling can strengthen respiratory muscles and improve overall lung efficiency."
  },
  {
    title: "Is pneumonia contagious?",
    content: "Yes, pneumonia can be contagious, especially when caused by infectious agents like bacteria or viruses. It is essential to take precautions, such as frequent handwashing, covering the mouth and nose while coughing or sneezing, to prevent the spread of pneumonia"
  },
  {
    title: "What is a pulmonary embolism?",
    content: "A pulmonary embolism occurs when a blood clot (usually from the leg) travels to the lungs and blocks one of the pulmonary arteries. This can lead to severe breathing difficulties and, in some cases, be life-threatening."
  },
  {
    title: "What are the risk factors for developing COPD?",
    content: "The primary risk factor for developing chronic obstructive pulmonary disease (COPD) is smoking. Exposure to secondhand smoke, occupational dust and chemicals, and genetic factors can also increase the risk of COPD."
  },
];

export default function Client({doctorsData, teamLink}) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <Accordion bg="gray_bg" title="Understanding Pulmonary Medicine" AccordionData={pulmonaryInfoData}/>
      <DoctorsSlider link={teamLink}
      title="Our Experts"
      text="Meet and talk to our experts !"
      doctorsData={doctorsData}/>
      <Specialities id="specialities" bg="gray_bg" SpecialitiesData={SpecialitiesData}/>
      <Treatment id="treatments" 
      treatmentType=""
      
      title="Treatments and Procedures"
      text="The Rela Department of Pulmonology offers a broad range of treatments and procedures to the people of Chennai. The doctors and other health care professionals of our organization have a shared commitment to patient-centred care utilizing the latest advances in medical knowledge and technology. This combination of leading-edge medicine and deep compassion for the people we serve has been a hallmark of the department and is one reason why we are on the list of top pulmonology hospitals as well as having the best respiratory medicine specialists in Chennai. We offer treatments for:"
      treatmentData={treatmentData}/>
      <Accordion bg="gray_bg" positionStyle="single" title="Frequently Asked Questions" AccordionData={pulmonaryFaqData}/>
    </>
  );
}
