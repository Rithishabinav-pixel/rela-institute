'use client';

import Accordion from "@/app/components/DepartmentComponents/Accordion/Accordion";
import ContentWithBg from "@/app/components/DepartmentComponents/ContentWithBg/ContentWithBg";
import Cta from "@/app/components/DepartmentComponents/Cta/Cta";
import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import Specialities from "@/app/components/DepartmentComponents/Specialities/Specialities";

const DEPT_URL = "/department/endocrinology-and-diabetology"

const heroSectionData = {
    title:"Department of Endocrinology and Diabetology",
    content:"The Department of Endocrinology & Diabetology tenders expert care for hormone-related conditions. These hormones are controlled by the pituitary, thyroid and other glands of the endocrine system.",
    image:"../department-images/endocrinology-and-diabetology/department-of-endocrinology-and-diabetology.png",
    expertLink:`${DEPT_URL}/team`
}

const ImageContentData = {
    image:"../department-images/endocrinology-and-diabetology/department-overview.png",
    title:"Department Overview",
    text:"The Department of Endocrinology & Diabetology tenders expert care for hormone-related conditions. These hormones are controlled by the pituitary, thyroid and other glands of the endocrine system. Hormones regulate our body cells, organs, and their functioning. The risk factors, causes and treatment of conditions related to endocrinology and diabetology are elaborated below."
}

const ContentWithBgData = {
    bgImage:"../department-images/endocrinology-and-diabetology/who-is-an-endocrinologist-and-a-diabetologist_.png",
    title:"Who is an endocrinologist and a diabetologist?",
    list1Title:"Endocrinologist",
    list:[
        "Endocrinologists are experts who major in the body’s endocrine system, organs, glands and hormones. Subsequently, they are the ones who are cognizant of the functioning of every organ and gland, the manner in which they make hormones, the metabolism of the body, and the changes in the body because of the adjustment of the chemical hormones. However, an endocrinologist’s opinion is necessary for effective insulin therapy or in the case of newly diagnosed diabetics."
    ],
    list2Title:"Diabetologist",
    list2:[
        "Diabetologists are specialists who help in diagnosing, managing, and treating diabetes."
    ]
}

