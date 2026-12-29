'use client';

import Accordion from "@/app/components/DepartmentComponents/Accordion/Accordion";
import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";
import Specialities from "@/app/components/DepartmentComponents/Specialities/Specialities";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";

const OG_URL = "/department/obstetrics-and-gynaecology"
const IRM_URL = "/department/institute-of-reproductive-medicine"

const heroSectionData = {
    title:"Institute of Women's Health",
    content:"Women’s Health is a “Comprehensive Perinatal Centre” – a relatively new concept which deals in totality from pre-pregnancy to post-delivery including newborn care under one roof",
    image:"../department-images/institute-of-womens-health/institute-of-women's-health.png",
    expertLink:"/department/institute-of-womens-health/team"
}

const ImageContentData = {
    image:"../department-images/institute-of-womens-health/department-overview.png",
    title:"Department Overview",
text: `<p>Women’s Health is a “Comprehensive Perinatal Centre” – a relatively new concept that deals in totality from pre-pregnancy to post-delivery, including newborn care under one roof. Although the perinatal period usually covers Pregnancy & delivery, we go a step ahead & provide pre-pregnancy counselling and fertility services.</p>

<p>The Women’s Health Department offers a range of healthcare services designed explicitly for the unique needs of women. These services may include, but are not limited to:</p>
<br/>
<ul class="common_list">
    <li>Gynaecological exams and screenings</li>
    <li>Obstetrical care, including prenatal and postpartum care</li>
    <li>Contraception counselling and management</li>
    <li>Menopause management</li>
    <li>Treatment for conditions such as endometriosis, pelvic pain, and fibroids</li>
    <li>Breast health services, including mammograms and biopsies</li>
</ul>
<br/>
<p>Our team of highly trained and compassionate doctors is committed to providing women with personalised, evidence-based care in a welcoming and supportive environment. We strive to empower women to take control of their health and wellness and to support them through every stage of their lives.</p>`}

const DiagnosticToolsData = {
    image:"../department-images/institute-of-womens-health/diagnostic-tools.png",
    title:"Diagnostic Tools",
    list:[
        "High-Risk Scan",
        "NT Scan",
        "Anomaly Scan",
        "Growth Scan",
        "Invasive Procedure"
    ]
}

const FertilityCareData = {
    image:"../department-images/institute-of-womens-health/fertility-care.png",
    title:"Fertility Care",
    text:"Rela Institute has set up a state-of-the-art Institute of Reproductive Medicine that provides exceptional Fertility care. We have teamed up with Fertility who has 15 years of experience to provide service at Institute of Reproductive Medicine. Our Reproductive Medicine department provides advanced treatments like PGD, PGS, ERA etc., for our patients who come in advanced age and stage with multiple complications. Expectant mothers who have conceived through assisted reproductive techniques like IVF & ICSI treatment and having other health issues like previous multiple miscarriages, genetic issues, high blood pressure, diabetes, bleeding disorders, thalassemia, etc. needs comprehensive care (link – Department of Reproductive Medicine)<br/><br/><b>Services:</b>",
    list:[
        "Obstretics Ultrasound",
        "Intrauterine Insemination",
        "Invitro fertilization",
        "Intracytoplasmic sperm injection",
        "Laser Assisted hatching",
        "Freezing &amp; Vitrification",
        "Donor Program",
        "Pre-Genetic diagnosis",
        "Pre-Genetic screening",
        "Embryo donation &amp; adoption",
        "Surrogacy",
        "Male infertility services",
        "Advanced assisted reproductive techniques",
        "Operative Services",
        "Uterine Transplants",
        "Onco fertility &amp; Fertility preservations"
    ]
}

const FetalCareData = {
    image:"../department-images/institute-of-womens-health/fetal-care.png",
    title:"Fetal Care",
    text:"Once pregnancy is confirmed every parent is concerned about well being of the feotus. For expert care we have collaborated with Mediscan Systems who are pioneers in Fetal Medicine with 37 yrs. of experience in Ultrasound and fetal medicine. We provide fetal health Check up scans, growth scans, anamoly scan, etc. So that best care is available at every stages of pregnancy & to treat the unique conditions.<br/><br/><b>Services:</b>",
    list:[
        "Obstretics Ultrasound",
        "Fetal Medicine",
        "Fetal Cardiology",
        "High Risk Pregnancy",
        "Gynaecological Ultrasonography",
        "Clinical Genetics",
        "Interventional Ultrasonography"
    ]
}

