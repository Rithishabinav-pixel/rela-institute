'use client';
import Accordion from "@/app/components/DepartmentComponents/Accordion/Accordion";
import Cta from "@/app/components/DepartmentComponents/Cta/Cta";
import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import Specialities from "@/app/components/DepartmentComponents/Specialities/Specialities";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";

 const heroSectionData = {
       title:"Institute of Orthopaedics",
       content:"Our expert team has a wide range of expertise covering primary and revision joint replacement surgery, minimally invasive arthroscopic surgery, pelvic surgery, complex orthopaedic trauma, correction of limb deformities and spine surgery.",
       image:"../department-images/institute-of-orthopaedics/institute-of-orthopaedics.png",
       expertLink:"/department/institute-of-orthopaedics/team"
   }

   const ImageContentData = {
       image:"../department-images/institute-of-orthopaedics/department-overview.png",
       title:"Department Overview",
       text:"Our expert team has a wide range of expertise covering primary and revision joint replacement surgery, minimally invasive arthroscopic surgery, pelvic surgery, complex orthopaedic trauma, correction of limb deformities and spine surgery. We provide comprehensive care using proven treatments and state-of-the-art technology to achieve good outcomes.<br/><br/>We are committed to providing the highest standards of patient safety and quality of care. Our hospital is equipped with advanced medical technology and we follow strict protocols to ensure a safe and sterile environment for our patients. We also believe in a multidisciplinary approach to patient care, working closely with other medical specialties to provide comprehensive care to our patients.<br/><br/>We understand that orthopedic conditions can be painful and debilitating, and we offer a range of non-surgical and surgical treatment options to meet the unique needs of each patient. Our hospital is equipped with advanced physical therapy and rehabilitation facilities, which are an integral part of our patient care.<br/><br/>Contact us today to schedule a consultation with one of our experts."
   }

const SpecialitiesData = {
  title:"Specialities",
  text:"Our Orthopaedics department offers specialised care for bone, joint and musculoskeletal conditions, with expertise in joint replacement, sports injuries, spine care and orthopaedic trauma.",
  buttonLink:"",
  lists: [
    { icon:"/assets/images/sample-ceo-icon.svg", title:"Arthroplasty (Joint Replacement)", link:"/department/arthroplasty-joint-replacement" },
    { icon:"/assets/images/sample-ceo-icon.svg", title:"Arthroscopy and Sports Medicine", link:"/department/arthroscopy-sports-medicine" },
    { icon:"/assets/images/sample-ceo-icon.svg", title:"Spine Surgery", link:"/department/spine-surgery" },
    { icon:"/assets/images/sample-ceo-icon.svg", title:"Paediatric Orthopaedics", link:"/department/paediatric-orthopaedics-2" },
    { icon:"/assets/images/sample-ceo-icon.svg", title:"Orthopaedic Trauma", link:"" },
  ]
}

const InfraData = {
    title: "Explore Our<br/><span> Infrastructure</span>",
    content: "Rela Hospital&rsquo;s Orthopaedics and Spine Surgery is equipped with the latest medical technology, ranking among the leading hospitals in India.",
    link: "/department/institute-of-orthopaedics/infrastructure-and-technology",
    linkText: "View Infrastructure",
    desktopImage: "your-care.svg",
    mobileImage: "your-care-m.svg"
};

const treatmentData = [
    {
        title: "Bursitis: Types, Treatment & Prevention",
        text: "Bursitis refers to the inflammation of the bursae, which are small fluid-filled sacs that provide cushioning and reduce friction between bones, tendons, and muscles. When the bursae become inflamed, movement can become painful and restricted.",
        order:"textFirst",
        list: [
            { name: "Read More", link: "/department/institute-of-orthopaedics/bursitis-types-treatment-prevention" },
        ]
    },
    {
        title: "Anterior Cruciate Ligament (ACL) Reconstruction Surgery",
        text: "ACL surgery is a procedure involving the reconstruction of the damaged anterior cruciate ligament in the knee joint. The ACL provides stability to the knee, preventing excessive forward movement of the tibia (shinbone) concerning the femur. When the ACL is torn, it compromises knee stability, resulting in pain, swelling, and limited mobility. ACL surgery aims to restore the ligament’s integrity.",
         order:"textFirst",
        list: [
            { name: "Read More", link: "/department/institute-of-orthopaedics/what-is-acl-surgery" },
        ]
    },
    {
        title: "Joint Replacement",
        list: [
            { name: "Total Hip Replacement", link: "" },
            { name: "Outpatient Hip Replacement", link: "" },
            { name: "Minimally Invasive Hip Replacement", link: "" },
            { name: "Revision Hip Replacement", link: "" },
            { name: "Total Knee Replacement", link: "" },
            { name: "Unicondylar/Partial Knee Replacement", link: "" },
            { name: "Computer Navigation Total Knee Replacement", link: "" },
            { name: "Patient-Specific Hip Replacement", link: "" },
            { name: "Shoulder Joint Replacement", link: "" },
            { name: "Revision Shoulder Replacement", link: "" },
            { name: "Elbow Joint Replacement", link: "" },
            { name: "Ankle Joint Replacement", link: "" },
        ]
    },
    {
        title: "Shoulder & Knee Arthroscopy",
        list: [
            { name: "Knee Arthroscopy", link: "" },
            { name: "ACL Reconstruction", link: "" },
            { name: "Arthroscopic Reconstruction of the Knee for Ligament Injuries", link: "" },
            { name: "Partial Arthroscopic Meniscectomy", link: "" },
            { name: "Shoulder Arthcromioplasty", link: "" },
            { name: "Arthroscopic Baroscopy", link: "" },
            { name: "Arthroscopic Bankart Repair", link: "" },
            { name: "Arthroscopic Scapulothoracic Bursectomy", link: "" },
        ]
    },
    {
        title: "Trauma Care",
        list: [
            { name: "Hip Trauma Reconstruction", link: "" },
            { name: "Knee Trauma Reconstruction", link: "" },
            { name: "Shoulder Trauma", link: "" },
            { name: "Spine Trauma", link: "" },
            { name: "Foot & Ankle Trauma", link: "" },
            { name: "Complex Fractures", link: "" },
        ]
    },
    {
        title: "Deformity Correction & Limb Lengthening",
        list: [
            { name: "Spine Deformity Correction", link: "" },
            { name: "Foot and Ankle Deformity Correction", link: "" },
            { name: "Lower Limb Deformity", link: "" },
            { name: "Femoral Cam Deformity", link: "" },
            { name: "Guided Growth for Deformity Correction", link: "" },
            { name: "Limb Lengthening", link: "" },
        ]
    },
    {
        title: "Spine Surgery",
        list: [
            { name: "Cervical Microdiscectomy", link: "" },
            { name: "Cervical Laminectomy", link: "" },
            { name: "Cervical Spine Fusion", link: "" },
            { name: "Lumbar Discectomy", link: "" },
            { name: "Lumbar Interbody Fusion", link: "" },
            { name: "Motion Preservation Surgery", link: "" },
        ]
    },
];

