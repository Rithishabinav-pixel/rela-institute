'use client';

import ContentWithBg from "@/app/components/DepartmentComponents/ContentWithBg/ContentWithBg";
import ContentWithBgRight from "@/app/components/DepartmentComponents/ContentWithBgRight/ContentWithBgRight";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";



 const heroSectionData = {
        title:"Department Of Abdominal Trauma",
        content:"A plethora of reasons can cause abdominal trauma. Injury may be confined to the abdominal area or accompanied by multi-system trauma. The nature and severity of the damage depend on the forces involved.",
        image:"../department-images/abdominal-trauma/pediatric-surgery-and-urology.png",
        expertLink:"/department/abdominal-trauma/team"
    }

    const ImageContentData = {
        image:"../department-images/abdominal-trauma/department-of-abdominal-trauma.png",
        title:"Department Of Abdominal Trauma",
        text:"A plethora of reasons can cause abdominal trauma. Injury may be confined to the abdominal area or accompanied by multi-system trauma. The nature and severity of the damage depend on the forces involved."
    }

      const ContentWithBgData = {
        bgImage:"../department-images/abdominal-trauma/understanding-the-types-of-abdominal-trauma.png",
        title:"Understanding The Types Of Abdominal Trauma",
        text:"Types of Abdominal trauma",
        list1Title:"By damaged structure",
        list:[
            "Abdominal wall",
            "Solid-organ (liver, spleen, pancreas, kidneys)",
            "Hollow viscus (stomach, small intestine, colon, ureters, bladder)",
            "Vasculature"
          ],
          list2Title:"By the mechanism of injury",
        list2:[
            "Blunt abdominal trauma can be caused by a direct blow, impact with an object, or deceleration forces. The liver and spleen are the organs that are most commonly injured. CT scans have greatly helped determine and identify abdominal injuries.",
            "Penetrating abdominal trauma is usually caused by a gunshot wound, shrapnel or a stab wound. These injuries may or may not injure the peritoneum (a tissue that lines the abdominal wall and covers most of the abdominal organs). Still, even if it does, it may not result in organ injury. Gunshot wounds more often cause damage to intra-abdominal structures than stab wounds."
          ]
    }

     const ImageSpaceContentData = {
      image:"../department-images/abdominal-trauma/signs-and-symptoms-of-abdominal-trauma.png",
      title:"Signs and symptoms of abdominal trauma",
      list:[
        "Abdominal pain is present",
        "Pain is mild often obscured by accompanying painful injuries",
        "Pain from splenic injury radiates to the left shoulder",
        "Pain from small intestine perforation steadily increases over a few hours",
        "Patients with renal injury may notice hematuria"
      ]
    }


     const ContentWithBgRightData = {
        title:"Causes And Diagnosis Of Abdominal Trauma",
        image:"../department-images/abdominal-trauma/causes-and-diagnosis-of-abdominal-trauma.png",
        mobileImage:"../department-images/abdominal-trauma/causes-and-diagnosis-of-abdominal-trauma-1.png",
        splitList:[
          {
            title:"Causes of abdominal trauma",
            list:[
              "Motor vehicle accidents",
              "Fall from heights",
              "Bicycle injuries",
              "Sporting injuries",
              "Industrial accidents",
              "Violence or abuse"
            ]
          },
          {
            title:"Diagnosis ",
            list:[
              "Clinical evaluation",
              "CT or ultrasonography",
            ]
          },
        ]
    }

export default function Client() {
  return (
  <>
  
    <HeroSection heroSectionData={heroSectionData}/>
        <ImageContent ImageContentData={ImageContentData}/>
    
    <ContentWithBg ContentWithBgData={ContentWithBgData}/>
     <ImageSpaceContent ImageSpaceContentData={ImageSpaceContentData}/>
     <ContentWithBgRight bg={`gray_bg`} ContentWithBgRightData={ContentWithBgRightData}/>
  
  </>
  );
}
