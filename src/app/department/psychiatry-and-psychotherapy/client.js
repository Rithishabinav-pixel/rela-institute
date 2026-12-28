'use client';

import HeroSection from "@/app/components/DepartmentComponents/HeroSection/HeroSection";
import ImageContent from "@/app/components/DepartmentComponents/ImageContent/ImageContent";
import ImageSpaceContent from "@/app/components/DepartmentComponents/ImageSpaceContent/ImageSpaceContent";
import FullImageContent from "@/app/components/DepartmentComponents/FullImageContent/FullImageContent";
import DoctorsSlider from "@/app/components/DepartmentComponents/DoctorsSlider/DoctorsSlider";
import Accordion from "@/app/components/DepartmentComponents/Accordion/Accordion";

const heroSectionData = {
  title: "Psychiatry and Psychotherapy",
  content: "The Department of Psychiatry at Rela Hospital is an integrated clinic with compassionate staff to treat acute to complex mental health conditions such as Depression, Anxiety Disorder, PTSD, OCD, Schizophrenia, Bipolar Disorder, Alcohol dependence, and other addictions.",
  image: "../department-images/psychiatry-and-psychotherapy/psychiatry-and-psychotherapy.png",
  expertLink:"/department/psychiatry-and-psychotherapy/team"
}

const ImageContentData = {
  image: "../department-images/psychiatry-and-psychotherapy/department-overview.png",
  title: "Department Overview",
  text: "The Department of Psychiatry at Rela Hospital is an integrated clinic with compassionate staff to treat acute to complex mental health conditions such as Depression, Anxiety Disorder, PTSD, OCD, Schizophrenia, Bipolar Disorder, Alcohol dependence, and other addictions. In addition, we deliver Out-patients and In-patients services to increase betterment through precise diagnosis and evidence-based treatments involving medicines and therapies.<br/><br/>World Health Organisation (WHO) defines Health as a state of complete physical, mental and social well-being. But a majority of us deliver the least care to our mental health."
}

const brainData = {
  image: "../department-images/psychiatry-and-psychotherapy/the-brain-is-the-hub-that-works-to-balance-our-functions,-emotions,-and-behaviours..png",
  title: "The brain is the hub that works to balance our functions, emotions, and behaviours.",
  text: "The human brain is full of neurotic networks. Billions of neurons in our brain have built a strong network through which neurotransmitters such as serotonin and dopamine send signals, enabling our mental health to function at its best. If the connections break between these neurons and an imbalance occurs in neurotransmitters to any internal or external factors, it gradually causes Psychological Disturbance.<br/><br/>Similarly, the Limbic System, comprised of, Amygdala, Hypothalamus and Hippocampus, is also attributed to our emotional console, helping us make sense of our surroundings and situations."
}

const mindData = {
  image: "../department-images/psychiatry-and-psychotherapy/our-mind-is-this-complex.-but-do-we-give-enough-care-to-these-complex-systems-as-we-care-for-our-physical-health_.png",
  title: "Our mind is this complex. But do we give enough care to these complex systems as we care for our physical health?",
  text: "Multiple studies prove that many of the mental disorders and issues we face today are not just meant to be treated only by therapy and counselling. Some also require medical interventions.<br/><br/>Many people feel that mental illness is rare, something that can happen only to people who are under stress or weak. This is a myth. WHO states that 1 in 4 people can experience psychological disturbances.<br/><br/>But people rarely care for or treat their mental health on the verge of a breakout: the importance and timely treatments we give to our bodies and minds. Like you, your mental issues must be treated with timely interventions and medications."
}

const mentalHealthData = {
  image: "../department-images/psychiatry-and-psychotherapy/mental-health-is-a-real-deal.png",
  title: "Mental health is a real deal",
  text: "In India, the importance of mental health is overlooked personally and communally. There is a prevailing stigma against the treatment of mental illness, which is also causing an increase in mental disorders and mental health issues left unhandled among our people extensively. This impacts the social and personal life of an individual to handle day-to-day tasks."
}

