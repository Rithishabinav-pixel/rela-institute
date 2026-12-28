"use client"

import React, { useEffect, useRef, useState } from 'react'
import style from './header.module.css'
import Link from 'next/link'
import Image from 'next/image'
import Button from '../UI/Button'
import { usePathname, useRouter } from 'next/navigation'
import WomenChildrenMegaMenu, {
  SpecialitiesMegaMenu,
} from "./MegaMenu";



const coeMenu = [
  // Column 1
  { label: "Liver Disease & Transplantation", link: "/department/institute-of-liver-disease-transplantation" },
  { label: "Hepatology & Medical Gastroenterology", link: "/department/hepatology-medical-gastroenterology" },
  { label: "Cardiac Sciences", link: "/department/institute-of-cardiac-sciences" },
  { label: "Cancer Centre", link: "/department/institute-of-cancer-centre" },
  { label: "Renal Sciences", link: "/department/institute-of-renal-sciences" },
  { label: "Reproductive Medicine", link: "/department/institute-of-reproductive-medicine" },
  { label: "Intensive Care Unit", link: "/department/intensive-care-unit" },
  // Column 2
  { label: "Advanced Paediatrics", link: "/department/institute-of-advanced-paediatrics" },
  { label: "Anaesthesia & Critical Care", link: "/department/institute-of-anesthesia-and-critical-care" },
  { label: "Neurosciences", link: "/department/institute-of-neuro-sciences" },
  { label: "Orthopaedics", link: "/department/institute-of-orthopaedics" },
  { label: "Trauma Centre and Care", link: "/department/institute-of-trauma-centre-and-care" },
  { label: "Women's Health", link: "/department/institute-of-womens-health" },
  { label: "Intestine Rehabilitation Unit", link: "/department/intestine-rehabilitation-unit" },
];

const departmentMenu = [
  // Column 1
  {
    label: "Paediatric Haematology, Oncology & Bone Marrow Transplantation",
    link: "/department/institute-of-advanced-paediatrics/paediatric-haematology-oncology-bone-marrow-transplantation",
  },
  { label: "Department of Dermatology", link: "/department/dermatology" },
  { label: "Internal Medicine", link: "/department/internal-medicine" },
  { label: "Plastic and Reconstructive Surgery", link: "/department/plastic-and-reconstructive-surgery" },
  { label: "Nuclear Medicine", link: "/department/nuclear-medicine" },
  {
    label: "Department of Physical Medicine & Rehabilitation",
    link: "/department/department-of-physical-medicine-rehabilitation",
  },
  { label: "Urology", link: "/department/urology" },
  { label: "Clinical Laboratory", link: "/department/clinical-laboratory" },
  {
    label: "Hearing, Communication & Swallow Sciences",
    link: "/department/centre-for-hearing-communication-swallow-sciences",
  },
  { label: "Psychiatry and Psychotherapy", link: "/department/psychiatry-and-psychotherapy" },
  // Column 2
  { label: "Bariatric & Metabolic Surgery", link: "/department/bariatric-metabolic-surgery" },
  { label: "Endocrinology and Diabetology", link: "/department/endocrinology-and-diabetology" },
  { label: "Infectious Disease", link: "/department/infectious-disease" },
  { label: "Pulmonary Medicine", link: "/department/pulmonary-medicine" },
  {
    label: "Interventional Radiology and Imaging Services",
    link: "/department/interventional-radiology-and-imaging-services",
  },
  { label: "Vascular Surgery", link: "/department/vascular-surgery" },
  { label: "Department of Geriatric Medicine", link: "/department/department-of-geriatric-medicine" },
  { label: "Transfusion Medicine", link: "/department/transfusion-medicine" },
  { label: "Ear, Nose & Throat", link: "/department/ear-nose-throat" },
  { label: "Department of Clinical Nutrition", link: "/department/department-of-clinical-nutrition" },
  { label: "Department of Ophthalmology", link: "/department/ophthalmology" },
];