const PregnancyCareData = {
    image:"../department-images/institute-of-womens-health/pregnancy-care-&-delivery.png",
    title:"Pregnancy Care & Delivery",
    text:"To treat pregnant mothers with we have an elaborate team of Obstretics & Gyneacology, who will provide the best antenatal care 24×7. We also have experts in allied fields like Medicine, diabetes, etc and any pregnancy related issues like Diabetes Mellitus, Hyoertension, etc are also addressed. (link – Department of Obstretics & Gynaecology)<br/><br/><b>Services:</b>",
    list:[
        "Adolescent gynaecology",
        "Contraception",
        "Menstrual irregularities",
        "Fibroids",
        "Uterine prolapse",
        "Minimally invasive (laparoscopic) surgery for sterilization",
        "Fibroids",
        "Ovarian cysts",
        "Endometriosis",
        "Hysterectomy (abdominal and vaginal)"
    ]
}

const NewbornCareData = {
    image:"../department-images/institute-of-womens-health/new-born-care.png",
    title:"New born Care",
    text:"Neonatal Intensive care (NICU) is the “First home” for many pre-term and sick newborns.Utmost care was taken while designing our neonatal ICU. The best experts in the field are steering their care of babies for the best outcome.<br/><br/>“Neonatal Golden hour” is very important for sick and asphyxiated newborns (babies who do not cry). For accuracy, all diagnostic tools at RELA Institute are the most advanced and at the NICU, we use only equipments that are specially designed for newborns. Every effort is made to ease the discomfort of babies and get them well faster<br/><br/><b>Services :</b>",
    list:[
        "Care of extremely premature and low birth-weight babies",
        "Non-invasive ventilation, conventional ventilation",
        "HFOV inhaled (NO), therapeutic Hypothermia (Whole body cooling) and ECMO",
        "New-born Screening (Ultrasound, Echocardiography, Hearing assessment &amp; Congenital hypothyroidism, and metabolic disorders)",
        "Management of all neonatal surgical problems (congenital diaphragm Hernia, Tracheoesophageal fistula and others)",
        "Resuscitation team available 24×7 (including holidays) for surrounding birthing centres",
        "CPAP, Phototherapy, Exchange Transfusion and Total Parental nutrition"
    ],
    bottomText:"All this together gives an holistic approach that includes best obstetrics care, fetal medicine, genetics and neo natal care. This partnership paves way for an integrated multi-specialty perinatal care at Rela Hospital"
}

const SpecialitiesData = {
    title:"Specialities",
    text:"",
    buttonLink:"",
    lists:[
        { icon:"/assets/images/sample-ceo-icon.svg", title:"Reproductive Medicine", link:IRM_URL },
        { icon:"/assets/images/sample-ceo-icon.svg", title:"Obstetrics and Gynaecology", link:OG_URL },
        { icon:"/assets/images/sample-ceo-icon.svg", title:"Fetal Medicine", link:"/department/fetal-medicine" },
        { icon:"/assets/images/sample-ceo-icon.svg", title:"Perinatal Centre"},
        { icon:"/assets/images/sample-ceo-icon.svg", title:"Uterine Transplantation", link:"/department/uterine-transplantation" }
    ]
}

const readMore = (link) => [{ name: "Read More", link }]

