"use client"

import React, { useEffect, useState } from 'react'
import style from './FloatingLinks.module.css'
import Image from 'next/image'
import Link from 'next/link'

export default function FloatingLinks() {

const [mobile,setMobile] = useState(false);
const [showMenu,setShowMenu] = useState(false);

useEffect(()=>{
const checkDevice = () =>{
    setMobile(window.innerWidth<767);
}
checkDevice();
window.addEventListener("resize",checkDevice);
return(()=>window.removeEventListener("resize",checkDevice))
},[])

useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
        const currentScrollY = window.scrollY;

        setShowMenu(currentScrollY > 100 && currentScrollY < lastScrollY);

        lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
}, []);

if (!showMenu) return null;


  return (
<>

{mobile && 
<div className={style.mobilewidget}>
    <Link href="/doctors" className={style.card}>
    <Image src="/assets/images/mf-doctor.svg" width={32} height={32} alt=''/>
    <p>Find a Doctor</p>
    </Link>

       <a href="https://appointments.relainstitute.com/" target='_blank' className={style.card}>
    <Image src="/assets/images/mf-date.svg" width={32} height={32} alt=''/>
    <p>Book an Appointment</p>
    </a>

</div>
}

    <div className={style.floatingLinksContainer}>

         <a href={`https://wa.me/919384674900?text=${encodeURIComponent("Hi, I would like to know more.")}`} className={`${style.icon} ${style.whatsapp}`} aria-label="Chat with us on WhatsApp">
            <Image src={'/assets/images/whatsapp-icon.svg'} width={30} height={30} alt=''/>
        </a>
    </div>

    </>
  )
}
