'use client';

import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";

const DEPT_URL = "/department/cardiothoracic-and-vascular-surgery"

const heroSectionData = {
    title:"Department of Cardiothoracic and Vascular Surgery",
    content:"The heart is an incredible muscular organ and the lifeline of human body. Our mere existence depends on its functioning and how it aids other vital organs in the absorption of nutrients, flushing out wastes, even as it pumps us with oxygen.",
    image:"../department-images/cardiothoracic-and-vascular-surgery/department-of-cardiothoracic-and-vascular-surgery.png",
    expertLink:`${DEPT_URL}/team`
}

const ImageContentData = {
    image:"../department-images/cardiothoracic-and-vascular-surgery/department-overview.png",
    title:"Department Overview",
    text:"The heart is an incredible muscular organ and the lifeline of human body. Our mere existence depends on its functioning and how it aids other vital organs in the absorption of nutrients, flushing out wastes, even as it pumps us with oxygen.<br/><br/>But do you know that a lot happens between the contractions and relaxations of heart? It plays a pivotal role in the physiology of the human existence.<br/><br/>In these days and times of hectic and unhealthy lifestyle and poor habits, we are putting the heart under tremendous stress, pressure. Cardiovascular diseases among the youth have become quite common, with medical fraternity across the globe voicing its strong concerns over growing instances of untimely deaths.<br/><br/>Unfortunately, cardiovascular diseases are the most common cause of deaths across the world, often caused due to stroke and coronary artery disease. And to effectively treat these conditions like coronary artery disease, leaking heart valves, blockages in the heart valve the patients would require the expertise of Cardiothoracic surgeons, Cardiac Anesthetists, Cardiac Intensivists, besides extensively trained paramedical staff including nurses, dieticians, rehabilitationists and more.<br/><br/>Besides issues related to the heart, Cardiothoracic surgeons offer various invasive or surgical procedures involving lungs, mediastinum, thymus etc. based on their specialty.<br/><br/>The Cardiothoracic and Vascular Surgery (CTVS) at Dr Rela Hospital, Chennai offers outstanding care and treatment facilities to various conditions related to heart and lung. Our exceptionally trained doctors deal with complex cardiac cases like advanced heart failure, which would require surgical intervention.<br/><br/>The team of dedicated and compassionate Cardiovascular and Thoracic specialists backed by several years of hands-on experience work-in-tandem with other specialty departments including pulmonary medicine, cardiology, endocrinologists and Intensivists, providing complete heart and lung care.<br/><br/>We at Dr Rela Hospital, Chennai strongly believe that preventive health-checkups, right diagnosis and advanced medical care are the key to avert or treat the worst health conditions.<br/><br/>To know more about our services, treatments and procedures, please read on…"
}

const AchievementsData = {
    image:"../department-images/cardiothoracic-and-vascular-surgery/achievements.png",
    title:"Achievements",
    list:[
        "Performed more than 5,000 cardiac procedures over the last ten years.",
        "Achieved success rates comparable to worldwide benchmarks.",
        "Expertise in surgery for thoracic aortic diseases, including TEVAR.",
        "Expertise in total arterial revascularisation CABG.",
        "Expertise in valve-preserving surgeries for heart valve conditions.",
        "Expertise in minimally invasive cardiac and thoracic procedures, including VATS.",
        "First team in the state to successfully perform CABG in post-liver transplant patients.",
        "First team in the state to establish and conduct a cardiac support group for comprehensive cardiac rehabilitation."
    ]
}

// Only treatments with an existing page under this department are linked (see ./treatmentLinks.js).
const treatmentData = [
    {
        title: "Treatments and Procedures",
        list: [
            { title: "Coronary Artery Bypass Grafting", link: `${DEPT_URL}/coronary-artery-bypass-grafting` },
            { title: "Aortic Valve Replacements/ Repair", link: `${DEPT_URL}/aortic-valve-replacements-repair` },
            { title: "Mitral Valve Surgery", link: `${DEPT_URL}/mitral-valve-surgery` },
            { title: "Redo Sternotomy/Redo Cardiac & Thoracic Procedures", link: `${DEPT_URL}/redo-sternotomy-redo-cardiac-thoracic-procedures` },
            { title: "Minimally Invasive Cardiac Surgery (MICS)" },
            { title: "Thoracic Endovascular Aortic Repair (TEVAR)" },
            { title: "Aortic Aneurysm Surgery" },
            { title: "Valve Sparing or Valve Repairing Surgery" },
            { title: "Bentall Procedure" },
            { title: "Lung Resection" },
            { title: "Video Assisted Thoracoscopic Surgeries (VATS)" },
            { title: "Decortication" },
            { title: "Thoracic Trauma Surgery" },
            { title: "Mediastinal Tumours" },
            { title: "Atrial Septal and Ventricular Septal Defects Closure" },
            { title: "PDA Ligation" },
            { title: "Pacemaker Insertion & Battery Change" },
            { title: "Maze Procedure" },
            { title: "Pulmonary Endarterectomy" },
        ]
    },
];

export default function Client({doctorsData, teamLink}) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <ImageSpaceContent bg={`gray_bg`} ImageSpaceContentData={AchievementsData}/>
      <DoctorsSlider link={teamLink}
      title="Our Experts"
      text="Meet and talk to our experts !"
      doctorsData={doctorsData}/>
      <Treatment id="treatments" 
      treatmentType=""
      bg="gray_bg"
      title="Treatments and Procedures"
      treatmentData={treatmentData}/>
    </>
  );
}
