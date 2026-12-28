'use client';

import Accordion from "@/app/components/DepartmentComponents/Accordion/Accordion";
import Cta from "@/app/components/DepartmentComponents/Cta/Cta";
import FullImageRightContent from "@/app/components/DepartmentComponents/FullImageRightContent/FullImageRightContent";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";



 const heroSectionData = {
        title:"Department of Spine Surgery",
        content:"Spine surgery is a medical procedure that involves surgical interventions performed on the spine to address various conditions affecting the vertebral column.",
        image:"../department-images/spine-surgery/department-of-spine-surgery.png",
        expertLink:"/department/spine-surgery/team"
    }

    const ImageContentData = {
        image:"../department-images/spine-surgery/department-overview.png",
        title:"Department Overview",
        text:"Spine surgery is a medical procedure that involves surgical interventions performed on the spine to address various conditions affecting the vertebral column. It aims to alleviate pain, restore functionality, and improve the overall quality of life for individuals experiencing spine-related issues. Spine surgery can range from minimally invasive to more complex surgeries, depending on the specific condition and severity."
    }

const achievementData = [
  {
    title: "Discectomy",
    content: "Discectomy is a surgical procedure performed to remove a portion of a herniated or damaged disc that may be compressing a nerve root or the spinal cord. The surgeon typically makes an incision in the back and uses special tools to remove the problematic disc material, relieving pressure on the nerves and reducing symptoms such as pain, numbness, and weakness."
  },
  {
    title: "Spinal Fusion",
    content: "Spinal fusion involves fusing two or more vertebrae together to stabilize the spine. It is commonly performed to treat conditions such as degenerative disc disease, spinal instability, spinal deformities, or fractures. During the procedure, the surgeon places bone grafts or implants between the vertebrae, promoting the fusion of the bones over time, which reduces pain and provides stability to the spine."
  },
  {
    title: "Laminectomy",
    content: "A laminectomy is a surgical procedure that involves removing a portion of the vertebral bone called the lamina to relieve pressure on the spinal cord and nerves. This procedure is commonly performed to treat conditions such as spinal stenosis, where the spinal canal narrows and causes compression of the spinal cord or nerves."
  },
  {
    title: "Vertebroplasty and Kyphoplasty",
    content: "These minimally invasive procedures are used to treat spinal fractures, usually caused by osteoporosis or trauma. In vertebroplasty, bone cement is injected into the fractured vertebra to stabilize it and provide pain relief. Kyphoplasty involves the insertion of a balloon into the fractured vertebra to restore its height before injecting the bone cement. Both procedures aim to stabilize the fractured vertebrae and reduce pain."
  },
  {
    title: "Artificial Disc Replacement",
    content: "Artificial disc replacement is a surgical procedure in which an artificial disc is inserted to replace a damaged or degenerated disc in the spine. This procedure is an alternative to spinal fusion and aims to preserve motion in the spine while providing pain relief and maintaining stability."
  }
];


const CtaData = {
    title: "Our Spine Surgery<br/><span>Specialist Experts</span>",
    content: "Meet our experienced team of spine surgeons and specialists dedicated to providing advanced, comprehensive care for spinal conditions through innovative surgical techniques and personalised treatment approaches.",
    link: "/department/spine-surgery/team",
    linkText: "Meet Our Experts",
    desktopImage: "your-care.svg",
    mobileImage: "your-care-m.svg"
};



