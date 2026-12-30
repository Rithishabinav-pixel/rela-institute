"use client"

import React, { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import style from "./footer.module.css"
import Button from '../UI/Button'
import Link from 'next/link'
import menuLinks from './menuLinks';
import Image from 'next/image';


const { mainMenuLinks, otherLinks } = menuLinks;




export default function Footer() {

    const pathname = usePathname();

    const [activeMenu,setActiveMenu] = useState();

    const showMenu = (i) =>{
        activeMenu===i?setActiveMenu(null):setActiveMenu(i);
    }

    
      const [mobile,setMobile] = useState(false);
    
      useEffect(()=>{
    
        const checkDevice = () =>{
        setMobile(window.innerWidth<767);
        }
    
        checkDevice();
        window.addEventListener("resize",checkDevice);
    
        return(()=>{
        window.removeEventListener("resize",checkDevice);
        })
    
    
      },[])



    if (pathname && pathname.startsWith('/admin')) {
        return null;
    }

  return (
    <footer id={style.footer}>

        

{/* cta section  */}
<div className={style.ctaSection}>
    <div className={`container ${style.container}`}>
    <div className={`top_heading ${style.left}`}>
        <h2 className='common_heading white_text'>
            Need Help Finding the <br className='desktop_break'/><span>Right Care?</span>
        </h2>
        <p className='white_text'>Speak with our patient-care team for appointments, medical enquiries and treatment assistance.</p>
    </div>

    <Button classname="orange_btn" link="/book-an-appointment" text="Book an Appointment"/>
</div>
        </div>

        {/* main menu container */}

        <div className={style.mainMenu}>
             <div className={`container ${style.container}`}>
                {mainMenuLinks.map((menu,i)=>(

 <div className={style.menuColumn} key={i}>
                <h3>{menu.heading}
                    {mobile &&  <button type="button" aria-label={`Toggle ${menu.heading} links`} aria-expanded={activeMenu===i} onClick={()=>showMenu(i)}></button> }
                     </h3>
                <ul className={activeMenu===i?style.active:""}>
                    {menu.links.map((link,index)=>(
                    <li key={index}> <Link href={link.link} target={link.link.includes("https")?"_blank":""} >{link.label}</Link> </li>

                    ))}
                    
                </ul>
            </div>

                ))}
           

            </div>
        </div>

        {/* other links  */}
<div className={style.otherLinks}>
    <div className={`container ${style.container}`}>
        <h3>See Other Link</h3>
        <div className={style.otherMenuCard}>
        {otherLinks.map((item,i)=>(
            <div className={style.card} key={i}>
<h4>{item.heading}  
    
    {mobile &&  <button type="button" aria-label={`Toggle ${item.heading} links`} aria-expanded={activeMenu===i+20} onClick={()=>showMenu(i+20)}></button>
    }
    </h4>

<ul className={`${style.linksList} ${activeMenu===i+20?style.active:""}`}>
{item.links.map((link,index)=>(
    <li key={index}> <Link href={link.link}>{link.label}</Link> </li>
))}
</ul>

            </div>
        ))}
        </div>
    </div>
</div>


{/* bottom content  */}

<div className={style.staticSection}>
    <div className={`container ${style.container}`}>
        <Link href="/" className={style.logo}>
        <Image src="/assets/images/footer-logo.svg" width={230} height={118} alt='Rela Hospital'/>
        </Link>

        <div className={style.certificate}>
        <Image src="/assets/images/certificate.svg" width={300} height={115} alt=''/>
        </div>

        <p className='white_text'>
Rela Hospital is a Leading Multispeciality Hospital in Chennai, bringing together advanced medical technology, innovative treatment approaches and specialised clinical expertise to deliver comprehensive care across a wide range of medical disciplines. With advanced robotic surgery systems and technology-driven innovations, we continue to explore new possibilities in precision-led patient care.
</p>


    </div>
</div>


{/* bottom bar  */}
<div className={style.bottomBar}>
    <div className={`container ${style.container}`}>
        <ul className={style.socialLinks}>
            <li> <a href='https://www.facebook.com/dr.relainstitute/' target='_blank'> <Image src="/assets/images/fb-i.svg" width={30} height={30} alt='Facebook'/> </a> </li>
            <li> <a href='https://x.com/Rela_Institute' target='_blank'> <Image src="/assets/images/x-i.svg" width={30} height={30} alt='X (Twitter)'/> </a> </li>
            <li> <a href='https://www.instagram.com/relainstitute/' target='_blank'> <Image src="/assets/images/insta-i.svg" width={30} height={30} alt='Instagram'/> </a> </li>
            <li> <a href='https://www.linkedin.com/company/dr-rela-institute-and-medical-centre/' target='_blank'> <Image src="/assets/images/linkedin-i.svg" width={30} height={30} alt='LinkedIn'/> </a> </li>
            <li> <a href='https://www.youtube.com/c/RelaHospital' target='_blank'> <Image src="/assets/images/yt-i.svg" width={30} height={30} alt='YouTube'/> </a> </li>
        </ul>
        <p className='white_text'>Copyrights © {new Date().getFullYear()} Rela Institute & Medical Centre. All Rights Reserved.</p>
        <ul className={style.bottomLinks}>
            <li> <Link href="/terms-and-conditions">Terms and Conditions </Link>  </li>
            <li> <Link href="/cancellation-refund-policy">Cancellation and Refund Policy</Link>  </li>
            <li> <Link href="/privacy-policy">Privacy Policy</Link>  </li>
            <li> <Link href="/disclaimer">Disclaimer</Link>  </li>

        </ul>
    </div>
</div>


    </footer>
  )
}
