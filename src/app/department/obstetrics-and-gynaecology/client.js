'use client';

import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";
import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import Cta from "@/app/components/DepartmentComponents/Cta/Cta";

const heroSectionData = {
  title: "Obstetrics and Gynaecology",
  content: "Complete care for a woman at every stage of her life, from primary obstetrical and gynaecological health care to advanced techniques in diagnosing and treating infertility and malignancies of the female reproductive tract.",
  image: "../department-images/obstetrics-and-gynaecology/obstetrics-and-gynaecology.png",
  expertLink:"/department/obstetrics-and-gynaecology/team"
}

const ImageContentData = {
  image: "../department-images/obstetrics-and-gynaecology/department-overview.png",
  title: "Department Overview",
  text: "The importance of women’s health cannot be emphasized enough. In several instances, women have neglected their health and well-being due to a lack of time and prioritizing their families and children before their own health. By staying on top of health and making positive changes, we can ensure that no medical issue is overlooked. At Dr Rela’s we are committed to giving our best to women at all times. From primary obstetrical and gynaecological health care to advanced techniques in diagnosing and treating infertility problems and malignancies of the female reproductive tract.<br/><br/>Our Obstetrics and Gynecology department is equipped with the best-in-class facilities and experienced gynaecologists to offer complete care to a woman at every stage of her life. We regularly update our services in line with modern innovations in medicine and rest assured, you will be receiving the most advanced quality of care when you step through our doors.<br/><br/>Obstetrics and gynaecology are medical specialities that focus on two different aspects of the female reproductive system.<br/><br/>Obstetrics deals with the care of pregnant women, the unborn baby, labour and delivery and the immediate period following childbirth. The obstetrician ensures that mother and child get the best prenatal care to ensure labour and delivery is accomplished without complications and should intervention be required, it is done quickly and safely.<br/><br/>Gynaecology deals with any ailment concerning the reproductive organs like the uterus, fallopian tubes, cervix, ovaries and vagina. A gynaecologist may also treat related problems in the bowel, bladder and urinary system since these are closely related to female reproductive organs."
}

const diseasesAndConditionsData = [
  {
    title: "Common Gynaecological Disorders",
    text: "Every woman suffers from gynaecological disorders at some point in life and this should not be taken lightly. It is of utmost importance to understand the symptoms and seek immediate treatment from the gynaecologist.",
    list: [
      "Painful Menstruation",
      "Excess Vaginal Discharge",
      "Polycystic Ovary Syndrome",
      "Irregular Periods",
      "Fibroids",
      "Pelvic Inflammatory Disease",
      "Vaginal Bleeding",
      "Vaginitis",
      "Menopause",
      "Painful Intercourse",
      "Endometriosis"
    ]
  },
  {
    title: "Symptoms of Gynecological Problems",
    text: "Symptoms may result from mild infections that are easy to treat. However, if they are not treated properly, they can result in serious conditions, including kidney damage. Vaginal symptoms may also be a sign of serious problems, such as cancers of the reproductive tract. Some symptoms and signs include:",
    list: [
      "Bleeding between periods",
      "Frequent and urgent need to urinate or a burning sensation during urination",
      "Abnormal vaginal bleeding",
      "Bleeding after menopause",
      "Pain in the pelvis unlike menstrual cramps",
      "Itching, burning, swelling, redness, or soreness in the vaginal area",
      "Sores or lumps in the genital area",
      "Vaginal discharge with an unpleasant or unusual odour, or of an unusual colour",
      "Increased vaginal discharge"
    ]
  },
  {
    title: "Cervical Cancer",
    text: "Cervical Cancer is the most serious condition in obstetrics and gynaecology. Cervical cancer happens when cells change in a woman’s cervix, which connects the uterus and vagina. This cancer can affect the deeper tissues of the cervix and may spread to other parts of the body, often the lungs, liver, bladder, vagina, and rectum."
  },
  {
    title: "Risk Factors of Cervical Cancer",
    text: "One might be at higher risk of cervical cancer if they have:",
    list: [
      "Started having intercourse before the age of 16 or within a year of starting to menstruate",
      "Multiple sexual partners",
      "Taken birth control pills, especially for longer than 5 years",
      "Smoked cigarettes",
      "A weakened immune system",
      "A sexually transmitted disease (STD)"
    ]
  },
  {
    title: "Symptoms of Cervical Cancer",
    text: "During the early stage of cervical cancer, there will be no symptoms at all. However, women should have regular cervical smear tests or Pap tests.",
    list: [
      "Pain during intercourse",
      "Unusual vaginal bleeding",
      "Unusual vaginal discharge"
    ]
  },
  {
    title: "After the Spread, Cancer Can Cause",
    list: [
      "Pelvic pain",
      "Trouble peeing",
      "Swollen legs",
      "Kidney failure",
      "Bone pain",
      "Weight loss and lack of appetite",
      "Fatigue"
    ]
  }
]