const FullImageContentData = {
  bgImage: "../department-images/psychiatry-and-psychotherapy/diseases-and-conditions-1.png",
  image: "../department-images/psychiatry-and-psychotherapy/diseases-and-conditions.png",
  title: "Diseases and Conditions",
  list: [
    "Depression",
    "Anxiety Disorder",
    "PTSD",
    "OCD",
    "Schizophrenia",
    "Bipolar Disorder",
    "Alcohol dependence"
  ]
}

const whyRelaData = {
  image: "../department-images/psychiatry-and-psychotherapy/why-rela.png",
  title: "Why Rela",
  text: "Realizing this, our psychiatric experts conduct constant clinical researches to offer personalised treatments and holistic care to the patients. Through exclusive psychiatric and multifaceted approaches, the treatment extends to curing a wide range of psychiatric disorders affected by people of all age groups.<br/><br/>Our expert psychiatrists, psychologist, nurses and practitioners are trained to improve the mental health of our patients by recognising their special medical needs, comfort and privacy."
}

const faqData = [
  {
    title: "Who do I consult If I Have Psychological Disturbance?",
    content: "You can consult a psychiatrist for a detailed interview and assessment. After a diagnosis, the doctor would decide and discuss with you the treatment options such as therapies and medicines."
  },
  {
    title: "Are there any ways to Prevent Mental Health Issues?",
    content: "Yes, by developing protection strategies."
  },
  {
    title: "Is Mental Illness Hereditary?",
    content: "Just like any other medical illness, mental illnesses have a strong genetic link. A family history of psychiatric illness will make you twice more vulnerable/common to experience psychological issues."
  },
  {
    title: "Who should I seek If I am having Suicidal Thoughts?",
    content: "Having suicidal thoughts is not common. It has to be treated as a medical emergency. 90% of suicides are preventable when medical help is given at the right time. If you or your loved ones experience suicidal or self-harming thoughts then you need to take immediate action by visiting a psychiatrist."
  },
  {
    title: "Who is a Psychiatrist and a Psychologist?",
    content: "Psychiatrists are doctors, who have completed their Under Graduation in MBBS and then go on to do their Post Graduation in PSYCHIATRY – MD|DNB Psychiatry. Psychiatrists have in-depth knowledge regarding the science behind Psychological Disturbance (Neuro-Psychiatry). They can examine, assess or treat the patients with counselling, therapies and medication. Psychologists do theirs Under Graduation in BA/BSC Psychology and or masters in MSC/M. Phil/PhD in Psychology. They are not legalised to issue medication to the patients. They can help in treating patients through counselling, therapies and career guidance."
  },
  {
    title: "What are the warning Signs of Mental Illness?",
    list: [
      "Marked personality change",
      "Inability to cope with problems and daily activities",
      "Excessive anxieties",
      "Extreme mood swings",
      "Abuse of alcohol or drugs",
      "Excessive anger and violent behaviour",
      "Prolonged depression or apathy",
      "Sudden changes in eating or sleeping patterns",
      "Thinking or talking about suicide or harming oneself"
    ]
  }
]

export default function Client({ doctorsData, teamLink }) {
  return (
    <>
      <HeroSection heroSectionData={heroSectionData} />
      <ImageContent ImageContentData={ImageContentData} />
      <ImageSpaceContent reverse bg="gray_bg" ImageSpaceContentData={brainData} />
      <ImageSpaceContent  ImageSpaceContentData={mindData} />
      <ImageSpaceContent reverse bg="gray_bg" ImageSpaceContentData={mentalHealthData} />
      <FullImageContent FullImageContentData={FullImageContentData} />
      <ImageSpaceContent reverse bg="gray_bg" ImageSpaceContentData={whyRelaData} />
      <DoctorsSlider link={teamLink}
        bg=""
        title="Our Experts"
        text="Meet and talk to our experts !"
        doctorsData={doctorsData} />
      <Accordion positionStyle="single" bg="gray_bg" title="Frequently Asked Questions" AccordionData={faqData} />
    </>
  );
}
