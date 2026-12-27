'use client';

import Accordion from "@/app/components/DepartmentComponents/Accordion/Accordion";
import ContentVectorImage from "@/app/components/DepartmentComponents/contentVectorImage/ContentVectorImage";
import ContentWithBgRight from "@/app/components/DepartmentComponents/ContentWithBgRight/ContentWithBgRight";
import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import FullImageContent from "@/app/components/DepartmentComponents/FullImageContent/FullImageContent";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";

const DEPT_URL = "/department/dermatology"

const heroSectionData = {
    title:"Department of Dermatology",
    content:"Dermatology is a specialised branch of medicine that focuses on diagnosing and treating disorders of the skin, hair, and nails",
    image:"../department-images/dermatology/department-of-dermatology.png",
    expertLink:`${DEPT_URL}/team`
}

const ImageContentData = {
    image:"../department-images/dermatology/department-overview.png",
    title:"Department Overview",
    text:"Dermatology is a specialised branch of medicine that focuses on diagnosing and treating disorders of the skin, hair, and nails. Skin is the human body’s largest organ, playing a crucial role in protecting us from the external environment. Dermatologists are medical professionals with expertise in managing various skin conditions, ranging from common issues like acne and eczema to more complex diseases like skin cancer. This article provides a comprehensive overview of dermatology, exploring common skin conditions, diagnostic techniques, treatment options, and preventive measures."
}

const SkinConditionsData = {
    image:"../department-images/dermatology/common-skin-conditions.png",
    title:"Common Skin Conditions",
    text:"Dermatology encompasses a wide range of skin conditions. Some of the most common ones include acne, dermatitis, psoriasis, eczema, fungal infections, rosacea, and vitiligo. Acne is a prevalent condition affecting adolescents and adults, characterised by the formation of pimples, blackheads, and whiteheads. Dermatitis refers to inflammation of the skin, often caused by allergens or irritants. Psoriasis is a chronic autoimmune disorder characterised by red, scaly patches on the skin. Eczema, or atopic dermatitis, results in dry, itchy, and inflamed skin. Various fungi cause fungal infections such as ringworm and athlete’s foot. Rosacea causes redness and visible blood vessels on the face, while vitiligo leads to the loss of skin pigment."
}

const DiagnosticData = {
   image:"../department-images/dermatology/diagnostic-techniques.png",
    title:"Diagnostic Techniques",
    text:"Dermatologists employ several diagnostic techniques to identify and evaluate skin conditions. Visual examination is the primary method, involving thoroughly inspecting the affected area. Dermoscopy, a non-invasive technique, uses a handheld device with magnification to examine skin lesions. Skin biopsies may be performed to obtain tissue samples for microscopic analysis. Patch testing is used to identify allergens responsible for contact dermatitis. Dermatologists may also order laboratory tests, such as blood work or cultures, to rule out underlying systemic conditions or infections."
}

const TreatmentOptionsData = {
    image:"../department-images/dermatology/treatment-options.png",
    title:"Treatment Options",
    text:"Dermatologists employ various treatment modalities based on skin condition and severity. Topical medications, creams, ointments, and lotions are commonly prescribed for localised skin conditions such as acne, eczema, and psoriasis. Oral medications may be prescribed for more extensive or systemic conditions. Phototherapy uses controlled exposure to ultraviolet light to manage conditions like psoriasis and vitiligo. Excision, cryotherapy, and laser therapy remove skin lesions or cosmetic concerns."
}

const PreventiveData = {
    title:"Preventive Measures and Skincare",
    image:"../department-images/dermatology/preventive-measures-and-skincare.png",
    text:"Maintaining healthy skin involves adopting preventive measures and following good skincare practices. Protecting the skin from excessive sun exposure is crucial to prevent skin damage and reduce the risk of skin cancer. This includes using sunscreen with an appropriate sun protection factor (SPF), wearing protective clothing, and seeking shade during peak sun hours. Regularly moisturising the skin helps maintain its barrier function and prevents dryness. Good hygiene practices, such as regular bathing and gentle cleansing, can help prevent certain skin conditions. Avoiding triggers or allergens that cause dermatitis or eczema flare-ups is essential for individuals prone to these conditions. A balanced diet rich in vitamins, minerals, and antioxidants can contribute to overall skin health."
}

const WhoData = {
    image:"../department-images/dermatology/who-is-a-dermatologist_.png",
    title:"Who is a Dermatologist?",
    text:"A dermatologist is a medical professional who specialises in treating the skin, hair, and nails. As the largest and one of the body’s most vital organs, the skin plays a crucial role in protecting us from external elements and acts as a reflection of our overall health. Dermatologists are trained to diagnose and treat various skin conditions and identify any signs or symptoms that may indicate underlying internal health issues.<br/><br/>The primary focus of a dermatologist’s work lies in diagnosing and managing skin, hair, and nail diseases. They possess extensive knowledge and expertise in identifying and treating a wide range of skin conditions, from common problems like acne and dermatitis to more complex issues such as psoriasis and skin cancer. In addition to medical conditions, dermatologists are skilled in addressing cosmetic concerns like hair loss and scars."
}

