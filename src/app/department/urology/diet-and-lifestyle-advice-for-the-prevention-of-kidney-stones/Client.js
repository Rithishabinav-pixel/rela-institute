import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'diet-and-lifestyle-advice-for-the-prevention-of-kidney-stones'
const PAGE_NAME = 'Urology'

export default function Client() {
  return (
    <section className={`common_section ${style.treatmentPage}`}>
        <div className={`container section_container ${style.container}`}>
            <TreatmentSidebar
                mode="links"
                items={treatmentLinks}
                deptSlug="urology"
                currentSlug={CURRENT_SLUG}
                title="Treatments & Procedures"
            />

<div className={style.content}>

{/* back to main department CTA  */}
<BackToDepartmentCTA pageName={PAGE_NAME} link="/department/urology" />


{/* page heading here  */}
<h1 className={style.pageHeading}>Department of Urology</h1>

{/* sub heading here  */}
<h2 className={style.subHeading}>Diet And Lifestyle Advice For The Prevention Of Kidney Stones</h2>

{/* page contents here  */}
<h3>Do&rsquo;s and Dont&rsquo;s for renal stones prevention</h3>
<table>
<thead>
<tr>
<th scope="col">Do&rsquo;s</th>
<th scope="col">Dont&rsquo;s</th>
</tr>
</thead>
<tbody>
<tr>
<td><b>Drink sufficient water</b>/juices to make urine colourless</td>
<td>Avoid drinking lot of coffee/tea and <b>alcoholic beverages</b></td>
</tr>
<tr>
<td>Consume adequate amount of calcium everyday</td>
<td>Avoid highly salted food</td>
</tr>
<tr>
<td>Increase intake of citrate in diet</td>
<td>Avoid high oxalate containing foods</td>
</tr>
<tr>
<td></td>
<td>Reduce consumption of protein</td>
</tr>
</tbody>
</table>

<h3>What are kidney stones?</h3>
<p>The function of the <b>kidney</b> is to excrete waste products in the urine from your body. These waste products are in the form of salts like creatinine, sodium, uric acid, oxalate and others. Kidney stones can develop from these waste products in your urine. Large amounts of waste products in small volumes of urine can cause these salts to form crystals, much like how common salt is prepared from sea water by evaporating water under the sun.</p>
<p>These crystals can then join together to form a hard lump called a <b><Link href="/department/urology/kidney-stones">kidney stone</Link></b>. Kidney stones differ in size. Although small kidney stones may pass out of the body in urine, causing only minor discomfort, larger kidney stones can be painful and may need further intervention to remove them. Commonly, stones are formed of calcium oxalate or uric acid. Very rarely due to repeated infection in the urinary tract, phosphate stones form in urine. The type of stone can be determined by analysing the stone composition upon removal of stone by surgery or analysis of stone passed by you.</p>
<p>All patients who have had a kidney stone will have blood tests to check their kidney function, and make sure that their uric acid and calcium levels are not raised.</p>
<p>In high-risk stone formers (young patients and those who have had repeated stones), two 24-hour urine samples should be collected to measure the level of several chemicals in the urine. This will help us to identify the cause of stone formation and advice on how to prevent further stone formation.</p>

<h3>General advice</h3>
<p>1) Maintain adequate fluid intake enough to make your urine clear or colourless. You can drink tea, coffee &amp; alcohol in moderation, but most of your fluid intake should be water.</p>
<p><b>Tips to increase your fluid intake:</b></p>
<ul className='common_list'>
    <li>Take a large bottle of water when you are out so that you can sip it throughout the day</li>
    <li>Have a glass of water every hour</li>
    <li>Have a drink at set times of the day i.e. when you wake up or before you go to bed</li>
    <li>Have two drinks at each meal time- one before and one after your meal</li>
    <li>Eat foods that have a high fluid content i.e. soups, jellies, fruit and vegetables. (If you have calcium oxalate stones, try to avoid high oxalate fruit and vegetables- see below)</li>
</ul>
<p><b>2) Limit salt intake.</b></p>
<p>Having too much salt in your diet can increase your <b>risk of developing kidney stones.</b></p>
<p>To prevent this, limit your salt intake to no more than 6g of salt per day</p>
<p><b>Tips to reduce salt intake:</b></p>
<ul className='common_list'>
    <li>Don&rsquo;t add any salt to cooking or at the table</li>
    <li>Avoid high salt foods e.g., cheese, nuts, crisps, pickles and ready meals</li>
