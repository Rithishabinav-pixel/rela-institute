'use client';

import Accordion from "@/app/components/DepartmentComponents/Accordion/Accordion";
import ContentListBg from "@/app/components/DepartmentComponents/ContentListBg/ContentListBg";
import ContentVectorImage from "@/app/components/DepartmentComponents/contentVectorImage/ContentVectorImage";
import ContentWithBgRight from "@/app/components/DepartmentComponents/ContentWithBgRight/ContentWithBgRight";
import ContentWithSubCards from "@/app/components/DepartmentComponents/ContentWithSubCards/ContentWithSubCards";
import ContentWithVectorSubCards from "@/app/components/DepartmentComponents/ContentWithVectorSubCards/ContentWithVectorSubCards";
import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import FullImageContent from "@/app/components/DepartmentComponents/FullImageContent/FullImageContent";
import FullImageRightContent from "@/app/components/DepartmentComponents/FullImageRightContent/FullImageRightContent";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import IconBoxGrid from "@/app/components/DepartmentComponents/IconBoxGrid/IconBoxGrid";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";




 const heroSectionData = {
        title:"Paediatric Gastroenterology, Hepatology and Transplantation",
        content:"Our department provides specialised care for digestive, liver and nutritional conditions in children, including complex disorders that may require advanced treatment or organ transplantation.",
        image:"../department-images/institute-of-advanced-paediatrics----paediatric-gastroenterology-hepatology-and-transplantation/paediatric-gastroenterology,-hepatology-and-transplantation.png",
        expertLink:"/doctors"
    }

      const ImageContentData = {
        image:"../department-images/institute-of-advanced-paediatrics----paediatric-gastroenterology-hepatology-and-transplantation/paediatric-gastroenterology.png",
        title:"Paediatric Gastroenterology",
        text:"This speciality deals with problems of the stomach and intestines of children. It is not uncommon for newborn babies and children to have tummy pain. Most of the time, it subsides by itself and is harmless. But sometimes, it can be due to serious conditions such as gallstones, intussusception, appendicitis etc. Children’s gastrointestinal problems include diarrhoea, vomiting, Constipation, etc. Paediatric gastro specialists  at Rela Hospital are specially trained To look after children’s gastrointestinal problems. "
    }


     const ImageSpaceContentData = {
        image:"../department-images/institute-of-advanced-paediatrics----paediatric-gastroenterology-hepatology-and-transplantation/how-to-book-an-appointment-for-endoscopy_.png",
        title:"How to book an appointment for endoscopy?",
        text:"For all children with upper GI, endoscopy and colonoscopy are done under sedation. The patient should come empty stomach overnight or as advised by the doctor. Usually, the anaesthetist checks the patient before taking them into the endoscopy suite. Patients who come for colonoscopy should have taken black stative a couple of days before procedure day for having loose, watery stools. This is quite essential to view the inside of the intestine.",
        link:"https://appointments.relainstitute.com/"
    }

     const whyChooseData = {
        image:"../department-images/institute-of-advanced-paediatrics----paediatric-gastroenterology-hepatology-and-transplantation/why-choose-rela-hospital-for-paediatric-liver-transplantation.png",
        title:"Why choose Rela Hospital For Paediatric liver transplantation",
        text:"Children are not little adults; their anatomy, Physiology and requirements vary significantly. With this in mind, the visionary founder and chairman, Prof Mohamed Rela, set up an exclusive multidisciplinary  team of Paediatric hepatologists, a paediatric intensivists and anaesthetists who can deal with children’s liver problems. Prof Mohamed Rela is well known for his expertise in Paediatric liver transplantation, with over 1000 Paediatric transplants performed by him. He has devised new surgical techniques to overcome the practical problems that happen during Paediatric liver transplantation. Due to this, liver transplantation is possible even in very small infants. "
    }

    const FullImageContentData={
      bgImage:"../department-images/institute-of-advanced-paediatrics----paediatric-gastroenterology-hepatology-and-transplantation/paediatric-hepatology.png",
      image:"../department-images/institute-of-advanced-paediatrics----paediatric-gastroenterology-hepatology-and-transplantation/paediatric-hepatology-1.png",
      title:"Paediatric hepatology",
      text:"This speciality deals with liver disorders in children. In contrast to the popular belief that liver disease is not common in children, liver disease can affect children, even newborn babies. Jaundice is a common manifestation of liver disease in children. Jaundice due to viral hepatitis is a self-limiting condition which gets better within a few days. Progressive jaundice persistent for more than 5 days should be investigated as sometimes it is associated with serious disease. We have world-class paediatric liver specialists in rela hospital who can diagnose the underline problem and provide treatment solutions.<br/><br/>Liver disease can be of sudden onset called “acute liver failure”, where the child requires emergency intensive care treatment and sometimes liver transplantation, without which the child might not survive. Most of the time, liver disease is slowly progressive, called “ Chronic liver disease”, which requires investigation and special treatment. We have world-class Paediatric liver specialists at Rela hospital who can diagnose the underline problem and provide treatment solutions.",
    link:"/department",
    linkText:"Explore Our Specialities"
    }


   const ContentListBgData = {
    title:"Paediatric liver transplant programme <br className='desktop_break'/><span>@ Rela Hospital</span>",
    bgImage:"../department-images/institute-of-advanced-paediatrics----paediatric-gastroenterology-hepatology-and-transplantation/paediatric-liver-transplant-programme-@-rela-hospital.png",
  
    imageWidth:25,
    text:[
        "We offer liver transplants for various types of liver disease. Some liver diseases are associated with liver cirrhosis, while some of the disorders, particularly metabolic , Where the liver can look normal. Apart from liver transplantation, the team provides hepatobiliary surgery for children."
      ],
    listData:{
        title:"Conditions that require hepatobiliary surgery in children",
        list:[
            "Biliary atresia (Kasai portoenterostomy )",
            "Chronic pancreatitis ( pancreaticojejunostomy )",
            "Gall stones (cholecystectomy)",
            "acute pancreatitis with pancreatic divisum ( hepaticojejunostomy)",
            "Choledochal cyst ( Hepaticojejunostomy)",
            "Liver tumours limited to lobes ( liver resection)",
        ],
    }
}