const WhatData = {
  image:"../department-images/dermatology/what-do-dermatologists-do_.png",
        mobileImage:"../department-images/dermatology/what-do-dermatologists-do_-1.png",
    title:"What do dermatologists do?",
    text:"Dermatologists employ a variety of diagnostic procedures to evaluate and diagnose skin conditions. They may prescribe and administer externally applied or injected medications to treat specific ailments. Ultraviolet (UV) light therapy is another technique dermatologists employ for certain skin conditions. In cases where a definitive diagnosis is required, dermatologists may perform procedures such as skin biopsies or mole removals, which involve surgical intervention. Additionally, dermatologists are trained in various cosmetic procedures like chemical peels, sclerotherapy (for treating spider veins), and laser treatments.<br/><br/>The role of a dermatologist extends beyond treating skin ailments. They are trained to recognise signs and symptoms on the skin that may indicate underlying internal health issues, such as organ diseases or failure. By thoroughly examining the skin, dermatologists can often provide valuable insights into a patient’s overall health and collaborate with other medical professionals to ensure comprehensive care."
}

const appointmentData = [
  {
    title: "Changes in skin or moles",
    content: "If you notice any alterations in the size, colour, or shape of a mole or a patch of skin, it is essential to have it examined by a dermatologist. This can help determine if there are any potential concerns, including skin cancer."
  },
  {
    title: "Acne",
    content: "If you are experiencing severe or persistent acne that does not respond to over-the-counter treatments, consulting a dermatologist can provide specialised care and effective treatment options."
  },
  {
    title: "Skin rashes and hives",
    content: "Persistent or recurring rashes and hives can indicate underlying skin conditions or allergic reactions that may require the expertise of a dermatologist for proper diagnosis and treatment."
  },
  {
    title: "Scars",
    content: "Dermatologists can offer treatments and interventions to minimise the appearance of scars resulting from injuries, surgeries, or previous skin conditions."
  },
  {
    title: "Eczema, psoriasis, and rosacea",
    content: "Chronic skin conditions such as eczema, psoriasis, or rosacea often require ongoing management and care from a dermatologist to alleviate symptoms and prevent flare-ups."
  },
  {
    title: "Hyperpigmentation",
    content: "If you have dark spots or patches on your face or other areas, a dermatologist can evaluate the cause and provide appropriate treatment options to address hyperpigmentation concerns."
  },
  {
    title: "Persistent skin irritation or infections",
    content: "If you have long-lasting skin irritation, infections, or recurring infections, it is essential to consult a dermatologist to identify the underlying cause and receive appropriate treatment."
  },
  {
    title: "Hair loss",
    content: "Excessive or unexplained hair loss may indicate an underlying condition that a dermatologist can diagnose and provide treatment options for."
  },
  {
    title: "Nail disorders",
    content: "Conditions affecting the nails, such as infections or changes in nail colour or texture, may require the expertise of a dermatologist to diagnose and manage effectively."
  },
  {
    title: "Signs of ageing",
    content: "Dermatologists can offer various treatments and procedures to address signs of ageing, such as wrinkles, fine lines, and age spots."
  },
  {
    title: "Varicose and spider veins",
    content: "Dermatologists can evaluate and provide treatment options for varicose and spider veins, which can cause discomfort or aesthetic concerns."
  }
];

// The accordion has no slot after its items, so the live closing paragraph follows the intro.
const appointmentText = "Several indicators or symptoms may prompt you to schedule an appointment with a dermatologist. These include:<br/><br/>If you experience any of these symptoms or have concerns about your skin, hair, or nails, scheduling an appointment with a dermatologist can help in obtaining a proper diagnosis, personalised treatment plan, and necessary guidance for"

const appointmentImage = "../department-images/dermatology/when-should-you-make-an-appointment-with-the-dermatologist_.png";

export default function Client({doctorsData, teamLink}) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <ImageSpaceContent bg={`gray_bg`} reverse={true} ImageSpaceContentData={SkinConditionsData}/>
       <ImageSpaceContent  ImageSpaceContentData={DiagnosticData}/>
      <ImageSpaceContent bg={`gray_bg`} reverse={true} ImageSpaceContentData={TreatmentOptionsData}/>
      <ContentVectorImage bg="" ContentVectorImageData={PreventiveData}/>
      <ImageSpaceContent bg={`gray_bg`} ImageSpaceContentData={WhoData}/>
        <ContentWithBgRight ContentWithBgRightData={WhatData}/>
      {/* <FullImageContent bg="" FullImageContentData={WhatData}/> */}
      <Accordion
      type="image_with_accordion"
      bg={`gray_bg`}
      image={appointmentImage}
      title="When should you make an appointment with the dermatologist?"
      text={appointmentText}
      AccordionData={appointmentData}/>
      <DoctorsSlider link={teamLink}
      title="Our Experts"
      text="Meet and talk to our experts !"
      doctorsData={doctorsData}/>
    </>
  );
}
