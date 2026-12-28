'use client';

import ContentWithBgRight from "@/app/components/DepartmentComponents/ContentWithBgRight/ContentWithBgRight";
import ContentWithVectorSubCards from "@/app/components/DepartmentComponents/ContentWithVectorSubCards/ContentWithVectorSubCards";
import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import FullImageContent from "@/app/components/DepartmentComponents/FullImageContent/FullImageContent";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";


 const heroSectionData = {
        title:"Department of Paediatric and Adolescent Endocrinology",
        content:"Our Department of Paediatric and Adolescent Endocrinology provides specialised care for children and teenagers with hormonal, growth and metabolic conditions. From diagnosis and evaluation to ongoing management, our team supports their health and development at every stage.",
        image:"../department-images/institute-of-advanced-paediatrics----paediatric-endocrinology/department-of-paediatric-and-adolescent-endocrinology.png",
        expertLink:"/doctors"
    }

      const ImageContentData = {
        image:"../department-images/institute-of-advanced-paediatrics----paediatric-endocrinology/about-the-department.png",
        title:"About The Department",
        text:"Paediatric endocrinology is a subspecialty that deals with hormonal disorders in children occurring from birth to 18 years of age. Hormonal problems in children can occur when one or more of the following organs are affected:",
        list:[
          "Thyroid","Pancreas","Pituitary","Adrenal","Sex organs – testes in males, ovaries in females"
        ]
       
      }


     const ImageSpaceContentData = {
        image:"../department-images/institute-of-advanced-paediatrics----paediatric-endocrinology/thyroid-gland.png",
        title:"Thyroid gland",
        text:"Thyroid gland is required for the normal growth and brain development of the child.<br/><br/>If thyroid gland doesn’t produce adequate thyroid hormone the child can have the following symptoms:",
        list:["Developmental delay","Poor feeding in babies","Lethargy","Constipation","Short stature","Prolonged jaundice in and beyond neonatal period"],
        link:"https://appointments.relainstitute.com/"
    }


    const FullImageContentData={
      bgImage:"../department-images/institute-of-advanced-paediatrics----paediatric-endocrinology/type-1-diabetes.png",
      image:"../department-images/institute-of-advanced-paediatrics----paediatric-endocrinology/type-1-diabetes-1.png",
      title:"Type 1 Diabetes",
      text:"Pancreas is an organ that produces insulin. In type 1 Diabetes mellitus, insulin producing part of the pancreas is destroyed due to antibodies attacking those cells. It is an autoimmune process meaning due to some provoking factor body produces antibodies that attack its own cells.<br/><br/>Symptoms of Type 1 diabetes include:",
    
      list:[
        "Child passing excess urine during both day and night. A child who was previously not bedwetting might start to pass urine at night or wake up to use the toilet.",
        "Child starts to lose weight",
        "Child is more thirsty and drinks more water",
        "If not diagnosed early, can develop more severe symptoms such as Vomiting, Abdominal pain, Lethargy, Fast breathing."
      ],
      bottomText:"Hence it is essential to identify symptoms and start treatment early"
    }


    const ContentWithVectorSubCardsData = {
  title:"Understanding Your Child's Endocrine Health",
  image:"../department-images/institute-of-advanced-paediatrics----paediatric-endocrinology/understanding-your-child's-endocrine-health.png",
  services:[
{
  icon:"sample-ceo-icon.svg",name:"Intensive Care",link:"/"
},
  ],
  list:[
    "<b>Obesity</b> - Obesity can be seen in children. There are mainly two types. One is due to lifestyle namely nutritional obesity. The other is pathological obesity that can occur due to genetic reasons or due to hormonal excess",
    "Short stature",
    "Puberty occurring earlier than expected (precocious puberty)",
    "Features of puberty not occurring at expected age",
    "Menstrual problems in teenage girls",
    "Calcium and vitamin D related problems"
  ],
}


  const ContentWithBgRightData = {
        title:"Services Offered",
        image:"../department-images/institute-of-advanced-paediatrics----paediatric-endocrinology/services-offered.png",
        mobileImage:"../department-images/institute-of-advanced-paediatrics----paediatric-endocrinology/services-offered-1.png",
        splitList:[
          {
            title:"Services offered in this department",
            list:[
              "Treatment for type 1 Diabetes mellitus (insulin therapy, diet and lifestyle management)",
              "Obesity clinic",
              "Treatment of short stature including usage of growth hormone wherever applicable",
              "Treatment of precocious puberty including usage of GnRH analogues wherever applicable",
              "Turner syndrome management",
              "Management of all types of thyroid disorders",
              "Adolescent PCOS",
              "Endocrine dynamic testing"
            ]
          },
          {
            title:"What are commonly done investigations in endocrine practice",
            list:[
              "Specific blood tests depending on the clinical features",
              "X-ray of hand to see the bone age",
              "MRI brain in cases of short stature and precocious puberty",
            ]
          },
        ],
        splitType:"column"
    }


export default function Client({doctorsData, teamLink}) {
  return (
  <>
   <HeroSection heroSectionData={heroSectionData}/>
         <ImageContent ImageContentData={ImageContentData}/>
         <ImageSpaceContent bg={`gray_bg`} reverse={true} ImageSpaceContentData={ImageSpaceContentData}/>
         <FullImageContent FullImageContentData = {FullImageContentData}/>
         <ContentWithVectorSubCards ContentWithVectorSubCardsData={ContentWithVectorSubCardsData} reverse={true}/>
         <DoctorsSlider link={teamLink}
         text="Finding the right specialist can help you make informed decisions about your heart health. Connect with Rela’s cardiac care team to discuss your condition and understand the treatment options available to you."
         doctorsData={doctorsData}/>
         <ContentWithBgRight bg={`gray_bg`} ContentWithBgRightData={ContentWithBgRightData}/>
  </>
  );
}