const specialitiesFeatureMenu = {

  ceo:{
    image:"/assets/images/megamenu-img.svg",
    label:"Expert Care Across Specialities",
    link:"/department"
  },
  department:{
    image:"/assets/images/megamenu-img.svg",
    label:"Expert Care Across Specialities",
    link:"/department"
  },

}


const womenMenu = {
  "Obstetrics": [
    { label: "Painless Labour and Delivery", link: "/department/women-childrens-hospital/painless-labour-and-delivery" },
    { label: "High Risk Pregnancy", link: "/department/women-childrens-hospital/high-risk-pregnancy" },
    { label: "Vaginal Birth After C Section", link: "/department/women-childrens-hospital/vaginal-birth-after-c-section" },
    { label: "Lactation Counselling", link: "/department/women-childrens-hospital/lactation-counselling" },
    { label: "Antenatal Classes", link: "/department/women-childrens-hospital/antenatal-classes" },
  ],
  "Cosmetology": [
    { label: "Cosmetology", link: "/doctors" },
  ],

  "Breast Care": [
    { label: "Breast Care", link: "/doctors" },
  ],
  "Gynaecology": [
    { label: "Gynaecology", link: "/doctors" },
    { label: "Robotic Surgeries", link: "/department/women-childrens-hospital/robotic-surgeries" },
    { label: "Laparoscopic Surgeries", link: "/department/women-childrens-hospital/laparoscopic-surgeries" },
    { label: "Endoscopic Surgeries", link: "/department/women-childrens-hospital/endoscopic-surgeries" },
    { label: "Uro-Gynecology", link: "/department/women-childrens-hospital/uro-gynecology" },
    { label: "Gynae-Oncology", link: "/department/women-childrens-hospital/gynae-oncology" },
  ],
   "Fetal Medicine": [
    { label: "Fetal Medicine", link: "/department/fetal-medicine" },
  ],

  "Reproductive Medicine": [
    { label: "Reproductive Medicine", link: "/department/institute-of-reproductive-medicine" },
    { label: "Ovulation Induction", link: "/department/women-childrens-hospital/ovulation-induction" },
    { label: "In Vitro Fertilization (IVF) Treatment", link: "/department/institute-of-reproductive-medicine/in-vitro-fertilization-ivf-treatment" },
    { label: "Intrauterine Insemination (IUI) Treatment", link: "/department/institute-of-reproductive-medicine/intrauterine-insemination-iui-treatment" },
    { label: "Intracytoplasmic Sperm Injection (ICSI)", link: "/department/institute-of-reproductive-medicine/intracytoplasmic-sperm-injection-icsi" },
    { label: "Cryopreservation", link: "/department/women-childrens-hospital/cryopreservation" },
    { label: "Frozen Embryo Transfer", link: "/department/women-childrens-hospital/frozen-embryo-transfer" },
    { label: "Preconception Counselling", link: "/department/women-childrens-hospital/preconception-counselling" },
    { label: "Infertility", link: "/department/women-childrens-hospital/infertility" },
  ],

 


};

