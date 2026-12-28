'use client';

import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import Treatment from "@/app/components/DepartmentComponents/Treatment/Treatment";
import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import Accordion from "@/app/components/DepartmentComponents/Accordion/Accordion";
import Cta from "@/app/components/DepartmentComponents/Cta/Cta";

const heroSectionData = {
  title: "General Paediatrics",
  content: "The hospital prides itself on having multiple specialties and facilities, 24/7 lab and emergency services at affordable cost. We focus on providing a healing touch to every sick child on our premises.",
  image: "../department-images/institute-of-advanced-paediatrics----general-paediatrics/general-paediatrics.png",
  expertLink:"/doctors"
}

const ImageContentData = {
  image: "../department-images/institute-of-advanced-paediatrics----general-paediatrics/department-overview.png",
  title: "Department Overview",
  text: "The hospital prides itself on having multiple specialties and facilities, 24/7 lab and emergency services at affordable cost. We focus on providing a healing touch to every sick child on our premises, extending aid in every possible way.<br/><br/>Paediatrics services offer specialized medical care to infants, children and adolescents (from birth to 18 years). We provide comprehensive child care, includes growth and development assessment, dietary advice, Immunization Services and treatment of common paediatric ailments such as cough, cold, fever and wheezing etc., by experienced paediatricians in a child friendly ambience. Counselling and appropriate treatment for chronic conditions like wheeze, childhood fits, school related problems and behavioural issues."
}

const treatmentData = [
  {
    title: "Sore Throat",
    html: "<ul class=\"common_list\"><li>Sore throats are common in children and can be painful. However, a sore throat that is caused by a virus does not need antibiotics. In those cases, no specific medicine is required, and your child should get better in seven to ten days. In other cases, a sore throat could be caused by an infection called streptococcal (strep throat).</li><li>Strep cannot be accurately diagnosed by simply looking at the throat. A lab test or in-office rapid strep test, which includes a quick swab of the throat, is necessary to confirm the diagnosis of strep. If positive for strep, your pediatrician will prescribe an antibiotic. It&rsquo;s very important that your child take the antibiotic for the full course, as prescribed, even if the symptoms get better or go away. Steroid medicines (such as prednisone) are not an appropriate treatment for most cases of sore throat.</li><li>Babies and toddlers rarely get it strep throat, but they are more likely to become infected by streptococcus bacteria if they are in child care or if an older sibling has the illness. Although strep spreads mainly through coughs and sneezes, your child can also get it by touching a toy that an infected child has played with.</li></ul>"
  },
  {
    title: "Ear Pain",
    html: "<ul class=\"common_list\"><li>Ear pain is common in children and can have many causes&mdash;including ear infection (otitis media), swimmer&rsquo;s ear (infection of the skin in the ear canal), pressure from a cold or sinus infection, teeth pain radiating up the jaw to the ear, and others. To tell the difference, your pediatrician will need to examine your child&rsquo;s ear. In fact, an in-office exam is still the best way for your pediatrician to make an accurate diagnosis. If your child&rsquo;s ear pain is accompanied by a high fever, involves both ears, or if your child has other signs of illness, your pediatrician may decide that an antibiotic is the best treatment.</li><li>Amoxicillin is the preferred antibiotic for middle ear infections&mdash;except when there is an allergy to penicillin or chronic or recurrent infections.</li><li>Many true ear infections are caused by viruses and do not require antibiotics. If your pediatrician suspects your child&rsquo;s ear infection may be from a virus, he or she will talk with you about the best ways to help relieve your child&rsquo;s ear pain until the virus runs its course.</li></ul>"
  },
  {
    title: "Urinary Tract Infection",
    html: "<ul class=\"common_list\"><li>Bladder infections, also called urinary tract infections or UTIs, occur when bacteria build up in the urinary tract. A UTI can be found in children from infancy through the teen years and into adulthood. Symptoms of a UTI include pain or burning during urination, the need to urinate frequently or urgently, bedwetting or accidents by a child who knows to use the toilet, abdominal pain, or side or back pain.</li><li>Your child&rsquo;s doctor will need a urine sample to test for a UTI before determining treatment. Your doctor may adjust the treatment depending on which bacteria is found in your child&rsquo;s urine.</li></ul>"
  },
  {
    title: "Skin Infection",
    html: "<ul class=\"common_list\"><li>In most children with skin infections, a skin test (culture or swab) may be needed to determine the most-appropriate treatment. Tell your doctor if your child has a history of MRSA, staph infection, or other resistant bacteria or if he or she has been exposed to other family members or contacts with resistant bacteria.</li></ul>"
  },
  {
    title: "Bronchitis",
    html: "<ul class=\"common_list\"><li>Chronic bronchitis is an infection of the larger, more central airways in the lungs and is more often seen in adults. Often the word &ldquo;bronchitis&rdquo; is used to describe a chest virus and does not require antibiotics.</li></ul>"
  },
  {
    title: "Bronchiolitis",
    html: "<ul class=\"common_list\"><li>Bronchiolitis is common in infants and young children during the cold and flu season. Your doctor may hear &ldquo;wheezing&rdquo; when your child breathes.</li><li>Bronchiolitis is most often caused by a virus, which does not require antibiotics. Instead, most treatment recommendations are geared toward making your child comfortable with close monitoring for any difficulty in breathing, eating, or signs of dehydration. Medicines used for patients with asthma (such as albuterol or steroids) are not recommended for most infants and young children with bronchiolitis. Children who were born prematurely or have underlying health problems may need different treatment plans.</li></ul>"
  },
  {
    title: "Pain",
    html: "<ul class=\"common_list\"><li>The best medicines for pain relief for children are acetaminophen or ibuprofen. Talk to your pediatrician about how much to give your child, as it should be based on your child&rsquo;s weight.</li><li>Narcotic pain medications are not appropriate for children with common injuries or complaints such as sprained ankle, ear pain, or sore throats. Codeine should never be used for children as it&rsquo;s been associated with severe respiratory problems and even death in children.</li></ul>"
  },
  {
    title: "Common Cold",
    html: "<ul class=\"common_list\"><li>Colds are caused by viruses in the upper respiratory tract. Many young children&mdash;especially those in child care&mdash;can get 6 to 8 colds per year. Symptoms of a cold (including runny nose, congestion, and cough) may last for up to ten days.</li><li>Green mucus in the nose does not automatically mean that antibiotics are needed; common colds never need antibiotics. However, if a sinus infection is suspected, your doctor will carefully decide whether antibiotics are the best choice based on your child&rsquo;s symptoms and a physical exam.</li></ul>"
  },
  {
    title: "Bacterial Sinusitis",
    html: "<ul class=\"common_list\"><li>Bacterial sinusitis is caused by bacteria trapped in the sinuses. Sinusitis is suspected when cold-like symptoms such as nasal discharge, daytime cough, or both last over ten days without improvement.</li><li>Antibiotics may be needed if this condition is accompanied by thick yellow nasal discharge and a fever for at least 3 or 4 days in a row.</li></ul>"
  },
  {
    title: "Coughs",
    html: "<ul class=\"common_list\"><li>Coughs are usually caused by viruses and do not often require antibiotics.</li><li>Cough medicine is not recommended for children 4 years of age and younger, or for children 4 to 6 years of age unless advised by your doctor. Studies have consistently shown that cough medicines do not work in the 4-years-and-younger age group and have the potential for serious side effects. Cough medicines with narcotics&mdash;such as codeine&mdash;should not be used in children.</li></ul>"
  }
]

