"use client"

import React, { useEffect, useState } from 'react'
import style from './robotic.module.css'
import Image from 'next/image'
import Link from 'next/link'
import Button from '@/app/components/UI/Button'



const healthCheckData = [
    {
        icon: "/assets/images/confident.svg",
        title: "Experienced Surgical Leadership",
        text: "Led by Prof. Mohamed Rela, an internationally recognised liver transplant surgeon known for his work in complex abdominal and minimally invasive surgery."
    },
    {
        icon: "/assets/images/accurate.svg",
        title: "Advanced Da Vinci Robotic Technology",
        text: "The Da Vinci Robotic System provides 3D magnified vision, enhanced depth perception and greater instrument dexterity, supporting delicate surgical movements and vascular control."
    },
    {
        icon: "/assets/images/expert.svg",
        title: "A Commitment to Donor Well-being",
        text: "We recognise the courage behind every living donation. Donor safety, comfort and well-being remain central to our surgical approach."
    },
    {
        icon: "/assets/images/qa.svg",
        title: "A Minimally Invasive Surgical Approach",
        text: "Robotic donor hepatectomy offers smaller incisions and is associated in the original content with reduced postoperative pain, minimal blood loss and faster recovery."
    }
];

const roboticCardData = [
    {
        icon: "/assets/department-icons/urology.svg",
        name: "Urology",
        link: "/department/urology"
    },
    {
        icon: "/assets/department-icons/obstetrics-and-gynaecology.svg",
        name: "Gynaecology",
        link: "/department/obstetrics-and-gynaecology"
    },
    {
        icon: "/assets/department-icons/hpb-surgery-liver-transplantation.svg",
        name: "HPB Surgery",
        link: "/department/hpb-surgery-liver-transplantation"
    },
    {
        icon: "/assets/department-icons/cancer-centre.svg",
        name: "Cancer Care",
        link: "/department/institute-of-cancer-centre"
    }
];

const faq = [
    {
        title: "What is robotic living donor liver surgery?",
        content: "Robotic living donor liver surgery is a minimally invasive surgical approach in which a surgeon uses a robotic-assisted system to perform donor hepatectomy, the procedure to remove a portion of the donor's liver for transplantation."
    },
    {
        title: "What robotic system is used at Rela Institute?",
        content: "Rela Institute uses the Da Vinci Robotic System as the platform for robotic living donor surgery."
    },
    {
        title: "How does robotic technology assist the surgeon?",
        content: "The system provides 3D magnified vision, enhanced depth perception and greater instrument dexterity. These capabilities support delicate dissection and vascular control during surgery."
    },
    {
        title: "What are the potential benefits of robotic donor hepatectomy?",
        content: "<ul class='common_list' style='margin-bottom:16px'><li>Smaller, less visible scars.</li><li>Reduced postoperative pain.</li><li>Minimal blood loss.</li><li>Faster recovery.</li><li>Shorter hospital stays.</li></ul><p>Individual outcomes may vary, and the surgical team can explain the expected benefits and risks for each donor.</p>"
    },
    {
        title: "Is robotic surgery safer than conventional open surgery?",
        content: "Robotic technology provides enhanced visualisation and instrument control. However, the suitability and safety of a surgical approach depend on the donor's individual clinical condition and the surgeon's assessment. The surgical team can explain the available options."
    },
    {
        title: "Who leads robotic living donor liver surgery at Rela Institute?",
        content: "Robotic living donor liver surgery at Rela Institute is led by Prof. Mohamed Rela."
    },
    {
        title: "Has Rela Institute performed robotic liver transplantation in children?",
        content: "Rela has performed a successful robotic living donor liver transplantation for a five-year-old child with a complex metabolic liver disorder."
    },
    {
        title: "Will every living liver donor be eligible for robotic surgery?",
        content: "Not necessarily. The suitability of robotic donor surgery depends on individual medical and anatomical considerations. A specialist evaluation is required to determine the appropriate surgical approach."
    }
];

const splitIndex = Math.max(5, Math.ceil(faq.length / 2));

const firstFaq = faq.slice(0, splitIndex);
const secondFaq = faq.slice(splitIndex);