const childrenMenu = {
  "Paediatric Specialities": [
    { label: "Paediatric Gastroenterology & Hepatology", link: "/department/institute-of-advanced-paediatrics/paediatric-gastroenterology-hepatology-and-transplantation" },
    { label: "Paediatric Hematology", link: "/department/institute-of-advanced-paediatrics/paediatric-haematology-oncology-bone-marrow-transplantation" },
    { label: "Paediatric Hemato Oncology", link: "/department/institute-of-advanced-paediatrics/paediatric-haematology-oncology-bone-marrow-transplantation" },
    { label: "Paediatric Cardiology", link: "/department/paediatric-cardiology" },
    { label: "Paediatric Endocrinology", link: "/department/institute-of-advanced-paediatrics/paediatric-endocrinology" },
    { label: "Paediatric Infectious Disease", link: "/department/paediatric-infectious-disease" },
    { label: "Paediatric Intensive Care Unit", link: "/department/institute-of-advanced-paediatrics/paediatric-intensive-care-unit" },
    { label: "Paediatric Nephrology", link: "/department/paediatric-nephrology" },
    { label: "Paediatric Neurology", link: "/department/institute-of-advanced-paediatrics/paediatric-neurology" },
    { label: "Paediatric Orthopaedics", link: "/department/paediatric-orthopaedics-2" },
    { label: "Paediatric Trauma", link: "/department/paediatric-trauma" },
    { label: "Pediatric Surgery and Urology", link: "/department/institute-of-advanced-paediatrics/pediatric-surgery-and-urology" },
  ],

  "Paediatrics Transplantation": [
    {
      label: "Paediatric Liver Transplant at Rela Hospital: Care, Process & Recovery",
      link: "/department/institute-of-liver-disease-transplantation/paediatric-liver-transplantation",
    },
    { label: "Paediatric Bone Marrow Transplantation", link: "/department/institute-of-advanced-paediatrics/paediatric-haematology-oncology-bone-marrow-transplantation" },
    { label: "Paediatric Kidney Transplantation", link: "/department/renal-transplantation" },
    { label: "Paediatric Small Bowel Transplantation", link: "/department/women-childrens-hospital/paediatric-small-bowel-transplantation" },
  ],

  "Paediatric Faciomaxillary Surgery": [
    { label: "Paediatric Faciomaxillary Surgery", link: "/department/women-childrens-hospital/paediatric-faciomaxillary-surgery" },
  ],
    "General Paediatrics": [
    { label: "General Paediatrics", link: "/doctors" },
  ],

  Newborn: [
    { label: "Neonatology", link: "/doctors" },
  ],
};

const specialitiesMenuCategories = [
  { label: "Centre of Excellence", items: coeMenu },
  { label: "Departments", items: departmentMenu },
];

const womenChildrenMenuCategories = Object.entries({ ...womenMenu, ...childrenMenu });

const SUPPORTED_LANGUAGES = ['ta', 'hi', 'te', 'bn', 'ar']
const RTL_LANGUAGES = ['ar']

function splitLocaleFromPathname(pathname) {
    const segments = pathname.split('/').filter(Boolean)
    const [first, ...rest] = segments

    if (SUPPORTED_LANGUAGES.includes(first)) {
        return { locale: first, pathWithoutLocale: `/${rest.join('/')}` }
    }

    return { locale: 'en', pathWithoutLocale: pathname || '/' }
}

function triggerGTranslate(locale, attempt = 0) {
    if (typeof window === 'undefined') return

    if (typeof window.doGTranslate === 'function') {
        
        try {
            window.doGTranslate(`en|${locale}`)
            return
        } catch {
        }
    }

    if (attempt < 15) {
        setTimeout(() => triggerGTranslate(locale, attempt + 1), 300)
    } else if (process.env.NODE_ENV !== 'production') {
        console.warn('[gtranslate] widget did not become ready in time — URL routing still switched, but page text was not translated.')
    }
}