const diagnosisData = [
  {
    title: "Child Developmental Clinic: Denver",
    content: "Denver developmental test is a widely used assessment for examine the children 0 – 6 years of age to their developmental progress. Denver developmental screening test children in following areas, gross motor, fine motor development, language skills and personal to social skills. This screening used to identify the developmental path."
  },
  {
    title: "M Chat Screening",
    content: "The Modified Checklist for Autism in Toddlers, Revised (M-CHAT-R) is a screening tool that will ask a series of 20 questions about your child's behavior. It's intended for toddlers between 16 and 30 months of age."
  },
  {
    title: "DASII",
    content: "Gold standard for developmental evaluation. The scale gives the developmental profile of the infant from 1 to 30 months of age with respect to mental and motor development. Abilities evaluated: body control, locomotion, manipulation, cognition, memory, social interaction, language development and manual dexterity."
  },
  {
    title: "BSID-III",
    content: "Bayley scales of infant and toddler development is an extensive formal development assessment tool for diagnosing developmental delays in early childhood. It's applicable for children with age of 1 to 42 months. Useful tool for detecting early developmental delay in clinical and research settings."
  },
  {
    title: "Neurobehavioral Assessment",
    content: "The primary focus of clinical neurobehavioral assessment is a change from a previous level of functioning, which includes cognitive and functional abilities, mood, emotional responsiveness, and social behavior."
  },
  {
    title: "Behavioral Scale of Child",
    content: "Screening measures completed by parents or teachers to identify behavioural and emotional symptoms in children and adolescents.",
    list: [
      "The Disruptive Behavior Disorders Rating Scale (DBDRS) is a 45-question screening measure, completed by either parents or teachers, designed to identify symptoms of attention deficit hyperactivity disorder, oppositional defiant disorder, and conduct disorder in children and adolescents.",
      "The Child Behavior Checklist (CBCL) is a component of the Achenbach System of Empirically Based Assessment (ASEBA), used to detect behavioral and emotional problems in children and adolescents. The CBCL is completed by parents. The other two components are the Teacher's Report Form (TRF) (completed by teachers), and the Youth Self-Report (YSR) (completed by the child or adolescent himself or herself)."
    ]
  }
]

const ServicesCtaData = {
  title: "Explore Our<br/><span> Services</span>",
  content: "Comprehensive outpatient and inpatient paediatric services, from the Well Baby Clinic and Vaccination Clinic to the Child Developmental Clinic and inpatient care.",
  link: "/department/institute-of-advanced-paediatrics/general-paediatrics/services",
  linkText: "View Services",
  desktopImage: "your-care.svg",
  mobileImage: "your-care-m.svg"
}

export default function Client({ doctorsData, teamLink }) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData} />
      <ImageContent ImageContentData={ImageContentData} />
      <Treatment id="treatments" 
        treatmentType="with_links"
        bg="gray_bg"
        title="Diseases and Conditions"
        text="Common Problems in children"
        treatmentData={treatmentData} />
      <DoctorsSlider link={teamLink}
        bg=""
        title="Our Experts"
        text="Meet and talk to our experts !"
        doctorsData={doctorsData} />
      <Accordion
        type="image_with_accordion"
        bg="gray_bg"
        title="Diagnosis"
        image="../department-images/institute-of-advanced-paediatrics----general-paediatrics/diagnosis.png"
        AccordionData={diagnosisData} />
      <Cta paddingTop={0} CtaData={ServicesCtaData} />
    </>
  );
}