const faqData = [
    {
        title: "How Serious Is Spinal Surgery?",
        content: "Spinal surgery is a serious medical procedure that involves surgical interventions on the spine, which is a complex and delicate structure. While spine surgery can provide significant benefits and improve quality of life for individuals with spinal conditions, it also carries certain risks and potential complications. These risks can include infection, bleeding, blood clots, nerve damage, spinal fluid leaks, adverse reactions to anaesthesia, and the potential need for additional surgeries. However, it’s important to note that serious complications are relatively rare, and the overall success rate of spine surgery is generally high. The decision to undergo spinal surgery should be carefully considered in consultation with a healthcare professional, weighing the potential benefits against the risks."
    },
    {
        title: "What Are the Types of Spine Surgeries?",
        content: "Various types of spine surgeries are performed depending on the specific spinal condition and the goals of the surgery. Some common types of spine surgeries include:\n\n- Discectomy: This procedure involves removing a portion of a herniated or damaged disc that may be compressing a nerve root or the spinal cord.\n- Spinal Fusion involves fusing two or more vertebrae together to stabilize the spine and relieve pain caused by conditions like degenerative disc disease or spinal instability.\n- Laminectomy: This procedure involves removing a portion of the vertebral bone called the lamina to relieve pressure on the spinal cord and nerves.\n- Vertebroplasty and Kyphoplasty: These minimally invasive procedures are used to treat spinal fractures by injecting bone cement into the affected vertebrae, stabilizing them and reducing pain.\n- Artificial Disc Replacement: In this procedure, an artificial disc is inserted to replace a damaged or degenerated disc, preserving motion in the spine."
    },
    {
        title: "How Is Spine Surgery Done?",
        content: "The specific technique used in spine surgery depends on the type of surgery being performed. Spine surgery can be done through traditional open surgery or minimally invasive techniques. In open surgery, the surgeon makes an incision in the back or neck to access the spine and perform the necessary procedure. Minimally invasive techniques involve smaller incisions and the use of specialised instruments, cameras, and surgical navigation systems."
    }
];