const whyRelaData = {
  image: "../department-images/obstetrics-and-gynaecology/why-rela.png",
  title: "Why Rela",
  text: "At Dr Rela’s, Patients are in good and capable hands. Our practitioners have years of experience and are specialized in medical and surgical procedures to offer the best treatment plan for women’s health-related issues. They have dealt with medical issues spanning the spectrum of women’s health and are thus well-versed in the treatment protocols that need to be followed."
}

const treatmentData = [
  {
    title: "Gynaecology Services",
    text: "Gynaecology is the field of medical practice that deals with the health of a woman’s reproductive system. Gynaecological services generally include treating the issues that women develop at different phases of their life. Our expert doctors are adept at handling a variety of problems associated with menstrual irregularities, hormonal disorders, infertility, minimally invasive (laparoscopic) surgery for sterilization, uterine prolapse, ovarian cysts, fibroids and adenomyosis, endometriosis, contraception and gynecological malignancies, to name a few."
  },
  {
    title: "Pediatric Gynaecology",
    text: "Pediatric gynaecology is the area of gynaecology which deals with the health of a child’s reproductive development. Some of the most common gynaecology problems seen in children, include: Hernias, Intersex conditions, abnormal vaginal bleeding, vulvovaginitis, labial adhesion, Precocious puberty, sexual abuse, etc. Our Pediatric gynaecologists are well-trained to handle your babies with utmost care and our state-of-art facilities promise the best treatment on the land."
  },
  {
    title: "Adolescent Gynaecology",
    text: "As the name implies, adolescent gynaecology refers to the gynaecologic concerns relating to young women. Teenage girls can experience many different issues with so many developments happening in their body. Our adolescent gynaecologists are best trained to evaluate the issue and give counselling, so our adolescent patients can easily accommodate the changes that are happening within them.",
    link: "/department/obstetrics-and-gynaecology/adolescent-gynaecology"
  },
  {
    title: "Reproductive Gynaecology & Infertility",
    text: "The magic of childbirth and the journey to motherhood is truly a wonderful experience. We want to make it achievable for those seeking to experience it and our Reproductive Gynaecology & Infertility department is committed to providing the best services to those seeking our help.",
    link: "/department/obstetrics-and-gynaecology/reproductive-gynaecology-infertility"
  },
  {
    title: "Menopausal & Preventive Care",
    text: "This branch of gynaecological practice focuses on the various problems arising in a woman’s body due to an approaching menopause. As the age progresses, regular screening becomes necessary to maintain a woman’s overall wellbeing.",
    link: "/department/obstetrics-and-gynaecology/menopausal-preventive-care"
  },
  {
    title: "Obstetrics Services",
    text: "Obstetrics is the field of study pertaining to pregnancy, childbirth and postpartum. It is a crucial phase in a woman’s life and our specialized obstetricians and gynaecologists ensure the mother and the baby receive the best treatment, in the most memorable phase of a woman’s life.",
    link: "/department/obstetrics-and-gynaecology/obstetrics-services"
  }
]

const CtaData = {
  title: "Explore Our<br/><span> Infrastructure</span>",
  content: "At Rela’s, the infrastructural facilities are comparable to international standards, with the most scientific and futuristic technologies for the comfort and safety of the patient.",
  link: "/department/obstetrics-and-gynaecology/infrastructure-and-technology",
  linkText: "View Infrastructure",
  desktopImage: "your-care.svg",
  mobileImage: "your-care-m.svg"
}

export default function Client({ doctorsData, teamLink }) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData} />
      <ImageContent ImageContentData={ImageContentData} />
      <Treatment
        treatmentType="with_links"
        bg="gray_bg"
        title="Diseases and Conditions"
        treatmentData={diseasesAndConditionsData} />
      <DoctorsSlider link={teamLink}
        bg=""
        title="Our Experts"
        text="Meet and talk to our experts !"
        doctorsData={doctorsData} />
      <ImageSpaceContent bg="gray_bg" ImageSpaceContentData={whyRelaData} />
      <Treatment
      id="treatments"
      cardBg={`gray_bg`}
        treatmentType="with_links"
        title="Treatments and Procedures"
        treatmentData={treatmentData} />
      <Cta paddingTop={0} CtaData={CtaData} />
    </>
  );
}
