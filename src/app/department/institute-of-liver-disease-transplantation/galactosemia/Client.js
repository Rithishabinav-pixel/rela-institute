import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import Accordion from '@/app/components/DepartmentComponents/Accordion/Accordion'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'galactosemia'
const PAGE_NAME = 'Institute of Liver Disease & Transplantation'

const faqData = [
    {
        title: "Which Enzyme Deficiency Causes Galactosemia?",
        content: "The enzyme deficiency that causes galactosemia is a deficiency of galactose-1-phosphate uridylyltransferase. In individuals with classic galactosemia, mutations in the GALT gene lead to either a complete absence or reduced activity of this enzyme. As a result, galactose cannot be effectively converted into glucose, leading to the accumulation of galactose and its toxic byproducts in the body. The enzyme deficiency disrupts the normal metabolism of galactose, causing various symptoms and complications associated with galactosemia."
    }
];

export default function Client() {
  return (
    <>
    <section className={`common_section ${style.treatmentPage}`}>
        <div className={`container section_container ${style.container}`}>
            <TreatmentSidebar
                mode="links"
                items={treatmentLinks}
                deptSlug="institute-of-liver-disease-transplantation"
                currentSlug={CURRENT_SLUG}
                title="Treatments & Procedures"
            />

<div className={style.content}>

{/* back to main department CTA  */}
<BackToDepartmentCTA pageName={PAGE_NAME} link="/department/institute-of-liver-disease-transplantation" />


{/* page heading here  */}
<h1 className={style.pageHeading}>Institute of Liver Disease Transplantation</h1>

{/* sub heading here  */}
<h2 className={style.subHeading}>Galactosemia: Symptoms, Causes, Diagnosis, Treatment</h2>

{/* page contents here  */}
<p>Galactosemia is a <b>rare genetic disorder</b> characterised by the body&apos;s inability to break down galactose, a sugar in milk and dairy products. This condition is caused by <b>mutations in specific genes</b> that are involved in <b>galactose metabolism</b>. The most common form of galactosemia, known as <b>classic galactosemia</b>, is caused by mutations in the <b>GALT gene</b>. When galactose cannot be properly metabolised, it accumulates in the body, leading to various symptoms and potential complications.</p>
<p>Galactosemia can affect individuals of all ages, but it is typically detected in newborns through routine screening tests performed shortly after birth. Newborn screening programs aim to identify infants with elevated galactose levels or their byproducts in their blood. Early detection is crucial for timely intervention and management of the condition. If galactosemia is suspected, further diagnostic tests, such as genetic testing or enzyme activity assays, can be conducted to confirm the diagnosis and identify the specific gene mutations involved.</p>

<h3>Symptoms</h3>
<p>Galactosemia can manifest differently in individuals, but common symptoms may include:</p>
<ul className='common_list'>
    <li>Failure to thrive and poor weight gain in infants</li>
    <li>Vomiting, diarrhea, and irritability after consuming milk or milk products</li>
    <li><Link href="/articles/jaundice-causes-types-treatment-prevention-tips/">Jaundice</Link> (yellowing of the skin and eyes)</li>
    <li>Liver problems, such as <Link href="/department/institute-of-liver-disease-transplantation/hepatomegaly">hepatomegaly</Link> (enlarged liver) or cirrhosis</li>
    <li>Developmental delays, speech difficulties, and learning disabilities</li>
    <li>Cataracts (clouding of the lens in the eye)</li>
</ul>

<h3>Causes</h3>
<p>Galactosemia is caused by mutations in specific genes that are involved in <b>galactose metabolism</b>. These mutations disrupt the production or function of enzymes required to break down galactose. The most common type of galactosemia is known as classic galactosemia, which is caused by mutations in the GALT gene. In rare cases, galactosemia can also be caused by mutations in other genes, such as GALE or GALK.</p>

<h3>Diagnosis and Tests</h3>
<p>Galactosemia is typically diagnosed through newborn screening programs, which involve a blood test shortly after birth. Elevated levels of galactose or its byproducts in the blood can indicate the presence of the disorder. Confirmatory diagnostic tests, such as genetic testing or enzyme activity assays, may be conducted to identify specific gene mutations or measure enzyme activity.</p>

<h3>Types</h3>
<ul className='common_list'>
    <li><b>Classic Galactosemia:</b> Classic galactosemia is the most common and severe condition. It is caused by mutations in the GALT gene, which provides instructions for producing an enzyme called galactose-1-phosphate uridylyltransferase. This enzyme is essential for breaking down galactose into glucose. In the absence or deficiency of this enzyme, galactose builds up in the body, leading to various symptoms and complications.</li>
    <li><b>Galactokinase Deficiency:</b> Galactokinase deficiency (Type II Galactosemia) is a milder form of galactosemia caused by mutations in the GALK1 gene. This gene provides instructions for producing an enzyme called galactokinase, which converts galactose into galactose-1-phosphate. In individuals with galactokinase deficiency, galactose cannot be effectively converted, resulting in the accumulation of galactose in the blood and tissues. Compared to classic galactosemia, the symptoms of galactokinase deficiency are typically milder and may primarily involve the eyes, such as the development of cataracts.</li>
    <li><b>Galactose Epimerase Deficiency:</b> Galactose epimerase deficiency is the rarest form of galactosemia, caused by mutations in the GALE gene. The GALE gene provides instructions for producing an enzyme called UDP-galactose-4-epimerase, which is involved in converting galactose to glucose and vice versa. In individuals with galactose epimerase deficiency, this conversion process is impaired, resulting in the accumulation of galactose in the body. The symptoms of galactose epimerase deficiency can vary but may include developmental delays, liver problems, and other complications similar to classic galactosemia.</li>
    <li><b>Duarte Galactosemia:</b> Duarte galactosemia is a mild, usually asymptomatic form of galactosemia, a metabolic disorder. It is caused by a mutation in the GALT gene, but unlike classic galactosemia, the mutation only partially impairs the function of the GALT enzyme, which is responsible for processing galactose. This means that these people may have some digestive difficulties from foods containing galactose, but they don&apos;t have the same medical complications. They don&apos;t necessarily have to avoid galactose in their diet.</li>
</ul>

<h3>How does this condition affect my child&apos;s body?</h3>
<p>When the body is unable to break down the galactose in the food, it begins to build up in the blood. Galactosemia literally means &quot;galactose in the blood.&quot; When it builds up, it overflows into places it shouldn&apos;t go. It reacts with an enzyme that is not supposed to be involved with it, which converts it to galactitol, an alcohol derivative that is toxic to the body. If left untreated, galactosemia leads to a cascade of side effects, which may include cataracts, developmental delays, intellectual disabilities, speech difficulties, fine and gross motor difficulties, neurological impairments, kidney disease, premature ovarian insufficiency, liver failure, or sepsis.</p>
<p>Children who receive an early diagnosis and treatment usually grow and develop adequately. Children receiving treatment for galactosemia may continue to have speech delays, learning disabilities, behavioural problems, balance and coordination problems (ataxia), tremors, hormone deficiencies, leading to delayed puberty in girls.</p>

<h3>Possible Complications</h3>
<p>Galactosemia, if not properly managed, can lead to a range of complications:</p>
<ul className='common_list'>
    <li>Cataracts</li>
    <li><Link href="/department/institute-of-liver-disease-transplantation/liver-cirrhosis">Cirrhosis of the liver</Link></li>
    <li>Delayed speech development</li>
    <li>Irregular menstrual periods, reduced function of the ovaries leading to ovarian failure and infertility</li>
    <li>Mental disability</li>
    <li>Severe infection with bacteria (E coli sepsis)</li>
    <li>Tremors (shaking) and uncontrollable motor functions</li>
    <li>Death (if there is galactose in the diet)</li>
</ul>

<h3>Management</h3>
<p>Managing galactosemia involves strict dietary restrictions. The primary treatment is the elimination of galactose and lactose (a sugar derived from galactose) from the diet. Infants with galactosemia should be fed with specialised formulas that do not contain lactose or galactose. As children grow older, they may need to follow a diet that avoids milk, dairy products, and other foods containing lactose or galactose. Consulting a registered dietitian experienced in managing galactosemia is essential to ensure a nutritionally balanced diet.</p>

<h3>Treatment</h3>
<p>Individuals with galactosemia may require additional medical interventions based on their specific symptoms. For example:</p>
<ul className='common_list'>
    <li>Newborns with severe symptoms may require intravenous fluids to address dehydration or other complications.</li>
    <li>Individuals with liver disease may require liver transplantation in severe cases.</li>
    <li>Speech therapy, occupational therapy, and special education services can help address developmental delays and learning disabilities.</li>
</ul>

<h3>Symptoms Show Up Later in Life After Treatment</h3>
<p>Even if children receive treatment at an early age, delays in learning and development, as well as speech defects, are common. The specific issues may include:</p>
<ul className='common_list'>
    <li><b>Learning disabilities</b>
        <ul className='common_list'>
            <li>Delay in language learning</li>
            <li>Problems with speech and speech disorders</li>
            <li>Difficulty with fine and gross motor skills</li>
            <li>Difficulty with math and reading</li>
        </ul>
    </li>
</ul>
<ul className='common_list'>
    <li><b>Neurological impairments</b>
        <ul className='common_list'>
            <li>Problems with gait, balance, and fine motor tremors</li>
            <li>Inability to coordinate voluntary movements (ataxia)</li>
            <li>Involuntary muscle contractions (tremors)</li>
            <li>Inaccurate estimation of distance during muscular activity (dysmetria)</li>
        </ul>
    </li>
</ul>
<ul className='common_list'>
    <li><b>Ovarian failure</b>
        <ul className='common_list'>
            <li>Almost all females with severe or classic galactosemia develop premature ovarian insufficiency, in which the ovaries stop releasing eggs earlier than normal.</li>
            <li>Most females are unable to have children as a result of this premature loss of ovarian function.</li>
        </ul>
    </li>
</ul>

<h3>Prevention</h3>
<p>Galactosemia is an inherited disorder, and currently, there is no known way to prevent its occurrence. Genetic counselling is recommended for couples with a family history of galactosemia or those who have previously had an affected child. Prenatal testing, such as chorionic villus sampling or amniocentesis, can be performed during pregnancy to determine if the fetus has galactosemia. Early diagnosis and management are vital to prevent or minimise the complications associated with galactosemia.</p>

<h3>Diet for Galactosemia Patients</h3>
<p><b>What is safe to eat?</b></p>
<p>The primary treatment for galactosemia is to eliminate all foods containing lactose and galactose from the diet. Consult a physician and a dietitian specializing in metabolic disorders to determine the appropriate modified diet plan for your child.</p>
<p>Typically, children begin eating solid foods between 4 to 6 months of age. For a child on a galactose-restricted diet, safe options include protein-rich foods such as beef, poultry, and eggs, as well as most fruits, vegetables, and grains.</p>
<p><b>Calcium supplements</b></p>
<p>Not consuming milk can make children with galactosemia have low calcium levels. They may have to take calcium supplements every day to help ensure they receive enough calcium. In addition to calcium, vitamin D supplements may also be recommended.</p>
<p><b>What foods should be avoided?</b></p>
<p>All foods containing milk and all dairy products, such as cow&apos;s milk, butter, yogurt, cheese or ice cream must definitely be avoided. These children must also avoid any food or drugs that contain casein, curds, whey or whey solids.</p>

<h3>When to Contact a Medical Professional?</h3>
<p>You must contact a medical professional immediately if an infant with galactosemia experiences any of the following: vomiting, diarrhoea, lethargy, jaundice, failure to thrive, or signs of dehydration like dry mouth or decreased urination. Additionally, seek immediate attention for severe behavioural changes or unresponsiveness. Early intervention is crucial for managing galactosemia and preventing serious complications.</p>

</div>

        </div>
    </section>

<Accordion AccordionData={faqData} title={"Frequently Asked Questions"} text="" bg={`gray_bg`} />

    </>
  )
}