const ContentWithSubCardsData = {
  title: "Conditions that require liver transplant",
  list: [
   "Acute Liver Failure",
   "Cirrhosis And End Stage Liver Disease",
   "Metabolic Liver Diseases",
   "genetic disorders affecting the liver: congenital hepatic fibrosis",
   "Liver Tumours- Involving whole liver",
   "Vascular Problems Of Liver Such As Butchari Syndrome"
  ],
  image: "../department-images/institute-of-advanced-paediatrics----paediatric-gastroenterology-hepatology-and-transplantation/conditions-that-require-liver-transplant.png",
  departments: [
    {
      icon: "paediatric-liver-transplantation.svg",
      name: "Paediatric Liver Transplant",
      link: "/department/emergency-medicine"
    },
    {
      icon: "hepatology-medical-gastroenterology.svg",
      name: "Hepatology and Transplantation",
      link: "/department/emergency-medicine"
    }
  ]
}


const FullImageRightContentData ={
  bgImage:"../department-images/institute-of-advanced-paediatrics----paediatric-gastroenterology-hepatology-and-transplantation/a-closer-look-at-paediatric-liver-transplantation.png",
  title:"A Closer Look at Paediatric Liver Transplantation",
  text:"<b>Types of liver transplant offered</b>",
  list:[
    "Live donor liver transplantation",
    "Deceased donor liver transplantation",
    "Split liver transplantation",
    "Mono segment liver transplantation",
    "Auxiliary liver transplantation",
    "Combined kidney liver transplantation"
  ],
  text2:"<b>Paediatric liver transplant process</b>",
  list2:[
    "Meet the children liver specialist",
    "Meet the transplant Co-odinators",
    "Meet Prof  Mohamed Rela"
  ]
}


  const IconBoxGridData = {
        title:"Services Offered",
        cards:[
            {
                icon:"../department-icons/institute-of-advanced-paediatrics----paediatric-gastroenterology-hepatology-and-transplantation/Children Gastro & Liver Clinic.svg",
                title:"Children Gastro  & Liver Clinic ",
            },
            {
                icon:"../department-icons/institute-of-advanced-paediatrics----paediatric-gastroenterology-hepatology-and-transplantation/Liver transplant clinic.svg",
                title:"Liver transplant clinic",
            },
            {
                icon:"../department-icons/institute-of-advanced-paediatrics----paediatric-gastroenterology-hepatology-and-transplantation/Liver transplantation for children.svg",
                title:"Liver transplantation for children",
            },
            {
                icon:"../department-icons/institute-of-advanced-paediatrics----paediatric-gastroenterology-hepatology-and-transplantation/Endoscopic related services for children.svg",
                title:"Endoscopic related services for children",
            }
        ]
    }


     const ContentWithBgRightData = {
        title:"Common Gastro & Liver symptoms in children",
        image:"../department-images/institute-of-advanced-paediatrics----paediatric-gastroenterology-hepatology-and-transplantation/common-gastro-&-liver-symptoms-in-children.png",
        mobileImage:"../department-images/institute-of-advanced-paediatrics----paediatric-gastroenterology-hepatology-and-transplantation/common-gastro-&-liver-symptoms-in-children-1.png",
        splitList:[
          {
            title:"Gastro Problems",
            list:[
              "Reflux /vomiting",
              "Infantile colic",
              "Abdominal pain",
              "Diarrhoea (persistent/prolonged)",
              "Blood in stools"
            ]
          },
          {
            title:"Liver Problems",
            list:[
              "Jaundice",
              "Abdominal distension",
              "Dilated veins over abdomen",
              "Swelling of legs",
              "Blood vomiting",
              "Fits due to liver disease"
            ]
          },
        ]
    }



    const faqData = [
    {
        title:"Common gastro diseases in children",
        list:[
          "Celiac disease",
          "Intussusception",
          "Stomach ulcers",
          "Crohn’s disease",
          "Ulcerative qualities",
          "Hirschsprung disease",
          "Short bowel syndrome"
        ]
    },  {
        title:"Common gastro diseases in children",
        list:[
          "Celiac disease",
          "Intussusception",
          "Stomach ulcers",
          "Crohn’s disease",
          "Ulcerative qualities",
          "Hirschsprung disease",
          "Short bowel syndrome"
        ]
    },
      {
        title:"Common gastro diseases in children",
        list:[
          "Celiac disease",
          "Intussusception",
          "Stomach ulcers",
          "Crohn’s disease",
          "Ulcerative qualities",
          "Hirschsprung disease",
          "Short bowel syndrome"
        ]
    },
]