const treatmentData = [
  {
    title: "Gynaecology Services",
    text: "Gynaecology is the field of medical practice that deals with the health of a woman’s reproductive system. Gynaecological services generally include treating the issues that women develop at different phases of their life. Our expert doctors are adept at handling a variety of problems associated with menstrual irregularities, hormonal disorders, infertility, minimally invasive (laparoscopic) surgery for sterilization, uterine prolapse, ovarian cysts, fibroids and adenomyosis, endometriosis, contraception and gynecological malignancies, to name a few."
  },
  {
    title: "Pediatric Gynaecology",
    text: "Pediatric gynaecology is the area of gynaecology which deals with the health of a child’s reproductive development.",
    order:"textFirst",
    list: readMore(`${OG_URL}`)
  },
  {
    title: "Adolescent Gynaecology",
    text: "As the name implies, adolescent gynaecology refers to the gynaecologic concerns relating to young women. Teenage girls can experience many different issues with so many developments happening in their body.",
    order:"textFirst",
    list: readMore(`${OG_URL}/adolescent-gynaecology`)
  },
  {
    title: "Reproductive Gynaecology & Infertility",
    text: "The magic of childbirth and the journey to motherhood is truly a wonderful experience. We want to make it achievable for those seeking to experience it",
    order:"textFirst",
    list: readMore(`${OG_URL}/reproductive-gynaecology-infertility`)
  },
  {
    title: "Menopausal & Preventive Care",
    text: "This branch of gynaecological practice focuses on the various problems arising in a woman’s body due to an approaching menopause. As the age progresses, regular screening becomes necessary to maintain a woman’s overall wellbeing.",
    order:"textFirst",
    list: readMore(`${OG_URL}/menopausal-preventive-care`)
  },
  {
    title: "Obstetrics Services",
    text: "Obstetrics is the field of study pertaining to pregnancy, childbirth and postpartum. It is a crucial phase in a woman’s life and our specialized obstetricians and gynaecologists ensure the mother",
    order:"textFirst",
    list: readMore(`${OG_URL}/obstetrics-services`)
  },
  {
    title: "Neonatology",
    text: "Obstetrics is the field of study pertaining to pregnancy, childbirth and postpartum. It is a crucial phase in a woman’s life and our specialized obstetricians and gynaecologists ensure the mother and the baby receive the best treatment,",
    order:"textFirst",
    list: readMore("/department/institute-of-advanced-paediatrics/neonatology")
  },
  {
    title: "Intrauterine Insemination (IUI)",
    text: "Intrauterine Insemination also known as artificial insemination, is a simple procedure that is usually recommended for those women with healthy, patent fallopian tubes but unable to conceive due to various reasons.",
    order:"textFirst",
    list: readMore(`${IRM_URL}/intrauterine-insemination-iui-treatment`)
  },
  {
    title: "In Vitro Fertilization (IVF)",
    text: "In Vitro Fertilization or IVF is recommended if the expert doctor rules out the possibility of conception through natural or IUI procedures. The very popular, colloquial name for the babies born through IVF is ‘test tube babies’.",
    order:"textFirst",
    list: readMore(`${IRM_URL}/in-vitro-fertilization-ivf-treatment`)
  },
  {
    title: "Intracytoplasmic Sperm Injection (ICSI)",
    text: "Intracytoplasmic sperm injection known as ICSI in its short form is a procedure in which each single sperm is directly injected into the egg, for fertilization.",
    order:"textFirst",
    list: readMore(`${IRM_URL}/intracytoplasmic-sperm-injection-icsi`)
  },
  {
    title: "Laser Assisted Hatching (LAH)",
    text: "The laser assisted hatching is an advanced and sophisticated additional lab technique designed to improve the efficiency of assisted reproductive technology procedures such as IVF/ICSI.,",
    order:"textFirst",
    list: readMore(`${IRM_URL}/laser-assisted-hatching-lah`)
  },
  {
    title: "Freezing & Vitrification",
    html: "<p>Freezing Oocyte &amp; Sperm<br/>Under this technique, the women’s mature eggs or oocytes will be preserved by using either a controlled-rate or slow-cooling method known as vitrification.</p>",
    order:"textFirst",
    list: readMore(`${IRM_URL}/freezing-vitrification`)
  },
  {
    title: "Donor Program",
    html: "<p>Donor Oocyte for IVF or ICSI<br/>IVF with donor eggs is procedure of collection of eggs from other women instead of collecting from female partner of infertile couple and these eggs will be used for IVF or ICSI.</p>",
    order:"textFirst",
    list: readMore(`${IRM_URL}/donor-program`)
  },
  {
    title: "Pre-Genetic Diagnosis (PGD)",
    text: "PGD is a technique of taking biopsy from embryo and send to a lab to identify inherited disorders in the embryo before transfer.",
    order:"textFirst",
    list: readMore(`${IRM_URL}/pre-genetic-diagnosis-pgd-and-pre-genetic-screening-pgs`)
  },
  {
    title: "Pre-Genetic Screening (PGS)",
    text: "PGD is a technique of taking biopsy from embryo and send to a lab to identify inherited disorders in the embryo before transfer.",
    order:"textFirst",
    list: readMore(`${IRM_URL}/pre-genetic-diagnosis-pgd-and-pre-genetic-screening-pgs`)
  },
  {
    title: "Embryo Donation & Adoption",
    text: "It is natural for all couples to have a child of their own but in a very few instances, fertilization attempts may not yield desired results.",
    order:"textFirst",
    list: readMore(`${IRM_URL}/embryo-donation-and-surrogacy`)
  },
  {
    title: "Surrogacy",
    text: "It is natural for all couples to have a child of their own but in a very few instances, fertilization attempts may not yield desired results.",
    order:"textFirst",
    list: readMore(`${IRM_URL}/embryo-donation-and-surrogacy`)
  },
  {
    title: "Male Infertility Services",
    html: "<p>Andrology<br/>Andrology deals with male reproductive health besides urological problems. The specialist in this area will perform corrective surgeries related to connective tissues of male genitalia, vasectomy, vasovasostomy etc.</p>",
    order:"textFirst",
    list: readMore(`${IRM_URL}/male-infertility-services`)
  },
  {
    title: "Advanced Assisted Reproductive Techniques",
    html: "<p>Endometrial Receptivity Array (ERA)<br/>Endometrial Receptivity Array is a genetic testing that is done by retrieving a small sample of endometrial lining from a woman’s uterus to determine the correct day for facilitating an embryo transfer during an IVF cycle.</p>",
    order:"textFirst",
    list: readMore(`${IRM_URL}/advanced-assisted-reproductive-techniques`)
  },
  {
    title: "Operative Services",
    text: "Laparoscopy is a minimally invasive procedure that is done through small incisions in order to look at organs in the abdominal region and then diagnose the condition,",
    order:"textFirst",
    list: readMore(`${IRM_URL}/surgical-operative-services`)
  },
  {
    title: "Uterine Transplants (UTx)",
    text: "Uterine Transplantation is a very recent breakthrough in the world of reproductive medicine and organ transplant, a boon for those girls who have not attained puberty in their life and are not having menstruation (medically called primary and secondary Amenorrhea).",
    order:"textFirst",
    list: readMore(`${IRM_URL}/uterine-transplants-utx`)
  },
  {
    title: "OncoFertility & Fertility Preservation",
    text: "Getting diagnosed with cancer at a younger age should never serve as a deterrent for becoming a parent and making a dream into reality.",
    order:"textFirst",
    list: readMore(`${IRM_URL}/oncofertility-fertility-preservation`)
  }
];