export default function page() {

         const [mobile,setMobile] = useState(false);
         const [laptop,setLaptop] = useState(false);
         const [activeFaq,setActiveFaq] = useState(0);

          useEffect(()=>{
        
            const checkDevice = () =>{
            setMobile(window.innerWidth<1200);
            setLaptop(window.innerWidth<1600)
            }
        
            checkDevice();
            window.addEventListener("resize",checkDevice);
        
            return(()=>{
            window.removeEventListener("resize",checkDevice);
            })
        
        
          },[])


  return (
  <>
  
      <section className={`${style.bannerSection}`}>
        <div className={`${style.container} container`}>
            <div className={`top_heading ${style.top_heading} left`} data-aos="fade-up">
                <h1 className='white_text common_heading'>Care That Supports You <br className='desktop_break'/><span>at Every Step</span></h1>
                <p className='white_text'>From admission and appointments to hospital services and discharge support, find the information you need to make your care journey at Rela Hospital easier and more comfortable.</p>
                           <div className={style.buttons}>     <Button classname={`orange_btn`} link="/department/robotic-surgery/team" text="Meet Our Experts"/>

                <Button classname={`white_btn orange_stroke`} link="https://appointments.relainstitute.com/" text="Book an Appointment"/>
                </div>
            </div>
        </div>
    </section>
  
  {/* overview  */}
  
  <section className={`common_section ${style.overview_section}`}>
    <div className={`container section_container ${style.container}`}>
        <div className={style.image} data-aos="fade-right">
            <Image src="/assets/images/robotic-overview.png" width={826} height={703} alt='A Thoughtful Approach to Your Liver Donation Journey'/>
        </div>
        <div className={style.content} data-aos="fade-left">
            <div className={`${style.top_heading} top_heading left`}>
                <h2 className='common_heading'>A Thoughtful Approach to Your Liver Donation Journey</h2>
                <p>Living donor liver transplantation involves a healthy individual donating a portion of their liver to someone in need of a transplant. As one of the most complex procedures in abdominal surgery, it demands exceptional surgical expertise and precision.<br/><br/>At Rela Institute, we recognise the responsibility that comes with a donor's decision to give the gift of life. Their safety and well-being remain central to every stage of the surgical process.<br/><br/>
With the Da Vinci Robotic System, our surgical team brings advanced visualisation and instrument control to a minimally invasive approach to donor hepatectomy.</p>
            <ul className='common_list'>
                <li><b>3D magnified vision:</b> Provides the surgeon with a detailed view of the surgical area.</li>
                <li><b>Enhanced depth perception:</b> Helps the surgeon assess delicate anatomical structures.</li>
                <li><b>Flexible instrument movement:</b> Supports precise movements in confined surgical spaces.</li>
                <li><b>Greater surgical control:</b> Assists with delicate dissection and vascular control.</li>
            </ul>
            <Button classname={`orange_btn`} link={"https://appointments.relainstitute.com/"} text={`Book an Appointment`}/>
            </div>
        </div>
    </div>
  </section>
  

  <section className={`gray_bg ${style.behind_section}`}>
    <div className={`container section_container ${style.container}`}>
        <div className={style.content} data-aos="fade-right">
            <div className='top_heading left'>
                <h2 className='common_heading'>What Robotic Surgery Could Mean for You</h2>
             <ul className='common_list'>
    <li><b>Smaller Surgical Incisions</b><br />A minimally invasive approach designed to reduce the physical impact of surgery, with virtually invisible scars.</li>
    <li><b>Reduced Postoperative Pain</b><br />The minimally invasive approach may help reduce pain following surgery.</li>
    <li><b>Minimal Blood Loss</b><br />Enhanced visualisation and instrument control support delicate surgical procedures.</li>
    <li><b>Faster Recovery</b><br />The approach is intended to support a smoother recovery and an earlier return to everyday activities.</li>
    <li><b>Shorter Hospital Stay</b><br />A significantly shorter hospital stay.</li>
</ul>
            </div>
        </div>
        {laptop && 
        <div className={style.image} data-aos="fade-left">
            <Image src="/assets/images/rela-surgery.png" width={945} height={748} alt='What Robotic Surgery Could Mean for You'/>
        </div>
        }
    </div>
</section>


{/* expertise  */}
   <section className={`common_section ${style.expertise_section}`}>
    <div className={`container section_container ${style.container}`}>
        <div className={style.image} data-aos="fade-right">
            <Image src="/assets/images/robotic-rela.png" width={620} height={726} alt='Expertise Behind Every Surgical Decision'/>
        </div>
        <div className={style.content} data-aos="fade-left">
            <div className={`${style.top_heading} top_heading left`}>
                <h2 className='common_heading'>Expertise Behind Every Surgical Decision</h2>
                <div className={style.text}>
<p>Robotic surgery requires more than advanced technology. It calls for surgical experience, sound clinical judgement and the ability to manage complex procedures.</p>
<p>At Rela Institute, this approach is led by Prof. Mohamed Rela, an internationally recognised liver transplant surgeon known for his work in complex abdominal surgery and the advancement of minimally invasive liver transplantation.</p>
<p className='orange_text'><b>A landmark achievement - 5 Years Old</b><br/><b>A landmark robotic living donor liver transplant</b></p>
<p>A successful robotic living donor liver transplantation for a five-year-old child with a complex metabolic liver disorder.</p>
                </div>
                
            <Button classname={`orange_btn`} link={"https://appointments.relainstitute.com/"} text={`Book an Appointment`}/>
            </div>
        </div>
    </div>
  </section>

<section className={`common_section dark_bg ${style.healthCheck_section}`}>
    <div className={`container section_container column ${style.container}`}>
        <div className={`top_heading center`} data-aos="fade-up">
            <h2 className='common_heading white_text'>Why Choose Rela for Robotic Living Donor Surgery?</h2>
        </div>
        <div className={style.cards} data-aos="fade-up">
            {healthCheckData.map((item,i)=>(
                <div className={`${style.card} top_heading inner`} key={i} >
                    <Image className={style.icon} src={item.icon} width={80} height={80} alt=''/>
                    <h3 className=''>{item.title}</h3>
                    <p>{item.text}</p>
                </div>
            ))}
        </div>
    </div>
</section>


<section className={`gray_bg ${style.robotic_section}`}>
    <div className={`container section_container ${style.container}`}>
        <div className={style.content}>
            <div className={`top_heading left`}>
                <h2 className='common_heading'>More Possibilities in Robotic-Assisted Surgery.</h2>
                <p>Robotic-assisted surgery at Rela Institute extends beyond liver transplantation. The Da Vinci Robotic System supports specialised surgical procedures across multiple medical disciplines, bringing advanced technology and surgical expertise together.</p>
            </div>
        </div>

        <div className={style.image}>
    <Image className={style.mainImg} src="/assets/images/rela-with-robotic.png" width={891} height={537} alt='More Possibilities in Robotic-Assisted Surgery'/>
   {roboticCardData.map((item, i) => {
    const Card = item.link ? Link : "div";
    

    return (
        <Card key={i} href={item.link || undefined} className={`${style.card} ${style[`card${i + 1}`]}`}>
            <Image src={item.icon} width={40} height={40} alt='' />
            <p>{item.name}</p>
        </Card>
    );
})}
</div>


    </div>
</section>


<section className={` ${style.donar_section}`}>

<div className={`container section_container ${style.container}`}>
    <div className={style.image}>
        <Image src="/assets/images/donar.png" width={678} height={695} alt='Advancing the Possibilities of Living Donor Surgery'/>
    </div>
    <div className={style.content}>
        <div className={`top_heading ${style.top_heading} left`}>
            <h2 className='common_heading'>Advancing the Possibilities of Living Donor Surgery</h2>
            <p>At Rela Institute, innovation in liver transplantation goes hand in hand with a commitment to donor well-being. By bringing together advanced robotic technology, surgical expertise and compassionate care, we continue to explore new possibilities in minimally invasive living donor surgery.
<br/><br/>Our purpose remains clear: to support life-saving transplantation while placing donor safety and surgical precision at the heart of every decision.</p>
        </div>
    </div>
</div>

</section>

<section className={`common_section ${style.yourCare_section}`}>
  <div className={`container ${style.container}`}>
<div className={style.statsArea}>
    <div className={`${style.blurLayer}`}>
      <div className={style.right}></div>
      <div className={style.center}></div>
    </div>
    <div className={style.content} data-aos="fade-right">
     <h2 className="common_heading white_text">Considering Robotic Surgery?<br className='desktop_break'/> <span>Consult Our Experts.</span></h2>
    </div>

    <div className={style.stats} data-aos="fade-left">
     <p className='white_text'>Explore robotic donor liver surgery, including the procedure, donor evaluation and care at every stage.</p>
     <Button classname="white_btn orange_stroke" text={`Meet Our Experts`} link={`/department/robotic-surgery/team`}/>
     <Button classname="orange_btn" text={`Book a Consultation`} link={`https://appointments.relainstitute.com/`}/>

    </div>

</div>
  </div>
</section>




<section className={`common_section gray_bg ${style.faq_section}`}>
<div className={`container section_container column ${style.container}`}>
    <div className={`top_heading ${style.top_heading} center`}>
    <div className={style.title}  data-aos="fade-up">
        <h2 className='common_heading'>Common Questions About Robotic Surgery</h2>
    </div>
    </div>
  <div className={style.faq} data-aos="fade-left">

    <div className={style.cards} data-aos="fade-right">
        {firstFaq.map((item, i) => (
            <div
                className={`${style.card} ${activeFaq === i ? style.active : ""}`}
                key={i}
            >
                <div
                    className={style.head}
                    onClick={() => setActiveFaq(prev => prev === i ? null : i)}
                >
                    <h3>{item.title}</h3>
                    <button>
                        <Image
                            src="/assets/images/faq-arrow.svg"
                            width={32}
                            height={32}
                            alt=""
                        />
                    </button>
                </div>

                <div className={style.body}>
                     <div dangerouslySetInnerHTML={{__html:item.content}}></div>
                </div>
            </div>
        ))}
    </div>

    <div className={style.cards} data-aos="fade-left">
        {secondFaq.map((item, i) => {
            const actualIndex = i + splitIndex;

            return (
                <div
                    className={`${style.card} ${activeFaq === actualIndex ? style.active : ""}`}
                    key={actualIndex}
                >
                    <div
                        className={style.head}
                        onClick={() => setActiveFaq(prev => prev === actualIndex ? null : actualIndex)}
                    >
                        <h3>{item.title}</h3>
                        <button>
                            <Image
                                src="/assets/images/faq-arrow.svg"
                                width={32}
                                height={32}
                                alt=""
                            />
                        </button>
                    </div>

                    <div className={style.body}>
                        <div dangerouslySetInnerHTML={{__html:item.content}}></div>
                    </div>
                </div>
            );
        })}
    </div>

</div>
</div>
</section>

  </>
  )
}