const ContentWithVectorSubCardsData = {
  title:"Endoscopic & Gastro procedures for children",
  text:"Endoscopy is a daycare procedure where the patient has to be admitted in the morning and would be discharged in the evening. Usually, the doctor who has examined the child and has requested the investigation",
  image:"../department-images/institute-of-advanced-paediatrics----paediatric-gastroenterology-hepatology-and-transplantation/endoscopic-&-gastro-procedures-for-children.png",
  services:[
{
  icon:"intensive-care-unit.svg",name:"Intensive Care",link:"/department/intensive-care-unit"
},
  ],
  list:[
    "Upper GI endoscopy","Barium follow through",
    "Colonoscopy","Barium enema",
    "Sigmoidoscopy","Endoscopic retrograde cholangitis pancreatography",
    "Esophageal manometry","Polypectomy",
    "Anorectal manometry","Endoscopic stricture dilatation",
    "Barium swallow","Rectal suction biopsy"
  ],
  listSplit:true,
}


const ContentVectorImageData = {
  title:"A Better Understanding of Your Diagnosis and Treatment Options",
  text:"When faced with a medical diagnosis or a major treatment decision, you may want another specialist's perspective before deciding how to proceed.<br/><br/>At Rela Hospital, our specialists use advanced tools and collaborate closely to explore available treatment options and help you make informed decisions about your health.<br/><br/>Whether you're dealing with a complex condition or seeking reassurance, a second opinion can offer another perspective on your healthcare journey.",
  image:"../department-images/institute-of-advanced-paediatrics----paediatric-gastroenterology-hepatology-and-transplantation/a-better-understanding-of-your-diagnosis-and-treatment-options.png"
}



export default function Client({doctorsData, teamLink}) {
  return (
   <>
   
    <HeroSection heroSectionData={heroSectionData}/>
       <ImageContent ImageContentData={ImageContentData}/>
       <ImageSpaceContent bg={`gray_bg`} reverse={true} ImageSpaceContentData={ImageSpaceContentData}/>
       <FullImageContent FullImageContentData = {FullImageContentData}/>
       <ContentVectorImage  bg="gray_bg" ContentVectorImageData={ContentVectorImageData}/>
       <ImageSpaceContent ImageSpaceContentData={whyChooseData}/>
       <ContentListBg data={ContentListBgData} listWrap=""/>
       <ContentWithSubCards ContentWithSubCardsData={ContentWithSubCardsData}/>
<FullImageRightContent FullImageRightContentData={FullImageRightContentData}/>
<DoctorsSlider link={teamLink}
bg="gray_bg"
text="Finding the right specialist can help you make informed decisions about your heart health. Connect with Rela’s cardiac care team to discuss your condition and understand the treatment options available to you."
doctorsData={doctorsData}/>

<IconBoxGrid bgType="" IconBoxGridData={IconBoxGridData}  />
<ContentWithBgRight bg={`gray_bg`} ContentWithBgRightData={ContentWithBgRightData}/>
<Accordion type="image_with_accordion" cardBg="gray" image={"../department-images/institute-of-advanced-paediatrics----paediatric-gastroenterology-hepatology-and-transplantation/common-gastro-&-liver-diseases-in-children.png"} title="Common Gastro & Liver diseases in children" AccordionData={faqData}/>
<ContentWithVectorSubCards ContentWithVectorSubCardsData={ContentWithVectorSubCardsData} reverse={true}/>
   
   </>
  );
}