const diseasesAndConditionsImage = "../department-images/institute-of-orthopaedics/diseases-and-conditions.png";

const diseasesData = [
    {
        title: "Disease",
        list: [
            "Arthritis", "Bursitis", "Fibromyalgia", "Foot Pain and Problems", "Fractures",
            "Hip Fracture", "Low Back Pain", "Hand Pain and Problems", "Knee Pain and Problems",
            "Kyphosis", "Neck Pain and Problems", "Osteoporosis", "Paget’s Disease of the Bone",
            "Scoliosis", "Shoulder Pain and Problems", "Soft-Tissue Injuries", "Sports Injuries",
        ]
    },
    {
        title: "Diagnosis",
        content: "As with any ailment, arriving at the right diagnosis is essential for appropriate treatment and speedy recovery. At Rela Hospital, our Orthopaedics are expert diagnosticians who will compassionately interact with you to arrive at the right diagnosis, come what may."
    },
    {
        title: "A few of the steps involved:",
        list: [
            "Enquiring about the patient’s symptoms",
            "Reviewing the patient’s medical records and history to gather useful information regarding the underlying cause.",
            "Performing a physical evaluation if necessary",
            "Ordering a diagnostic test, if necessary, to confirm the diagnosis.",
        ]
    },
    {
        title: "Common orthopaedic tests include:",
        list: [
            "Bone densitometry", "Discography", "Electromyography", "X-Ray", "MRI", "Ultrasound", "CT Scan",
            "Other tests like a muscle stress test, gait analysis, flexibility analysis, and more are used to assess the range of motion and flexibility.",
        ]
    },
];

const faqData = [
    {
        title: "What can Orthopaedics help with?",
        content: "Orthopaedics are doctors who care for musculoskeletal ailments (or) diseases and conditions pertaining to bones, muscles, tendons, ligaments, and joints."
    },
    {
        title: "What questions should I ask my orthopaedic doctor?",
        content: "As a patient/caregiver, you must understand the DOs and DON’Ts of managing a certain condition or the DOs and DON’Ts post-surgery to ensure a speedy recovery. You could ask questions regarding diet, physical strain, pain and swelling, range of motion, numbness, redness, balance, and more."
    },
    {
        title: "Which procedure or treatment would an orthopedist perform?",
        content: "Orthopaedics treat musculoskeletal problems. They:",
        list: [
            "Diagnose your injury or disorder",
            "Treat with medicines, injections, casting, bracing, or surgery.",
            "Rehabilitate by recommending conditioning or physical therapy to restore mobility, strength, and function",
            "Facilitate prevention by providing information and treatment plans to prevent injury or slow the progression of the disease.",
        ]
    },
    {
        title: "What are the symptoms of orthopedic conditions?",
        content: "The most common orthopedic symptoms include pain, stiffness of joints, restricted range of motion, swelling around a particular bone/joint, and redness."
    },
];

export default function Client({doctorsData, teamLink}) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <DoctorsSlider link={teamLink}
      bg={`gray_bg`}
      title="Our Experts"
      text="Meet and talk to our experts !"
      doctorsData={doctorsData}/>
      <Specialities id="specialities" SpecialitiesData={SpecialitiesData}/>
      <Cta paddingTop={0} CtaData={InfraData}/>
      <Treatment id="treatments" 
      treatmentType="with_links"
      bg="gray_bg"
      title="Treatments and Procedures"
      text="Rela Hospital’s Orthopaedics and Spine Surgery provides a range of treatments and procedures, including types of bone fractures and treatment as well as joint replacement surgery complications. Our treatments and procedures cover all aspects"
      treatmentData={treatmentData}/>
      <Accordion
      cardBg="gray"
      type="image_with_accordion"
      image={diseasesAndConditionsImage}
      title="Diseases and Conditions"
      text="We diagnose and treat myriad orthopaedic conditions and diseases at Rela Hospital’s Institute of Orthopaedics. Here is a dossier of a set of diseases we are adept at treating."
      AccordionData={diseasesData}/>
      <Accordion positionStyle={`single`} bg="gray_bg" title="Frequently Asked Questions" AccordionData={faqData}/>
    </>
  );
}