const treatmentsData = [
    {
        title: "What is the most common spinal surgery?",
        content: "One of the most common spinal surgeries is the discectomy. A discectomy is a procedure that involves removing part or all of a herniated or damaged intervertebral disc in the spine. The herniated disc can put pressure on the spinal nerves, causing pain, weakness, and numbness. By removing the portion of the disc that is pressing on the nerve, the surgeon aims to alleviate these symptoms."
    },
    {
        title: "Is surgery safe for the spine?",
        content: "Spinal surgery can be safe and effective when performed by experienced and skilled surgeons. However, like any surgical procedure, it carries inherent risks. Potential risks and complications of spinal surgery may include infection, bleeding, nerve damage, blood clots, and adverse reactions to anaesthesia. The overall safety of spinal surgery depends on the patient’s health condition, the complexity of the surgery, and the expertise of the surgical team."
    },
    {
        title: "Is there an age limit for spinal surgery?",
        content: "There is no strict age limit for spinal surgery. The suitability for surgery depends on the individual’s overall health, medical history, the specific spinal condition being treated, and the potential risks and benefits of the procedure. Age alone does not determine eligibility for spinal surgery. Older adults can undergo spinal surgery successfully if they are in good health and have reasonable expectations for the outcome of the surgery."
    },
    {
        title: "What is the recovery time for spinal surgery?",
        content: "Recovery time after spinal surgery can vary widely depending on the type of surgery performed, the complexity of the condition being treated, the patient’s overall health, and how well they follow post-operative instructions. In general, patients may need to stay in the hospital for a few days to a week after the surgery. However, full recovery and return to normal activities can take several weeks to months. During the recovery period, physical therapy and rehabilitation may be necessary to regain strength, mobility, and function."
    },
    {
        title: "What are the side effects of spine surgery?",
        content: "Side effects after spine surgery can include pain at the surgical site, temporary or permanent nerve damage, infection, blood clots, and adverse reactions to medications or anaesthesia. Additionally, some patients may experience complications specific to the type of spinal surgery performed, such as hardware failure in cases of spinal fusion. It’s essential for patients to discuss potential side effects and risks with their surgeon before undergoing the procedure."
    },
    {
        title: "Can you live a normal life after spinal surgery?",
        content: "Many individuals can lead normal lives after successful spinal surgery. The primary goal of spinal surgery is to alleviate pain, improve mobility, and enhance the overall quality of life. However, the extent of recovery and the ability to return to normal activities can vary depending on the individual’s health, the severity of the spinal condition, and how well they follow post-operative care and rehabilitation."
    },
    {
        title: "What is the success rate of spinal surgery?",
        content: "The success rate of spinal surgery depends on the type of surgery performed and the specific condition being treated. In general, spinal surgeries have a good success rate when appropriate candidates are selected and the procedures are performed by experienced surgeons. For example, discectomy surgeries to relieve nerve compression due to a herniated disc have a high success rate. However, success rates can vary, and potential risks and benefits should be discussed with the surgeon before the procedure."
    },
    {
        title: "What are permanent restrictions after spinal surgery?",
        content: "The permanent restrictions after spinal surgery can vary depending on the type of surgery and the patient’s individual circumstances. In some cases, patients may be advised to avoid heavy lifting or strenuous physical activities that could put excessive stress on the spine. However, many individuals can gradually resume normal activities after they have fully healed and completed their rehabilitation program. The surgeon and rehabilitation team will provide specific guidance on post-operative restrictions based on the patient’s condition."
    },
    {
        title: "Is L4-L5 disc bulge serious?",
        content: "An L4-L5 disc bulge is a common spinal condition where the disc located between the fourth and fifth lumbar vertebrae protrudes outward. The severity of symptoms and seriousness of the condition can vary widely among individuals. Some people may experience mild discomfort or no symptoms at all, while others may have more severe pain, numbness, or weakness in the lower back and legs. In some cases, a bulging disc can press on nearby nerves, causing symptoms that require medical attention and treatment. Treatment options may include physical therapy, pain management, and in some cases, surgery if conservative measures are ineffective."
    },
    {
        title: "When is spine surgery necessary?",
        content: "Spine surgery is typically considered when conservative treatments such as medication, physical therapy, and lifestyle modifications have not adequately relieved symptoms related to spinal conditions like herniated discs, spinal stenosis, spinal instability, or spinal deformities. The decision for spine surgery is made by a team of medical professionals, including the patient’s primary care physician, spine specialist, and surgeon, based on the patient’s symptoms, imaging studies, and overall health."
    },
    {
        title: "What is the best treatment for L4-L5?",
        content: "The treatment for L4-L5 disc bulge or related spinal conditions depends on the severity of symptoms and the individual patient’s needs. In many cases, conservative treatments are initially recommended. These can include rest, physical therapy, anti-inflammatory medications, pain relievers, and epidural steroid injections to reduce inflammation and pain. If conservative measures fail to provide relief, and symptoms significantly affect the patient’s daily life, then surgical intervention, such as a discectomy or spinal fusion, may be considered."
    },
    {
        title: "What is the future of spine surgery?",
        content: "The future of spine surgery is likely to involve ongoing advancements in technology and surgical techniques. Minimally invasive procedures are already becoming more common, leading to reduced surgical trauma, faster recovery times, and fewer complications. Robotics and navigation systems may further enhance the precision and safety of spinal surgeries. Additionally, regenerative medicine approaches, such as stem cell therapies, hold promise for improving the healing of spinal tissues and potentially reducing the need for invasive surgeries in some cases. As medical research and technology continue to evolve, the field of spine surgery is likely to witness further improvements in patient outcomes and quality of life."
    }
];


 const whyChooseData = {
        image:"../department-images/spine-surgery/who-needs-spine-surgery_.png",
        title:"Who Needs Spine Surgery?",
        text:"Spine surgery may be recommended for individuals who experience persistent back or neck pain that significantly affects their daily activities and quality of life. Conservative treatments, such as medication, physical therapy, or injections, are typically tried first. However, if these methods fail to provide sufficient relief, surgery may be considered. Common conditions that may require spine surgery include herniated discs, spinal deformities (e.g., scoliosis), spinal tumors, spinal stenosis, and spinal fractures.",
    }

     const risksData = {
        image:"../department-images/spine-surgery/risks-of-spine-surgery.png",
        title:"Risks of Spine Surgery",
        text:"Like any surgical procedure, spine surgery carries certain risks. These risks can include infection, bleeding, blood clots, nerve damage, spinal fluid leaks, adverse reactions to anaesthesia, and the potential need for additional surgeries. However, it is important to note that serious complications are relatively rare, and the benefits of surgery often outweigh the risks. Patients should discuss the potential risks and benefits with their healthcare provider before making a decision.",
    }