const faqData = [
  {
    title: "What is a pelvic exam?",
    content: "A pelvic exam is a routine examination performed by a healthcare provider to assess a woman’s reproductive organs and check for any signs of abnormalities or health issues"
  },
  {
    title: "What is the purpose of a pap smear test?",
    content: "A pap smear test is a screening tool used to detect any abnormal cells in the cervix, which could indicate the presence of cervical cancer or precancerous changes"
  },
  {
    title: "What is menopause?",
    content: "Menopause is a natural biological process that marks the end of a woman’s reproductive years. It is characterized by the cessation of menstrual periods and the decline in hormone production"
  },
  {
    title: "What is the difference between birth control pills and emergency contraception?",
    content: "Birth control pills are taken regularly to prevent pregnancy, while emergency contraception (also known as the “morning-after pill”) is taken after unprotected sex to prevent pregnancy."
  },
  {
    title: "What is a mammogram, and when should women start getting them?",
    content: "A mammogram is a screening tool used to detect breast cancer. Women over the age of 50 are typically advised to start getting mammograms regularly, although the exact age and frequency may vary based on individual risk factors"
  }
];

export default function Client({doctorsData, teamLink}) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData}/>
      <ImageContent ImageContentData={ImageContentData}/>
      <ImageSpaceContent bg={`gray_bg`} reverse={true} ImageSpaceContentData={DiagnosticToolsData}/>
      <ImageSpaceContent ImageSpaceContentData={FertilityCareData}/>
      <ImageSpaceContent bg={`gray_bg`} reverse={true} ImageSpaceContentData={FetalCareData}/>
      <ImageSpaceContent ImageSpaceContentData={PregnancyCareData}/>
      <ImageSpaceContent bg={`gray_bg`} reverse={true} ImageSpaceContentData={NewbornCareData}/>
      <DoctorsSlider link={teamLink}
      title="Our Experts"
      text="Meet and talk to our experts!"
      doctorsData={doctorsData}/>
      <Specialities id="specialities" bg={`gray_bg`} SpecialitiesData={SpecialitiesData}/>
      <Treatment id="treatments" 
      treatmentType="with_links"
      bg=""
      cardBg={`gray_bg`}
      title="Treatments and Procedures"
      treatmentData={treatmentData}/>
      <Accordion positionStyle={`single`} bg="gray_bg" title="Frequently Asked Questions" AccordionData={faqData}/>
    </>
  );
}