export default function Header() {


    const pathname = usePathname();
    const router = useRouter();
    const [mobile,setMobile] = useState(false);
    const [laptop,setLaptop] = useState(false)
    const [showMenu,setShowMenu] = useState(false);
    const [searchBar,setSearchBar] = useState(false);
    const [search,setSearch] = useState("");
    
    const desktopSearchContainer = useRef(null);
    const mobileSearchContainer = useRef(null);

    const [megaMenuTab,setMegaMenuTab] = useState("")
    const [activeMenu,setActiveMenu] = useState("");
    const [navFixed, setNavFixed] = useState(false);
    const [revScroll, setRevScroll] = useState(false);
    const [subMenu,setSubMenu] = useState("")
    const [subMenuCategory,setSubMenuCategory] = useState("")

useEffect(() => {
  let lastScrollY = window.scrollY;

  const handleScroll = () => {
    const currentScrollY = window.scrollY;

    setNavFixed(currentScrollY >= 76);

    if (currentScrollY < lastScrollY) {
      setRevScroll(currentScrollY >= 76);
    } else if (currentScrollY > lastScrollY) {
      setRevScroll(false);
    }

    lastScrollY = currentScrollY;
  };

  window.addEventListener("scroll", handleScroll, { passive: true });

  handleScroll();

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, []);

useEffect(() => {
  const clickOutSearch = (event) => {
    const target = event.target;
    if (!(target instanceof Node)) return;

    const insideDesktop = desktopSearchContainer.current?.contains(target);
    const insideMobile = mobileSearchContainer.current?.contains(target);

    if (!insideDesktop && !insideMobile) {
      setSearch("");
      setSearchBar(false);
    }
  };

  const closeOnEscape = (event) => {
    if (event.key === "Escape") {
      setSearch("");
      setSearchBar(false);
    }
  };

  document.addEventListener("mousedown", clickOutSearch);
  document.addEventListener("keydown", closeOnEscape);

  return () => {
    document.removeEventListener("mousedown", clickOutSearch);
    document.removeEventListener("keydown", closeOnEscape);
  };
}, []);


useEffect(()=>{
setActiveMenu("")
},[router])


const closeMenusOnNavClick = (e) => {
  const anchor = e.target.closest('a')
  if (!anchor) return
  const href = anchor.getAttribute('href')
  if (!href || href === '#') return
  setActiveMenu("")
  setSubMenu("")
  setSubMenuCategory("")
}


    useEffect(()=>{

        const checkDevice = () =>{
            setMobile(window.innerWidth<1200);
            setLaptop(window.innerWidth<1500);
        }

        checkDevice();

        window.addEventListener("resize",checkDevice);

        return(()=>{
            window.removeEventListener("resize",checkDevice)
    })

    },[])

    const { locale: currentLocale, pathWithoutLocale } = splitLocaleFromPathname(pathname || '/')


    useEffect(() => {
        document.documentElement.lang = currentLocale
        document.documentElement.dir = RTL_LANGUAGES.includes(currentLocale) ? 'rtl' : 'ltr'
    }, [currentLocale])

  
    useEffect(() => {
        triggerGTranslate(currentLocale)
    }, [currentLocale])

    const handleLanguageChange = (event) => {
        const nextLocale = event.target.value
        const query = typeof window !== 'undefined' ? window.location.search : ''
        const base = pathWithoutLocale === '/' ? '' : pathWithoutLocale
        const nextPath = nextLocale === 'en' ? (base || '/') : `/${nextLocale}${base}`

        triggerGTranslate(nextLocale)
        router.push(`${nextPath}${query}`)
    }

    if (pathname && pathname.startsWith('/admin')) {
        return null;
    }

  return (
    <>
    
    <header className={revScroll?`${style.fixedHeader} fixed_header`:""} id={style.header}>

{mobile &&
            <div className={`${style.topbarCta} ${searchBar?style.hide:""} `}>
                <ul>
                    <li> 
                        <a href='tel:+914466667788'>
                            <div className={style.icon}> <Image src="/assets/images/ambulance.svg" width={40} height={40} alt=''/></div>

                            <div className={style.content}>
                                <p className={style.label}>Ambulance:</p>
                                <p className={style.text}>+91 44 66667788</p>
                                </div>
                        </a>
                         </li>

                           <li> 
                        <a href='tel:+914466667788'>
                            <div className={style.icon}> <Image src="/assets/images/apointment.svg" width={40} height={40} alt=''/></div>
                            <div className={style.content}>
                                <p className={style.label}>Appointment:</p>
                                <p className={style.text}>+91 44 6666 7777</p>
                                </div>
                             
                        </a>
                         </li>

                         <li> 
                        <a href='tel:+914466667788'>
                            <div className={style.icon}> <Image src="/assets/images/emergency.svg" width={40} height={40} alt=''/></div>
                            <div className={style.content}>
                                <p className={style.label}>Emergency:</p>
                                <p className={style.text}>+91 44 66667788</p>
                                </div>
                             
                        </a>
                         </li>
                       
                </ul>
            </div>
            }



    <div className={`${style.topBar} ${mobile && !revScroll && navFixed?style.fixedMobileNav:""}`}>
        <div className={`container ${style.container}`}>

            

            <div className={style.logo}>
            <Link href="/">
            <Image src="/assets/images/logo.svg" width={117} height={60} alt='Rela Hospital'/>
            </Link>
            </div>

{mobile && showMenu && <div className={style.mobileMenuOverlay} onClick={()=>setShowMenu(false)}></div>}

{!searchBar && !mobile &&
            <div className={`${style.topbarCta} ${searchBar?style.hide:""}`}>
                <ul>
                    <li> 
                        <a href='tel:+914466667788'>
                            <div className={style.icon}> <Image src="/assets/images/ambulance.svg" width={40} height={40} alt=''/></div>

                            <div className={style.content}>
                                <p className={style.label}>Ambulance:</p>
                                <p className={style.text}>+91 44 66667788</p>
                                </div>
                        </a>
                         </li>
                         <li> 
                        <a href='tel:+914471111117'>
                            <div className={style.icon}> <Image src="/assets/images/emergency.svg" width={40} height={40} alt=''/></div>
                            <div className={style.content}>
                                <p className={style.label}>24/7 Emergency:</p>
                                <p className={style.text}>+91 44 66667788</p>
                                </div>
                             
                        </a>
                         </li>
                         <li> 
                        <a href='tel:+914466667777'>
                            <div className={style.icon}> <Image src="/assets/images/apointment.svg" width={40} height={40} alt=''/></div>
                            <div className={style.content}>
                                <p className={style.label}>Appointment:</p>
                                <p className={style.text}>+91 44 6666 7777</p>
                                </div>
                             
                        </a>
                         </li>
                </ul>
            </div>

            }

            <div className={style.actions}>

{/* <div className={`${style.searchBar} ${searchBar?style.active:""}`} ref={desktopSearchContainer}>
    {!mobile && <input type='text' placeholder='Search...' aria-label='Search' value={search} onChange={(e)=>setSearch(e.target.value)}/>}
    <button onClick={()=>setSearchBar(true)} className={style.searchBtn} aria-label='Open search' aria-expanded={searchBar}> <Image src="/assets/images/search.svg" width={32} height={32} alt=''/>  </button>

    {search && searchBar && !mobile && <button className={style.searchClose} aria-label='Close search' onClick={()=>{setSearch("");setSearchBar(false);}}> <Image src="/assets/images/menu-close.svg" width={12} height={12} alt=''/> </button>}
</div> */}

<div className={`${style.searchBar} ${searchBar?style.active:""}`} ref={desktopSearchContainer}>
    {/* {!mobile && <input type='text' placeholder='Search...' aria-label='Search' value={search} onChange={(e)=>setSearch(e.target.value)}/>} */}
        <Link href={`/search`} className={style.searchBtn} aria-label="Search"> <Image src="/assets/images/search.svg" width={32} height={32} alt=''/>  </Link>

</div>

<div className={style.translator}>
    <select value={currentLocale} onChange={handleLanguageChange} aria-label='Select language'>
        <option value="en" className='notranslate'>English</option>
        <option value="ta" className='notranslate'>Tamil</option>
        <option value="hi" className='notranslate'>Hindi</option>
        <option value="te" className='notranslate'>Telugu</option>
        <option value="bn" className='notranslate'>Bengali</option>
        <option value="ar" className='notranslate'>Arabic</option>
    </select>
</div>

{mobile && 
            <button className={style.hamburgerMenu} onClick={()=>setShowMenu(!showMenu)} aria-label='Toggle menu' aria-expanded={showMenu}>
                <Image src="/assets/images/hamburger.svg" width={32} height={32} alt=''/>
            </button>
            }

            </div>

        </div>
    </div>


<div className={`${style.navigations} ${navFixed && !revScroll && !mobile?style.navFixed:""} ${showMenu ? style.active : ""}`}>
        {mobile && <button className={style.menuClose} onClick={()=>setShowMenu(!showMenu)} aria-label='Close menu'> <Image src="/assets/images/menu-close.svg" width={24} height={24} alt='' /> </button>}
    <div className={`container ${style.container}`}>
        <nav>
        <ul className={style.mainMenu} onClickCapture={closeMenusOnNavClick}>

            <li className={style.menuItem} onClick={() => { if (mobile) { setSubMenu(subMenu === "specialities" ? "" : "specialities"); } }} onMouseEnter={()=>{setActiveMenu("specialities"); setMegaMenuTab("center-of-excellence")}} onMouseLeave={()=>setActiveMenu("")}> <Link href="#" onClick={(e) => mobile && e.preventDefault()} className={style.hasMenu} >Specialities</Link>
            {mobile && <button type="button" aria-label="Toggle Specialities menu" aria-expanded={subMenu === "specialities"}></button>}
            {mobile && 
            <ul className={`${style.subMenu} ${subMenu==="specialities"?style.active:""}`}>
                {specialitiesMenuCategories.map((category) => (
                    <li className={style.subMenuItem} key={category.label} onClick={(e) => { if (mobile) { e.stopPropagation(); setSubMenuCategory(subMenuCategory === category.label ? "" : category.label); } }}>
                        <Link href="#" onClick={(e) => mobile && e.preventDefault()} className={style.hasMenu}>{category.label}</Link>
                        {mobile && <button type="button" aria-label={`Toggle ${category.label} menu`} aria-expanded={subMenuCategory === category.label}></button>}
                        <ul className={`${style.subMenu} ${subMenuCategory===category.label?style.active:""}`}>
                            {category.items.map((item,index) => (
                                <li className={style.subMenuItem} key={index}> <Link href={item.link}>{item.label}</Link> </li>
                            ))}
                        </ul>
                    </li>
                ))}
            </ul>
            }
            </li>






            <li className={style.menuItem}> <Link href="/department/robotic-surgery">Robotic Surgery</Link></li>
            <li className={style.menuItem}> <Link href="/doctors">Find a Doctor</Link> </li>
            <li className={style.menuItem} onClick={() => { if (mobile) { setSubMenu(subMenu === "women-children" ? "" : "women-children"); } }} onMouseEnter={()=>{setActiveMenu("women-children");setMegaMenuTab("women")}} onMouseLeave={()=>setActiveMenu("")}> <Link href="#" onClick={(e) => mobile && e.preventDefault()} className={style.hasMenu}>Women & Children’s Hospital</Link> {mobile && <button type="button" aria-label="Toggle Women & Children’s Hospital menu" aria-expanded={subMenu === "women-children"}></button>}
            {mobile && 
            <ul className={`${style.subMenu} ${subMenu==="women-children"?style.active:""}`}>
                {womenChildrenMenuCategories.map(([category,items]) => (
                    <li className={style.subMenuItem} key={category} onClick={(e) => { if (mobile) { e.stopPropagation(); setSubMenuCategory(subMenuCategory === category ? "" : category); } }}>
                        <Link href="#" onClick={(e) => mobile && e.preventDefault()} className={style.hasMenu}>{category}</Link>
                        {mobile && <button type="button" aria-label={`Toggle ${category} menu`} aria-expanded={subMenuCategory === category}></button>}
                        <ul className={`${style.subMenu} ${subMenuCategory===category?style.active:""}`}>
                            {items.map((item,index) => (
                                <li className={style.subMenuItem} key={index}> <Link href={item.link}>{item.label}</Link> </li>
                            ))}
                        </ul>
                    </li>
                ))}
            </ul>
            }
            </li>
            <li className={style.menuItem}> <Link href="/health-packages">Health Packages</Link></li>

            <li className={style.menuItem} onClick={() => { if (mobile) { setSubMenu( subMenu === "patient-service" ? "" : "patient-service" ); } }} onMouseEnter={() => { if (!mobile) setSubMenu("patient-service"); }} onMouseLeave={() => { if (!mobile) setSubMenu(""); }}> <Link href="#" onClick={(e) => e.preventDefault()} className={style.hasMenu}>Patient Services </Link> {mobile && <button type="button" aria-label="Toggle Patient Services menu" aria-expanded={subMenu === "patient-service"}></button>}
            <ul className={`${style.subMenu} ${subMenu==="patient-service"?style.active:""}`}>
                <li className={style.subMenuItem}> <Link href="/rela-clinics">Rela Clinics</Link>  </li>
                <li className={style.subMenuItem}> <Link href="/department/evening-clinic">Evening Clinic</Link>  </li>
                <li className={style.subMenuItem}> <Link href="/international-patients">International Patients</Link>  </li>
                <li className={style.subMenuItem}> <Link href="/patient-care">Patient Care</Link>  </li>
                <li className={style.subMenuItem}> <Link href="/second-opinion">Second Opinion</Link>  </li>
            </ul>
             </li>

{!laptop && 
            <li className={style.menuItem}> <Link href="/locations">Location</Link> </li>
            }

           

          <li className={style.menuItem} onClick={() => { if (mobile) { setSubMenu((prev) => prev === "about-rela" ? "" : "about-rela"); } }} onMouseEnter={()=>{if (!mobile) setSubMenu("about-rela")}} onMouseLeave={()=>{if (!mobile) setSubMenu("")}}> <Link href="#" onClick={(e) => e.preventDefault()} className={style.hasMenu}>About Rela </Link> {mobile && <button type="button" aria-label="Toggle About Rela menu" aria-expanded={subMenu === "about-rela"}></button>} 
            <ul className={`${style.subMenu} ${subMenu==="about-rela"?style.active:""}`}>
                <li className={style.subMenuItem}> <Link href="/about-us">Overview </Link>  </li>
                <li className={style.subMenuItem}> <Link href="/about-us/from-the-desk-of-prof-mohamed-rela">From the desk of Prof. Mohamed Rela </Link>  </li>
                <li className={style.subMenuItem}> <Link href="/leadership-team">Leadership Team</Link>  </li>
                <li className={style.subMenuItem}> <Link href="/about-us/awards-honors">Awards</Link>  </li>
                <li className={style.subMenuItem}> <Link href="/infrastructure">Infrastructure</Link>  </li>
                <li className={style.subMenuItem}> <Link href="/academics">Academics</Link>  </li>
                 {laptop && 
            <li className={style.menuItem}> <Link href="/locations">Location</Link> </li>
            }
                <li className={style.subMenuItem}> <Link href="/careers">Careers</Link>  </li>
                <li className={style.subMenuItem}> <Link href="/contact-us">Contact Us</Link>  </li>
            </ul>
             </li>
        </ul>
        </nav>
        {!mobile && 
        <Button link="https://appointments.relainstitute.com/" classname={`white_btn`} text="Book an Appointment" type="call"/>
    }
        </div>
</div>


{searchBar &&
<div className={`${style.searchBar} ${style.mobileSearch} ${searchBar?style.active:""}`} ref={mobileSearchContainer}>
    {mobile && <input type='text' placeholder='Search...' aria-label='Search' value={search} onChange={(e)=>setSearch(e.target.value)}/>}
    {search &&  <button className={style.searchClose} aria-label='Close search' onClick={()=>{setSearch("");setSearchBar(false);}}> <Image src="/assets/images/menu-close.svg" width={12} height={12} alt=''/> </button>}
</div>
}

    </header>





{!mobile && <SpecialitiesMegaMenu activeMenu={activeMenu} setActiveMenu={setActiveMenu} megaMenuTab ={megaMenuTab} coeMenu={coeMenu} setMegaMenuTab ={setMegaMenuTab} departmentMenu={departmentMenu } specialitiesFeatureMenu={specialitiesFeatureMenu} /> }


{!mobile && <WomenChildrenMegaMenu activeMenu={activeMenu} setActiveMenu={setActiveMenu} megaMenuTab ={megaMenuTab} womenMenu={womenMenu} setMegaMenuTab ={setMegaMenuTab} childrenMenu={childrenMenu } /> }

    
    </>
  )
}
