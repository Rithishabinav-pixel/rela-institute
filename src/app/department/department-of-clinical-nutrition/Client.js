import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { deptNav } from './deptNav';
import style from '../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';

const DEPT_URL = "department-of-clinical-nutrition"


export default function Client() {


  return (
    <section className={`common_section ${style.treatmentPage}`}>
      <div className={`container section_container ${style.container}`}>
        <TreatmentSidebar
          mode="links"
          items={deptNav}
          title="Quick Links"
          deptSlug={DEPT_URL}
        />

       <div className={style.content}>


<h2 className='common_heading'>Department of <span>Clinical Nutrition</span></h2>

  <h2 className={style.subHeading}>
    Overview
  </h2>

  <p>
    The Department of Clinical Nutrition at Rela Hospital provides comprehensive nutrition
    support. Our services include everything from diagnosis and prevention to managing dietary
    modifications in patients. Our qualified dieticians use personalized dietary practices to
    provide our patients with complete nutritional therapy that improves their general health
    and well-being.
  </p>

  <h3>About The Department</h3>

  <p>
    Rela Hospital is proud to introduce its fully functional and well-equipped Clinical
    Nutrition. The main objective of this department is to offer disease-specific and
    nutritionally balanced diets to improve patients&rsquo; nutritional status and general
    wellness. Our Clinical Nutrition Department&rsquo;s services center on assessment,
    therapeutic diets, and professional dietary advice.
  </p>

  <p>
    Our department addresses a broad spectrum of nutritional challenges, including the double
    burden of malnutrition, which encompasses undernutrition and overweight issues in pediatric
    and adult patients. According to the World Health Organization (WHO), nutrition is a
    critical component of health and development. Better nutrition is linked to improved
    infant, child, and maternal health, stronger immune systems, safer pregnancy and
    childbirth, a lower risk of non-communicable diseases, and increased longevity.
  </p>

  <p>
    At Rela Hospital, we aim to maximize these health benefits for you by providing you with
    complete and individualized nutritional care.
  </p>

  <h3>Diet Consultation Services</h3>

  <p>
    Under Clinical Nutrition consultation services, the patient&rsquo;s 24-hour diet recall is
    taken, and the diet is modified following the patient&rsquo;s dietary habits and
    disease-specific requirements. The diet prescribed is written and given to the
    patient/relative. The patient and the patient&rsquo;s relatives are educated about the
    specific diet prescribed to meet the realistic goals established.
  </p>

  <p>
    The diet consultation provides services to all age groups, including Pediatrics, Adults,
    and Geriatrics. Patients are counseled regarding diet in all Medical and Surgical
    Specialties, such as:
  </p>

  <h3>General Diet Plans</h3>

  <h4>Healthy balanced diet</h4>

  <p>
    A healthy balanced diet includes a complete wholesome meal including whole grain pulses
    with a good amount of vegetables, nuts and seeds completed by fruit and curd with less of
    sugars and oil for seasonings ,salt for taste.
  </p>

  <h4>Keto diet</h4>

  <p>
    The Ketogenic diet is a low-carbohydrate, high-fat, and normal-protein diet. Due to the low
    carbohydrate intake, the body starts using fat as an energy source in the form of ketone
    bodies, which are effective for seizures and weight loss.
  </p>

  <Image
    src="/assets/images/department-of-clinical-nutrition/keto-diet.jpg"
    alt="Keto diet"
    width={1920}
    height={1080}
    style={{ width: '100%', height: 'auto' }}
  />

  <h4>Low carbohydrate diet for pre-diabetic individuals</h4>

  <p>
    A low carb diet is individualized with sources such as vegetables, fruits, pulses &amp;
    whole grains. The protein intake is maximized to 25% of calories to prevent conversion of
    dietary protein to energy. Extra fibre is suggested to reduce calorie density &amp; promote
    satiety.
  </p>

  <Image
    src="/assets/images/department-of-clinical-nutrition/low-carbohydrate-diet.jpg"
    alt="Low carbohydrate diet for pre-diabetic individuals"
    width={1920}
    height={1080}
    style={{ width: '100%', height: 'auto' }}
  />

  <h4>Underweight and overweight management</h4>

  <p>
    Being underweight may also indicate poor nutrition. Gaining weight safely is important and
    includes eating more nutrient-dense foods and consuming enough high-quality proteins.
  </p>

  <h4>Anti-ageing diet</h4>

  <h3>Diabetes Management</h3>

  <h4>Diabetes type 1 diets</h4>

  <p>
    There&rsquo;s no specific &ldquo;diabetes diet,&rdquo; but eating a nutritious, low-fat,
    high-fiber diet is recommended.
  </p>

  <ul className="common_list">
    <li>Adjust your insulin dose according to the carbohydrates you consume.</li>
    <li>Monitor your blood sugar levels regularly.</li>
    <li>Maintain a healthy body weight through balanced eating and regular exercise.</li>
    <li>
      Learn to count carbohydrates in your meals to ensure you administer the correct amount of
      insulin, allowing your body to use the carbohydrates properly. A registered dietitian can
      help you create a personalized meal plan.
    </li>
  </ul>

  <h4>Diabetes type 2 diets</h4>

  <p>
    Type 2 diabetes results from high blood sugar levels due to either insufficient insulin
    production or the body&rsquo;s resistance to insulin.
  </p>

  <ul className="common_list">
    <li>
      Over time, high blood sugar can lead to complications such as heart attacks, strokes,
      and problems with your eyes, kidneys, and feet.
    </li>
    <li>Focus on healthy eating, making the right food choices, and maintaining a healthy weight.</li>
    <li>Stay active and schedule regular health check-ups to manage your condition effectively.</li>
  </ul>

  <h3>Cardiac Health</h3>

  <h4>Cardiac diet</h4>

  <p>
    Include a wide variety of fruits and vegetables, whole grains, and healthy sources of
    protein such as legumes, fish, and seafood.
  </p>

  <h3>Renal Health</h3>

  <h4>Renal diet</h4>

  <ul className="common_list">
    <li>
      Buy fresh food often: Sodium (a part of salt) is added to many prepared or packaged foods
      found at supermarkets or restaurants.
    </li>
    <li>
      Cook from scratch: Prepare your own meals instead of relying on prepared, fast foods,
      frozen dinners, or canned goods, which tend to have higher sodium levels. When you cook
      at home, you control the ingredients.
    </li>
    <li>Use spices and herbs: Replace salt with sodium-free seasonings, spices, and herbs for flavor.</li>
    <li>
      Check nutrition labels: Look for sodium on the Nutrition Facts label. A Daily Value of
      20% or more indicates the food is high in sodium.
    </li>
  </ul>

  <h4>Renal calculi (kidney stones)</h4>

  <h4>Nephrotic syndrome</h4>

  <h4>Acute Kidney Injury (AKI)</h4>

  <h4>Chronic Kidney Disease (CKD)</h4>

  <h4>Dialysis nutrition</h4>

  <h3>Gastrointestinal Health</h3>

  <h4>Diets for gastrointestinal diseases</h4>

  <h4>Ulcer/Gastritis</h4>

  <h4>Gastroesophageal reflux (GERD)</h4>

  <h4>Pancreatitis</h4>

  <h4>Celiac disease</h4>

  <h4>Ulcerative colitis</h4>

  <h4>Crohn&rsquo;s disease</h4>

  <h4>Gut health</h4>

  <p>
    Gut health is influenced by many factors, including diet, environment, antibiotic use,
    stress, sleep, and genetics.
  </p>

  <p>
    To support gut health, focus on consuming foods rich in fiber, fermented foods, probiotics,
    polyphenols, and adequate fluids. Additionally, reduce the intake of processed, sugary, and
    high-fat foods.
  </p>

  <h3>Liver Health</h3>

  <h4>Liver health diet</h4>

  <h4>Fatty liver diet</h4>

  <h4>Cirrhosis diet</h4>

  <p>
    Advanced liver disease (cirrhosis) is often associated with muscle and body fat loss. It
    is very important to recognize malnutrition in patients with liver failure in order to
    address and resolve it.
  </p>

  <h4>End-stage Liver Disease (ESLD)</h4>

  <h4>Post-liver transplant diet</h4>

  <h3>Specialized Nutrition</h3>

  <h4>Bariatric nutrition</h4>

  <p>Eat balanced meals in small portions.</p>

  <p>Follow a diet low in calories and adequate in protein.</p>

  <p>Keep a daily record of your food portions, as well as your calorie and protein intake.</p>

  <p>Eat slowly and chew small bites of food thoroughly.</p>

  <p>Avoid sugar, sugar-containing foods, beverages, concentrated sweets, and fruit juices.</p>

  <h4>Cancer nutrition</h4>

  <h4>Heart disease nutrition</h4>

  <h4>Epilepsy (Keto diet)</h4>

  <h4>Home tube feeding</h4>

  <p>
    Critical Illness: Critical illness is associated with catabolic stress, and patients are
    often unable to meet adequate caloric intake through oral consumption. Therefore, tube
    feeding is required to prevent malnutrition and associated complications.
  </p>

  <h4>Home parenteral/IV nutrition</h4>

  <p>
    People whose digestive systems cannot absorb or tolerate enough food orally may require
    parenteral nutrition. When administered at home, this is referred to as home parenteral
    nutrition. It may be necessary for weeks, months, or even for life in some cases, such as
    with short bowel syndrome, ischemic bowel disease, cancer, or Crohn&rsquo;s disease.
  </p>

  <Image
    src="/assets/images/department-of-clinical-nutrition/parenteral-diet.jpg"
    alt="Home parenteral/IV nutrition"
    width={1920}
    height={1080}
    style={{ width: '100%', height: 'auto' }}
  />

  <h3>Pediatric Nutrition</h3>

  <ul className="common_list">
    <li>Preterm nutrition</li>
    <li>Underweight and overweight management in children</li>
  </ul>

  <h3>Fertility Nutrition</h3>

  <p>
    A few natural approaches, including certain eating habits and lifestyle strategies, may
    help increase fertility.
  </p>

  <p>
    If you have ongoing challenges with fertility, it&rsquo;s important to talk to a healthcare
    professional. There may be an underlying cause or contributing factor that requires
    nutritional intervention, and dietary changes may help boost fertility.
  </p>

  <h3>Inborn errors of metabolism</h3>

  <p>
    Congenital metabolic disorders occur in 1 in 2,500 births. These diseases involve the
    failure of metabolic pathways responsible for the breakdown or storage of carbohydrates,
    fatty acids, and proteins.
  </p>

  <h4>Carbohydrate Metabolism Disorders:</h4>

  <ul className="common_list">
    <li>
      Fructose metabolism disorders : Children with this disorder should avoid dietary
      fructose and sucrose, which are found in fruits, table sugar (sucrose), and infant
      formulas containing sucrose.
    </li>
    <li>
      Galactosemia : This condition is usually caused by a defective component in the
      galactose metabolism pathway. When galactose is consumed (e.g., in milk),
      galactose-1-phosphate accumulates.
    </li>
    <li>
      Glycogen storage diseases (GSD) : Glycogen is broken down into glucose during starvation
      or when the body needs extra energy. Glycogen breakdown disorders in the liver cause GSD
      types III, IV, VI, and IX.
    </li>
    <li>Other carbohydrate metabolism disorders.</li>
  </ul>

  <h4>Amino Acid/Protein Disorders:</h4>

  <ul className="common_list">
    <li>Phenylketonuria (PKU)</li>
    <li>Type 1 Tyrosinemia (HT-1)</li>
    <li>Glutaric Aciduria Type 1 (GA-1)</li>
    <li>Isovaleric Aciduria (IVA)</li>
    <li>Methylmalonic Aciduria and Propionic Aciduria (MMA/PA)</li>
    <li>Classical Homocystinuria (HOM)</li>
    <li>Maple Syrup Urine Disease (MSUD)</li>
    <li>
      Urea Cycle Disorders (UCD) : A low amino acid/protein diet is the principal treatment for
      inherited amino acid disorders (IMDs).
    </li>
  </ul>

  <h4>Fatty Acid Oxidation Disorders (FAODs):</h4>

  <p>
    These disorders involve the fatty acid transport using the carnitine transport pathway.
    Children with medium-chain acyl-CoA dehydrogenase deficiency (MCAD) are treated by
    administering carnitine and avoiding excessive fat intake.
  </p>

  <h3>Women&rsquo;s Health</h3>

  <h4>Pregnancy</h4>

  <p>
    A mother should be healthy and well-nourished to provide vitamins, minerals, fats, and
    energy in appropriate quantities for her own health and the child&rsquo;s growth. The BMI
    should be between 18.5 and 23 at the time of conception. BMI values between 23 and 27.5
    indicate overweight, while those greater than 27.5 indicate obesity. Obese individuals
    should consult a dietitian.
  </p>

  <Image
    src="/assets/images/department-of-clinical-nutrition/pregnancy-diet.jpg"
    alt="Pregnancy"
    width={1920}
    height={1080}
    style={{ width: '100%', height: 'auto' }}
  />

  <h4>PCOS diet</h4>

  <p>
    Polycystic ovary syndrome, or PCOS , is an endocrine (hormonal) condition that can cause
    multiple ovarian cysts, abnormal hair growth, inflammation, and other symptoms. A
    well-balanced diet emphasizing non-starchy vegetables, fruits, lean proteins, healthy
    carbohydrates, and low-fat dairy can help people with PCOS improve their health and prevent
    complications.
  </p>

  <Image
    src="/assets/images/department-of-clinical-nutrition/pcos-diet.jpg"
    alt="PCOS diet"
    width={1920}
    height={1080}
    style={{ width: '100%', height: 'auto' }}
  />

  <h3>Bone Health</h3>

  <h4>Diets for bone health</h4>

  <p>
    Good sources of calcium include dairy products, almonds, broccoli, kale, fish like salmon
    with bones, sardines and soy products, such as tofu.
  </p>

  <Image
    src="/assets/images/department-of-clinical-nutrition/bone-health-diet.jpg"
    alt="Diets for bone health"
    width={1920}
    height={1080}
    style={{ width: '100%', height: 'auto' }}
  />

  <h2 id="experts" className={style.subHeading}>
    Our Experts
  </h2>

  <p>Meet and talk to our experts !</p>

  <p>
    Meet our Experts &mdash;{' '}
    <Link href="/department/department-of-clinical-nutrition/team">
      view the Department of Clinical Nutrition team
    </Link>
    .
  </p>

</div>


      </div>
    </section>
  );
}