const BenefitsData = [
  {
    title: "Pain Relief",
    content: "Spine surgery can significantly reduce or eliminate chronic back or neck pain, allowing individuals to resume their daily activities and improve their overall quality of life."
  },
  {
    title: "Improved Mobility and Functionality",
    content: "By addressing spinal issues, surgery can restore mobility and functionality, enabling individuals to regain independence and participate in activities they were previously unable to do."
  },
  {
    title: "Correction of Deformities",
    content: "Spine surgery can correct deformities such as scoliosis, helping improve posture, appearance, and overall body alignment."
  },
  {
    title: "Enhanced Overall Well-being",
    content: "The relief from pain and improvement in physical function provided by spine surgery can contribute to a better overall sense of well-being and mental health."
  }
];


const FullImageRightContentData ={
  image:"../department-images/spine-surgery/recovery-of-spine-surgery-2.png",
  bgImage:"../department-images/spine-surgery/recovery-of-spine-surgery-1.png",
  title:"Recovery of Spine Surgery",
  text:"The recovery process following spine surgery varies depending on the type and complexity of the procedure, as well as individual factors. It typically involves post-operative pain management, physical therapy, and gradually returning to normal activities. The recovery duration can range from several weeks to several months, and patients are closely monitored during this time. Regular follow-up visits with the surgeon are scheduled to monitor progress, address any concerns, and adjust the recovery plan as needed.",

}

   const whenData = {
        image:"../department-images/spine-surgery/who-to-see-and-when-to-see_.png",
        title:"Who to See and When to See?",
        text:"If you are experiencing persistent back or neck pain that affects your daily life, it is advisable to consult a healthcare professional specialising in spine-related conditions. Start by visiting a neurosurgeon and orthopaedic surgeons who can evaluate your symptoms and recommend further assessment or refer you to a spine surgeon if necessary. The healthcare professional will assess your condition, review your medical history, conduct physical examinations, and order diagnostic tests to determine the appropriate course of treatment, including the possibility of spine surgery.",
    }


export default function Client() {
  return (
<>


  <HeroSection heroSectionData={heroSectionData}/>
  <ImageContent ImageContentData={ImageContentData}/>
<Accordion 
type="image_with_accordion"
bg={`gray_bg`}
reverse={true}
image={"../department-images/spine-surgery/achievements.png"}
title="Achievements"
text="We are a team of experts in the Management of Complex Road Traffic Accidents, Head Injuries and Polytrauma. We have been successfully rendering Neurosurgical services inclusive of developmental malformations, brain tumours, spine disorders and intracranial vascular pathologies across any age, antenatal, newborn, adults and even geriatric patients in their 9th decade."
AccordionData={achievementData}/>



 <Cta paddingTop={0} bg={`gray_bg`} CtaData={CtaData}/>


<Accordion noPaddingBottomMobile bg="" title="Molecular Imaging (Diagnostic Services)" cardBg="gray" AccordionData={treatmentsData}/>

<ImageSpaceContent reverse={true} bg="gray_bg" ImageSpaceContentData={whyChooseData}/>
<ImageSpaceContent ImageSpaceContentData={risksData}/>

<Accordion 
type="image_with_accordion"
bg={`gray_bg`}
reverse={true}
image={"../department-images/spine-surgery/benefits-of-spine-surgery.png"}
title="Benefits of Spine Surgery"
text="pine surgery can help relieve persistent pain, improve mobility, restore spinal stability, correct deformities and enhance overall functionality, supporting a better quality of life."
AccordionData={BenefitsData}/>
           <FullImageRightContent FullImageRightContentData={FullImageRightContentData}/>

<ImageSpaceContent reverse={true}  bg="gray_bg" ImageSpaceContentData={whenData}/>

<Accordion positionStyle={`single`} cardBg={`gray`} title="Frequently Asked Quentions" AccordionData={faqData}/>

</>
  );
}