const disordersData = [
  {
    title: "Common Endocrine related disorder",
    content: "Other related endocrine disorders include",
    list: [
      "Adrenal Insufficiency",
      "Cushing’s disease",
      "Gigantism",
      "Hypothyroidism",
      "Hyperthyroidism",
      "Hypopituitarism",
      "Multiple Endocrine Neoplasia I and II (MEN I and MEN II)",
      "Polycystic Ovary Syndrome (PCOS)",
      "Precocious puberty"
    ]
  },
  {
    title: "Common diabetes related disorders",
    content: "Diabetes is commonly prevailed among people these days and there a few types of diabetes which include",
    list: [
      "Type 1 Diabetes",
      "Type 2 Diabetes",
      "Prediabetes",
      "Gestational Diabetes",
      "Diabetes Ketoacidosis during Diabetes Management",
      "Diabetic Neuropathy – Nerve Disorders",
      "Diabetic Nephropathy – Kidney Disorders",
      "Foot pain caused due to diabetes",
      "Hypoglycemia and Hyperglycemia"
    ]
  },
  {
    title: "Less common types of diabetes include:",
    list: [
      "Monogenic diabetes syndromes",
      "Cystic fibrosis-related diabetes",
      "Drug or chemical-induced diabetes"
    ]
  },
  {
    title: "Symptoms of endocrine disorders",
    // The live page has a paragraph after this list, so the body is kept in its original order.
    content: (
      <>
        <p>The symptoms of endocrine disorders can range from mild or even nonexistent to serious and affect the entire body and overall feeling of well-being. Specific symptoms depend on the specific part of the endocrine system affected. Endocrine disorders are usually diagnosed after matching the signs and symptoms with blood tests that include hormone levels.</p>
        <ul className="common_list">
          <li>A genetic disorder (multiple endocrine neoplasia [MEN] or congenital hypothyroidism)</li>
          <li>Idiopathic (cause unknown)</li>
          <li>Infections</li>
          <li>Poor lifestyle habits</li>
          <li>Injury to the endocrine gland</li>
          <li>Tumor of the endocrine gland</li>
          <li>Major stress</li>
          <li>Changes in the blood’s fluids</li>
          <li>Electrolyte imbalance</li>
          <li>Pregnancy can trigger some endocrine disorders (thyroid and diabetes)</li>
        </ul>
        <p>Diabetes is one of the most common <strong>endocrine related conditions. Diabetes is an ailment that occurs either when the pancreas does not produce enough insulin (a hormone that regulates blood sugar) or when the body cannot effectively use insulin.</strong></p>
      </>
    )
  },
  {
    title: "Some of the signs and symptoms of type 1 diabetes and type 2 diabetes are:",
    list: [
      "Increased thirst.",
      "Frequent urination.",
      "Extreme hunger.",
      "Unexplained weight loss.",
      "Presence of ketones in the urine (ketones are a byproduct of the breakdown of muscle and fat that happens when there’s not enough available insulin)",
      "Fatigue.",
      "Irritability"
    ]
  },
  {
    title: "Risk factors of endocrine disorders",
    list: [
      "Increased cholesterol levels",
      "Genetic history of endocrine disorders",
      "Inactivity",
      "History of autoimmune disorders, such as diabetes",
      "Poor diet",
      "Pregnancy (in cases such as hyperthyroidism)",
      "Recent surgery, trauma, infection, or serious injury"
    ]
  },
  {
    title: "Potential complications of Endocrinology",
    list: [
      "Anxiety or insomnia (in many thyroid conditions)",
      "Coma (in hypothyroidism)",
      "Depression (in many thyroid conditions)",
      "Heart disease",
      "Nerve damage",
      "Organ damage or failure",
      "Poor quality of life"
    ]
  },
  {
    title: "Treatment for Endocrine disorders",
    list: [
      "Hormone Therapy",
      "Medications",
      "Surgery"
    ]
  },
  {
    title: "Risk factors of diabetology",
    content: (
      <>
        <p><strong>Type 1 Diabetes</strong></p>
        <ul className="common_list">
          <li>Family History</li>
          <li>Age</li>
        </ul>
        <p><strong>Type 2 Diabetes</strong></p>
        <ul className="common_list">
          <li>Prediabetes</li>
          <li>Overweight</li>
          <li>45 years or older</li>
          <li>Family history with Type 2 Diabetes</li>
          <li>Sedentary lifestyle</li>
        </ul>
        <p><strong>Gestational Diabetes</strong></p>
        <ul className="common_list">
          <li>Obesity</li>
          <li>Glucose intolorence</li>
          <li>Family history</li>
          <li>Ethnic background</li>
          <li>Age</li>
        </ul>
      </>
    )
  },
  {
    title: "Treatment for Diabetes",
    list: [
      "Insulin injection",
      "Blood sugar checks",
      "Healthy eating",
      "Increased physical activities"
    ]
  },
  {
    title: "When should a diabetes patient visit an endocrinologist?",
    content: (
      <>
        <ul className="common_list">
          <li>If a person is newly diagnosed with diabetes.</li>
          <li>When diabetes management has worsened. In such a situation, the endocrinologist shall help in giving insights on insulin therapy or Pancreas removal surgery.</li>
          <li>If a person is using more insulin therapy.</li>
          <li>When the diabetes treatment is not effective enough.</li>
        </ul>
        <p>When someone is diabetic, their doctor may ask them to visit an Endocrinologist to gain proper information on the Insulin role for their body. With this understanding Insulin therapy and medicines can be precisely prescribed for effective diabetes management.</p>
      </>
    )
  }
];

const SpecialitiesData = {
    title:"Specialities",
    text:"",
    buttonLink:"",
    lists:[
        {
            icon:"/assets/images/sample-ceo-icon.svg",
            title:"Endocrine Surgery",
            link:"/department/endocrine-surgery"
        },
        {
            icon:"/assets/images/sample-ceo-icon.svg",
            title:"Pancreatic Transplantation",
            link:"/department/pancreatic-transplantation"
        },
        {
            icon:"/assets/images/sample-ceo-icon.svg",
            title:"Paediatric Endocrinology",
            link:"/department/institute-of-advanced-paediatrics/paediatric-endocrinology"
        },
        {
            icon:"/assets/images/sample-ceo-icon.svg",
            title:"Internal Medicine & Diabetology",
            link:"/department/internal-medicine"
        }
    ]
}

const InfraData = {
    title: "Explore Our<br/><span> Infrastructure</span>",
    content: "Discover the facilities and services offered by our Endocrinology & Diabetology department.",
    link: `${DEPT_URL}/infrastructure-and-technology`,
    linkText: "View Infrastructure",
    desktopImage: "your-care.svg",
    mobileImage: "your-care-m.svg"
};

export default function Client({doctorsData, teamLink}) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <ContentWithBg ContentWithBgData={ContentWithBgData}/>
      <Accordion
      bg="gray_bg"
      title="Endocrine Disorders & Diabetes: Conditions, Symptoms and Treatment"
      text="Our Endocrinology and Diabetology team provides comprehensive care for a wide range of endocrine disorders and diabetes-related conditions. From early diagnosis and understanding symptoms and risk factors to managing complications and providing personalised treatment, we focus on effective disease management and long-term health."
      AccordionData={disordersData}/>
      <DoctorsSlider link={teamLink}
      title="Our Experts"
      text="Meet and talk to our experts !"
      doctorsData={doctorsData}/>
      <Specialities id="specialities" bg={`gray_bg`} SpecialitiesData={SpecialitiesData}/>
      <Cta paddingTop={0} bg={`gray_bg`} CtaData={InfraData}/>
    </>
  );
}
