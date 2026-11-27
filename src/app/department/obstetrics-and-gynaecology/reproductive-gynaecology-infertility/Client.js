import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'reproductive-gynaecology-infertility'
const PAGE_NAME = 'Obstetrics and Gynaecology'

export default function Client() {
  return (
    <section className={`common_section ${style.treatmentPage}`}>
        <div className={`container section_container ${style.container}`}>
            <TreatmentSidebar
                mode="links"
                items={treatmentLinks}
                deptSlug="obstetrics-and-gynaecology"
                currentSlug={CURRENT_SLUG}
                title="Treatments & Procedures"
            />

<div className={style.content}>

{/* back to main department CTA  */}
<BackToDepartmentCTA pageName={PAGE_NAME} link="/obstetrics-and-gynaecology" />


{/* page heading here  */}
<h1 className={style.pageHeading}>Obstetrics and Gynaecology</h1>

{/* sub heading here  */}
<h2 className={style.subHeading}>Reproductive Gynaecology & Infertility</h2>

{/* page contents here  */}
<p>The magic of childbirth and the journey to motherhood is truly a wonderful experience. We want to make it achievable for those seeking to experience it and our Reproductive Gynaecology & Infertility department is committed to providing the best services to those seeking our help.</p>

<h3>Menstrual Disorders</h3>
<p>Menstrual cycle signifies all the changes a woman&rsquo;s body undergoes every month in preparation for a possible pregnancy. She ovulates mid-cycle and if she does not get pregnant, menstruation occurs. Each cycle occurs between 21 &ndash; 35 days and may last anywhere between 2-8 days. Disturbances in the menstrual cycle and associated complications are usually the reason behind fertility issues. The root cause is often hormonal imbalance and targeted therapies are particularly effective in correcting the issue.</p>

<h3>Common Menstrual Complaints</h3>
<p>Here are few common menstrual complaints seen in women across the menstruating age:</p>
<ul className='common_list'>
    <li>Premenstrual syndrome (PMS)</li>
    <li>Painful Periods</li>
    <li>Irregular Periods</li>
    <li>Amenorrhea</li>
    <li>Heavy bleeding</li>
    <li>Scanty bleeding</li>
</ul>

<h3>Menstrual Complaints &ndash; Diagnosis</h3>
<p>Our doctors will talk to you about the problems you are experiencing and will do an examination and blood work if required. An ultrasound will be performed to check for PCOS, endometriosis and any other abnormalities if required. In case further investigation is needed, you will be advised a hysteroscopy and endometrial biopsy, etc.</p>

<h3>Menstrual Complaints &ndash; Treatments</h3>
<p>Based on the results of your tests, our doctors will discuss a treatment plan with you. This involves the use of contraceptives to regulate your cycles and relieve you of your PMS, to prescribing hormonal injections to get your condition under control.</p>

<h3>Fertility Issues</h3>
<p>Fertility issues can occur in either partner and make conception very difficult. Fortunately, there are numerous therapies that improve the chances of pregnancy. The type of technique to follow is often determined after a thorough assessment of the patient&rsquo;s history.</p>

<h3>Fertility Treatments and Procedures</h3>
<p>Infertility is a serious problem amongst the adult population, today. According to a WHO survey, one in every four couples suffer from infertility related problems.</p>

<h3>What Is Infertility?</h3>
<p>Infertility can be defined as the inability to get pregnant or conceive within 12 months of unprotected sex.</p>

<h3>What Causes Infertility?</h3>
<p>Infertility can be due to problems with the male or female partner or both is some cases. Infertility due to female-factor accounts to over 30%. There are many causes that could lead to infertility and many others that we aren&rsquo;t even aware of. These get classified under unexplained infertility.</p>
<p>Common Female-factor infertility:</p>
<ul className='common_list'>
    <li>Ovulation disorders</li>
    <li>Advanced Maternal Age (greater than 35 years)</li>
    <li>Tubal blockage or occlusion</li>
    <li>Endometriosis</li>
    <li>Fibroids & Polyps</li>
    <li>History of Pelvic Infections or STDs</li>
    <li>Hormonal Imbalance</li>
    <li>Dealing with infertility</li>
</ul>
<p>Infertility could be quite stressful for couples. At Dr. Rela&rsquo;s we understand the pains and emotional turmoil experienced by couples to get pregnant on their own. To help them, our practitioners are well-trained in the latest advancements in the area of infertility and are qualified to perform various procedures in the most successful way. Required investigations are done for both partners to identify the underlying issue and give the best treatment possible.</p>

<h3>Fertility Assessment</h3>
<p>A couple&rsquo;s fertility is thoroughly evaluated before drawing up a treatment protocol. Here&rsquo;s how we do it at Dr. Rela&rsquo;s Institute,</p>
<p><b>For Women:</b></p>
<p><b>Step 1: </b>Collecting the medical and fertility history of the couple</p>
<p><b>Step 2: </b>Blood work to check the hormonal levels (FSH, TSH, AMH), CBC, Haemoglobin, Diabetes, STD screening, Tuberculosis, etc.</p>
<p><b>Step 3: </b>Pap smear</p>
<p><b>Step 4: </b>Transvaginal Scan to assess the position of the Uterus, identify any uterine abnormalities, ovarian cysts, endometrial health, etc.</p>
<p><b>Step 5: </b>If required, Check the patency of the Fallopian Tubes with the help of Sonosalpingogram and Hysterosalpingogram.</p>
<p><b>Step 6: </b>If required, Hysteroscopy to get a thorough picture of the inside of the uterus.</p>
<p><b>For Men:</b></p>
<p><b>Step 1: </b>Blood work to check for STD, Diabetes, CBC</p>
<p><b>Step 2: </b>Semen Analysis: Sperm Count, Motility & Morphological fitness</p>
<p><b>Step 3: </b>Sperm DNA fragmentation (If required)</p>
<p><b>Step 4: </b>Assess Retrograde Ejaculation by testing the Urine sample (If required)</p>
<p>Once these tests are performed, our fertility experts will thoroughly assess your case and will discuss the prognosis with you and your partner. The treatment plan that&rsquo;s suggested will consider various factors like your age, years of trying to conceive, underlying conditions, etc.</p>
<p>Infertility treatments offered at Dr. Rela&rsquo;s Institute:</p>
<ul className='common_list'>
    <li>IUI</li>
    <li>IVF</li>
    <li>ICSI</li>
    <li>Surrogacy</li>
    <li>Donor Sperm, Egg & Embryo Programs</li>
    <li>HES (Hysteroscopy & Endometrial Scraping) before IVF</li>
    <li>Intralipid treatment</li>
    <li>PRP treatment</li>
</ul>

<h3>Ovarian Cyst</h3>
<p>Cysts are small fluid filled sacs in the ovaries and are often formed due to the menstrual cycle. Some cysts have functional purposes such as the release of estrogen and progesterone. Others can cause severe discomfort and pain. Larger cysts require surgery to be removed as there are no effective preventive measures available yet.</p>
<p>Contraception: Family planning and birth control can be achieved by employing various forms of contraception as per the individual&rsquo;s needs.</p>

<h4>Temporary Method (Short Term, Long Term)</h4>
<p>Temporary contraceptive methods are reversible and women can conceive once they have been removed. There are both short term and long-term methods to achieve this. Short term methods include abstaining from sexual intercourse during fertile periods, using hormonal pills that prevent ovulation or using barriers such as a cervical cap that prevents sperm from reaching the egg.</p>
<p>Long term methods provide more durable contraceptive protection that can last about a decade. The most common technique is a T-shaped device placed inside the uterus. It is called an intrauterine device and is essentially a barrier that stops the sperm from reaching the egg.</p>

<h4>Permanent Method &ndash; Laparoscopic Sterilization</h4>
<p>A permanent method is an irreversible form of birth control that completely nulls conception. The method that&rsquo;s predominantly adopted is called Laparoscopic sterilization or tubal ligation. It involves blocking a woman&rsquo;s fallopian tubes in order to ensure that the eggs don&rsquo;t fertilize.</p>

</div>

        </div>
    </section>
  )
}