</ul>
<p>Reduce intake of animal protein (meat and dairy), particularly red meat as it alters the pH of urine- makes it acidic which causes stones.</p>
<p><b>3) Maintain adequate dietary calcium</b></p>
<p>Calcium is used by the body to bind oxalate in your gut. A diet low in calcium can lead to an increased amount of oxalate in your urine, which increases the risk of developing kidney stones. A daily intake of up to 1000 mg per day is safe for calcium stone formers. A normal, varied diet will give you about 500 mg of calcium each day.</p>
<p>Low calcium diets are therefore not recommended and you should aim to maintain an adequate calcium intake through your food.</p>
<table>
<thead>
<tr>
<th scope="col">Foodsrichincalcium</th>
<th scope="col">Amount</th>
<th scope="col">Calcium (mg)</th>
</tr>
</thead>
<tbody>
<tr>
<td><b>Calcium-fortifiednon-dairymilks, juices</b></td>
<td>1cup</td>
<td>400-450</td>
</tr>
<tr>
<td><b>Milk,buttermilk(lowerfatisbest)</b></td>
<td>1cup</td>
<td>300</td>
</tr>
<tr>
<td><b>Yoghurt fromcow&rsquo;smilk;soyyogurt</b></td>
<td>3/4cup</td>
<td>150-300</td>
</tr>
</tbody>
</table>
<p>You should avoid excessive intakes of calcium, i.e. vitamin supplements that contain calcium. If you have too much calcium in your urine, you may benefit from restricting your calcium intake</p>
<p><b>4. Increase intake of fruit and vegetables (at least five portions per day).</b></p>
<p>5. Drink fruit juices, but avoid grapefruit juice.</p>
<p>6. Ensure adequate fibre intake</p>
<p>7. Maintain a healthy weight</p>
<p>8. A higher Body Mass Index (BMI) has been associated with a higher risk of developing kidney stones. Maintaining a healthy weight may therefore reduce the risk of developing kidney stones.</p>
<p>9. Take adequate citrates -Citrates reduces stone formation. Lime/Lemon is a good source of citrates. 3 lime in a day produced adequate citrates to prevent growth of stones.</p>

<h3>Advice based on specific stones</h3>
<p>If you have calcium oxalate stones&hellip;</p>
<p>A diet high in oxalates may affect the level of oxalate in your urine.</p>
<p>High oxalate foods include: strawberries, spinach, beetroot, sesame seeds, okra, radish. These are to be avoided</p>
<p><b>Moderate oxalate food</b>: Black tea, chocolate, nuts (including peanut butter), soy products (tofu, soy milk, soy cheese &amp; soy ice cream) cocoa and chocolates. These have to be reduced but not avoided completely.</p>

<h3>If you have uric acid stones&hellip;</h3>
<p>You should try to limit your dietary intake of purines which are broken down in the body to into uric acid.</p>
<p>The main dietary sources of purines are:</p>
<ul className='common_list'>
    <li><b>Meat &ndash;</b> all meats, including liver, heart, kidney.</li>
    <li><b>fish &ndash;</b> especially crab, herring, mackerel, sardines, shrimps</li>
    <li><b>Others &ndash;</b> cauliflower, mushrooms, peas, beans, brinjal &amp; spinach.</li>
</ul>
</div>

        </div>
    </section>
  )
}
