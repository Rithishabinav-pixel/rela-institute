"use client";

import React, { useEffect, useRef, useState } from "react";
import style from './patientCare.module.css'
import Image from "next/image";
import Button from '../components/UI/Button'


import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";


const sliderTab = [
    {
        button: "Inpatient Guidelines",
        content: `
            <h2>Preparing For Your Admission</h2>
            <p>Once your admission date is confirmed, you may visit our Admission Office a few days in advance, if your health permits. This will help you complete the necessary formalities ahead of time and make your admission process smoother.</p>

            <h2>Admission Checklist</h2>
            <p>Please keep the following documents ready when you come for admission:</p>
            <ul>
                <li>Admission or referral letter from your doctor.</li>
                <li>Health insurance card or approval</li>
                <li>Government-issued photo ID</li>
                <li>Previous medical reports</li>
            </ul>

            <h2>Check Your Insurance Coverage</h2>
            <p>If you have an international or overseas health insurance, please check your policy coverage before admission. We recommend obtaining confirmation that your hospital stay and treatment expenses are covered.</p>
            <p>Even if you are initially referred for outpatient treatment, your doctor may recommend hospital admission based on your medical needs. In such cases, the stay will be considered hospitalisation.</p>
            <p>Please note that personal expenses such as laundry, telephone usage, newspapers and hairdressing services may not be covered by insurance. These expenses will need to be paid separately.</p>
            <p>Insurance coverage, inclusions and exclusions vary depending on your individual policy and the terms agreed with your insurance provider.</p>

            <h2>What To Expect During Your Stay</h2>
            <p>At Rela, your comfort and recovery are important to us. Our doctors, nurses and healthcare teams work together to make your hospital stay as comfortable as possible.</p>
            <p>They will keep you informed about your condition, treatment and progress and also guide you on managing symptoms and following the steps needed for recovery.</p>
            <p>Our nursing team will be available to address your questions, assist with your daily needs and administer prescribed medications throughout your stay.</p>

            <h2>Can I Bring My Own Medications?</h2>
            <p>Please bring a list of all the medications you take regularly or occasionally. Include prescription medicines, over-the-counter medicines, vitamins and herbal supplements, along with their dosages. For your safety, please do not keep personal medications in your room. If you bring any medicines with you, kindly hand them over to the nursing staff for safe storage until discharge.</p>
        `
    },
    {
        button: "Room Facilities",
        content: `
            <h2>Rooms Designed For Your Comfort</h2>
            <p>At Rela, we understand that a comfortable environment is an important part of the healing process.</p>
            <p>Our inpatient rooms are designed to support patient comfort, privacy and recovery. With spacious layouts, natural ventilation and thoughtfully planned facilities, we aim to provide a pleasant environment throughout your hospital stay.</p>

            <h2>Explore Our Room Types</h2>
            <p>Rela offers a range of inpatient room options to suit different patient needs and preferences.</p>

            <h3>Special Ward</h3>
            <p>The Special Ward accommodates 10–12 patients in a centrally air-conditioned space. Each bed is separated by privacy screens to provide individual space.</p>
            <p>Facilities include:</p>
            <ul>
                <li>Individual cupboard</li>
                <li>Footstool</li>
                <li>Food trolley</li>
                <li>Wi-Fi access</li>
            </ul>

            <h3>Semi-Private Room</h3>
            <p>The Semi-Private Room accommodates two patients, with individual spaces separated by privacy screens. Each room has individual air-conditioning.</p>
            <p>Facilities include:</p>
            <ul>
                <li>Two adjustable patient beds</li>
                <li>Two attendant couches</li>
                <li>LED television</li>
                <li>Cupboard</li>
                <li>Intercom facility</li>
            </ul>

            <h3>Private Room</h3>
            <p>The Private Room offers an individual, air-conditioned space for one patient, providing privacy and comfort.</p>
            <p>Facilities include:</p>
            <ul>
                <li>Adjustable patient bed</li>
                <li>Attendant bed</li>
                <li>LED television</li>
                <li>Wi-Fi access</li>
                <li>Wardrobe</li>
                <li>Electric kettle</li>
                <li>Intercom facility</li>
            </ul>

            <h3>Deluxe Room</h3>
            <p>The Deluxe Room offers a spacious, air-conditioned setting with natural sunlight and comfortable furnishings.</p>
            <p>Facilities include:</p>
            <ul>
                <li>Adjustable patient bed</li>
                <li>Sofa set</li>
                <li>Small refrigerator</li>
                <li>Electric kettle</li>
                <li>Intercom facility</li>
                <li>Internet access</li>
                <li>LED television</li>
            </ul>

            <h3>Super Deluxe Room</h3>
            <p>The Super Deluxe Room provides additional space and privacy, with a separate lounge area for visitors.</p>
            <p>Facilities include:</p>
            <ul>
                <li>Adjustable patient bed</li>
                <li>Larger attendant bed</li>
                <li>Separate lounge with two sofa sets</li>
                <li>Centre table</li>
                <li>Comfortable sofa chair</li>
                <li>Microwave oven</li>
                <li>Small refrigerator</li>
                <li>Electric kettle</li>
                <li>Intercom facility</li>
                <li>LED television</li>
            </ul>

            <h3>Suite</h3>
            <p>The Suite offers a spacious, hotel-style setting with separate patient, visitor and lounge areas. It is designed to provide added comfort and privacy for patients and their attendants.</p>
            <p>Facilities include:</p>
            <ul>
                <li>Adjustable patient bed</li>
                <li>Two larger attendant beds</li>
                <li>Separate visitor room and lounge</li>
                <li>Comfortable sofa chair</li>
                <li>Coffee table</li>
                <li>Microwave oven</li>
                <li>Refrigerator</li>
                <li>Electric kettle</li>
                <li>Intercom facility</li>
                <li>LED television</li>
            </ul>
        `
    },
    {
        button: "Patient Support",
        content: `
            <h2>A Team That Cares For You</h2>
            <p>Your care at Rela is supported by a team of medical professionals and hospital staff. Each team member plays an important role in making your stay comfortable and supporting your recovery.</p>

            <h3>Medical Team</h3>
            <p>Your treatment will be guided by experienced doctors, surgeons and specialists across relevant medical departments. They work together to assess your condition, plan your treatment and monitor your progress.</p>
            <p>Our nursing team will also assist you with your daily care, medications and other medical needs throughout your stay.</p>

            <h3>Hospital Operations Team</h3>
            <p>Our trained operations team is available to help you with services and day-to-day requirements. They will guide you whenever you need assistance during your stay.</p>

            <h2>A Message To Family And Friends</h2>
            <p>Your support plays an important role in your loved one's recovery.</p>
            <p>We understand that being in a hospital can be stressful for patients and their families. Your presence, reassurance and involvement can help patients feel more comfortable and supported.</p>

            <h3>How Can You Help?</h3>
            <p>You can support your loved one's recovery by:</p>
            <ul>
                <li>Being present and offering reassurance.</li>
                <li>Informing the nursing team whenever assistance is needed.</li>
            </ul>

            <h3>Interpreter Services</h3>
            <p>Clear communication is an important part of your care.</p>
            <p>If you need help communicating in a particular language, please inform our healthcare team. We can arrange assistance from trained medical interpreters to help you understand your treatment and communicate your concerns.</p>

            <h2>Your Doctor Needs To Know The Whole Story.</h2>
            <p>You play an important role in decisions about your health.</p>
            <p>Please share complete information about your medical history, current health concerns and previous treatments with your doctor. Remember to mention all medications you take, including those used occasionally.</p>
            <p>Even details that may seem minor can help your doctor understand your condition and plan the right treatment.</p>
        `
    },
    {
        button: "Hospital Facilities",
        content: `
            <h2>Meals Planned For Your Health</h2>
            <p>At Rela, meals are planned according to the diet prescribed by your treating doctor. Your dietary plan may depend on your medical condition, medications and specific nutritional requirements.</p>
            <p>We also consider your food preferences and religious practices wherever possible. Please inform your doctor about any special dietary requirements or restrictions.</p>

            <h3>Support for Patients with Disabilities</h3>
            <p>Our inpatient areas have accessibility facilities to support patients with physical disabilities and help them move around the hospital comfortably.</p>

            <h3>ATM</h3>
            <p>An ATM is available in the ground-floor lobby for the convenience of patients and visitors.</p>

            <h3>Food Court</h3>
            <p>The hospital food court is located on the second floor and offers a range of dining options.</p>
            <p>Patients' attendants and visitors can choose from various food options, including quick snacks and beverages at Coffee Day Express.</p>

            <h3>Television</h3>
            <p>Television with cable facilities is available in inpatient rooms and designated patient and visitor waiting areas.</p>

            <h3>Spiritual and Prayer Facilities</h3>
            <p>We respect the spiritual and religious needs of our patients and their families.</p>
            <p>Prayer facilities are available within the hospital for people of different faiths. These include:</p>
            <ul>
                <li>Mosque and Chapel on the fourth floor.</li>
                <li>Shri Sai Baba idol in the ground-floor lobby.</li>
                <li>Lord Ganesh Temple near the hospital entrance.</li>
            </ul>

            <h3>Fire Safety</h3>
            <p>In case of a fire, immediately inform a hospital staff member. Our team will activate the necessary safety procedures and guide patients and visitors to designated safe areas.</p>
            <p>Fire exit routes and evacuation instructions are displayed on every floor. Please approach our staff if you need assistance locating them.</p>

            <h3>Security</h3>
            <p>We have security personnel available round the clock to help maintain a safe hospital environment.</p>
            <p>If you have any safety concerns, please contact the healthcare staff in your unit.</p>
            <p>Please note:</p>
            <ul>
                <li>Alcohol and illegal drugs are not permitted inside the hospital.</li>
                <li>Weapons and other prohibited items are not allowed on the premises.</li>
                <li>Any concerns about your safety should be reported to a staff member immediately.</li>
            </ul>

            <h3>Parking Facilities</h3>
            <p>Designated parking areas are available for patients and visitors.</p>

            <h3>CCTV Surveillance</h3>
            <p>CCTV cameras are installed at key locations across the hospital to support the safety and security of patients, visitors and staff.</p>
        `
    },
    {
        button: "Your Rights & Responsibilities",
        content: `
            <p>We believe that every patient deserves respectful care, clear information and the opportunity to participate in decisions about their health and encourage you to understand your rights and responsibilities during your hospital stay.</p>

            <h3>Right to Clear Information</h3>
            <p>You have the right to receive clear information about:</p>
            <ul>
                <li>Your current health condition.</li>
                <li>Recommended investigations and procedures.</li>
                <li>Available treatment options.</li>
                <li>Expected outcomes and possible risks.</li>
            </ul>
            <p>You are encouraged to ask questions and seek clarification whenever needed. You may also request a family member or attendant to be present during discussions with your doctor.</p>
            <p>A written summary of the information provided can also be requested.</p>

            <h3>Right to Informed Consent</h3>
            <p>No examination or treatment will be carried out without your informed consent, except in situations permitted by law.</p>
            <p>You have the right to understand the proposed treatment, consider your options and ask questions before making a decision.</p>
            <p>You may also review your decision, subject to applicable medical and legal requirements.</p>

            <h3>Right to Confidentiality</h3>
            <p>Your medical information and personal health records are treated with confidentiality.</p>
            <p>Our healthcare professionals are required to protect your information and will not share it with third parties without your consent, except where permitted or required by law.</p>
            <p>If you wish to access your medical records or authorise a healthcare professional outside the hospital to access them, please submit a written request to your treating doctor.</p>

            <h3>Right to Respectful Care</h3>
            <p>Every patient is entitled to respectful and non-discriminatory care, regardless of age, gender, background, language, disability or financial status.</p>
            <p>You have the right to:</p>
            <ul>
                <li>Receive appropriate medical care with dignity and respect.</li>
                <li>Have your privacy maintained during examinations and treatment.</li>
                <li>Be protected from physical, mental or verbal abuse.</li>
                <li>Receive health-related information in a language and format you can understand.</li>
            </ul>

            <h3>Right To Participate In Care Decisions</h3>
            <p>You have the right to participate in decisions about your treatment and healthcare.</p>
            <p>You may make informed decisions yourself or with the support of an authorised attendant, wherever applicable.</p>
            <p>You also have the right to access your medical records, subject to applicable hospital policies and legal requirements.</p>

            <h3>Right To Raise Concerns About Care And Billing</h3>
            <p>You can raise questions or concerns about your treatment, hospital services or billing at any time.</p>
            <p>You have the right to:</p>
            <ul>
                <li>Understand the expected cost of treatment.</li>
                <li>Review your hospital bill.</li>
                <li>Request an explanation of the charges.</li>
                <li>Seek clarification regarding billing and payment procedures.</li>
            </ul>

            <h3>Photographs and Video Recordings</h3>
            <p>Photographs, videos and other patient-related records may be used for teaching, research or patient information purposes.</p>
            <p>Your written consent will be obtained before you are photographed or filmed for such purposes. You have the right to decline.</p>

            <h3>Mutual Respect</h3>
            <p>We request patients and their attendants to treat doctors, nurses, hospital staff, fellow patients and visitors with respect and consideration.</p>
            <p>A supportive environment helps everyone receive better care.</p>

            <h3>Maintaining A Peaceful Environment</h3>
            <p>A calm hospital environment supports patient comfort and recovery.</p>
            <p>We request patients and visitors to:</p>
            <ul>
                <li>Respect the privacy of fellow patients.</li>
                <li>Follow the permitted visiting hours.</li>
                <li>Limit the number of visitors.</li>
                <li>Keep mobile phones, music devices and laptops at a low volume.</li>
                <li>Avoid loud conversations in patient areas.</li>
            </ul>

            <h3>Understanding Your Treatment</h3>
            <p>Please feel free to ask your doctor questions about your diagnosis, treatment and recovery plan.</p>
            <p>Read all medical forms carefully and seek clarification before signing consent documents. Understanding your treatment helps you make informed decisions and actively participate in your care.</p>
            <p>We also encourage you to follow the treatment advice provided by your healthcare team.</p>

            <h3>Mobile Phone</h3>
            <p>Mobile phones are permitted in most areas of the hospital, except in designated restricted zones.</p>
            <p>Please use your phone responsibly and avoid loud conversations to maintain a peaceful environment for other patients.</p>
            <p>To protect everyone's privacy, photography and video recording of patients or healthcare staff may be restricted in certain areas. Please follow the instructions displayed within the hospital.</p>
        `
    },
    {
        button: "Visitors' Guidelines",
        content: `
            <h2>Your Support Matters</h2>
            <p>We understand that family and friends play an important role in a patient's recovery. At Rela, we welcome your support and request all visitors to follow these guidelines to ensure a safe and comfortable environment for everyone.</p>

            <h2>Guidelines For Visitors</h2>
            <ul>
                <li>Visiting hours for the wards and ICU are from 5 PM to 7 PM.</li>
                <li>Please collect a visitor pass from the patient's attendant. Only one visitor is permitted per pass.</li>
                <li>Children below 12 years are not permitted to visit patients unless they require medical attention.</li>
                <li>Please do not bring fresh flowers into patient areas, as they may increase the risk of infection.</li>
                <li>Visitors should be in good health. Please avoid visiting if you have a cold, flu or other symptoms of illness.</li>
                <li>If you have a persistent cough, please request a mask or wear one if advised by our staff.</li>
                <li>Outside food is not permitted for patients unless approved by the treating doctor and dietitian.</li>
                <li>Smoking is strictly prohibited within the hospital premises.</li>
                <li>Please keep your personal belongings and valuables safe. The hospital is not responsible for loss or theft.</li>
            </ul>
        `
    },
    {
        button: "Discharge Guidelines",
        content: `
            <h2>Preparing For Discharge</h2>
            <p>Your discharge is planned in consultation with your treating doctor, based on your medical condition and recovery.</p>
            <p>Most patients are advised to complete the discharge process by noon. The process begins once your doctor confirms that you are ready to leave the hospital.</p>
            <p>It includes:</p>
            <ul>
                <li>Preparation of the discharge summary.</li>
                <li>Return of unused medications, wherever applicable.</li>
                <li>Preparation and settlement of the final bill.</li>
                <li>Collection of medical reports.</li>
                <li>Insurance approval, wherever applicable.</li>
            </ul>
            <p>For patients covered by insurance, the discharge process may take additional time while awaiting approval from the respective insurance company or Third-Party Administrator (TPA).</p>

            <h2>Billing And Payment</h2>
            <p>Our billing team will guide you through the payment process and help with the documentation required for insurance claims.</p>
            <p>Once your final bill is ready, please review and settle the payment promptly.</p>
            <p>After payment, the cashier at the IPD lobby will issue a discharge intimation slip. Please hand this slip over to the nursing team to collect your medical reports and discharge summary.</p>
            <p>Certain medico-legal cases may have additional documentation requirements. For example, the hospital may need to retain the first X-ray film as per applicable regulations.</p>

            <h2>Getting Ready to Leave</h2>
            <p>Your discharge date will be decided by your treating doctor based on your recovery and medical needs.</p>
            <p>Before leaving, your healthcare team will guide you on medications, follow-up visits and any additional care required at home.</p>

            <h2>Discharge Checklist</h2>
            <p>Before leaving the hospital, please ensure you have received the following, wherever applicable:</p>
            <ul>
                <li>Doctor's certificate or sick-leave certificate.</li>
                <li>Prescribed medications and prescription.</li>
                <li>Physiotherapy or home-care instructions and prescriptions.</li>
                <li>Follow-up appointment details with your doctor or hospital.</li>
            </ul>

            <h2>Leaving Against Medical Advice</h2>
            <p>If you choose to leave the hospital against your doctor's medical advice, your healthcare team will explain the possible risks and consequences.</p>
            <p>You will be required to acknowledge these risks and sign the necessary self-discharge documentation.</p>
        `
    },
    {
        button: "Follow-up Appointments",
        content: `
            <h2>Follow-up Appointments</h2>
            <p>Your care does not end when you leave the hospital.</p>
            <p>Follow-up appointments help your doctor assess your recovery, review your response to treatment and make any necessary changes to your medications or care plan.</p>
            <p>We encourage all patients to attend their scheduled follow-up appointments and consult their primary care physician as advised.</p>
        `
    },
    {
        button: "24/7 Pharmacy Services",
        content: `
            <h2>24/7 Pharmacy Services</h2>
            <p>The pharmacy at Dr. Rela Institute and Medical Centre operates round the clock.</p>
            <p>Our certified pharmacists dispense prescribed medications and guide patients and their attendants on their proper use.</p>
        `
    }
];

export default function page() {

    const swiperRef = useRef(null);
      const isManualChangeRef = useRef(false);
    
      const [activeIndex, setActiveIndex] = useState(0);
      const [mobile,setMobile] = useState(0);
    
      useEffect(()=>{
    
        const checkDevice = () =>{
          setMobile(window.innerWidth<767);
        }
    
        checkDevice();
        window.addEventListener("resize",checkDevice);
    
        return(()=>window.removeEventListener("resize",checkDevice));
    
      },[])
    
      
    
      if (sliderTab.length === 0) return null;
    
      const goToTab = (index) => {
        isManualChangeRef.current = true;
        setActiveIndex(index);
        swiperRef.current?.slideToLoop(index);
      };



  return (
    <>
    
     {/* hero section  */}
         <section className={`${style.bannerSection}`}>
        <div className={`${style.container} container`}>
            <div className={`top_heading ${style.top_heading} left`} data-aos="fade-up">
                <h1 className='white_text common_heading'>Care That Supports You <br className='desktop_break'/><span>at Every Step</span></h1>
                <p className='white_text'>From admission and appointments to hospital services and discharge support, find the information you need to make your care journey at Rela Hospital easier and more comfortable.</p>
                <Button classname={`orange_btn`} link="https://appointments.relainstitute.com/" text="Book an Appointment"/>
            </div>
        </div>
    </section>



    {/* ---------------------------------------------------------------- */}
    
    <section className={`common_section ${style.tab_section}`}>
        <div className={`container`}>
              <div className={style.tabContainer}>

      <div className={style.sliderWrapper}>

        <Swiper
          modules={[Navigation]}
          spaceBetween={24}
          slidesPerView={`${mobile?1:"auto"}`}
          navigation={{
            prevEl: ".slide_prev",
            nextEl: ".slide_next",
          }}
          loop={sliderTab.length > 1}
          className={style.tabSlider}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onSlideChange={(swiper) => {
            if (isManualChangeRef.current) return;
            setActiveIndex(swiper.realIndex);
          }}
          onTransitionEnd={() => {
            isManualChangeRef.current = false;
          }}
        >
          {sliderTab.map((slide, i) => (
            <SwiperSlide key={i}>
              <div
                className={`${style.slide} ${activeIndex === i ? style.active : ""}`}
                onClick={() => goToTab(i)}
              >
                {/* tab heading  */}
                {slide.button}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <button className="slide_prev nav">
          <Image
            src="/assets/images/slider-prev.svg"
            width={24}
            height={24}
            alt="Previous"
          />
        </button>

        <button className="slide_next nav">
          <Image
            src="/assets/images/slider-next.svg"
            width={24}
            height={24}
            alt="Next"
          />
        </button>

      </div>

      <div className={style.tabContent}>
        <div className={style.tabDetail}>

{/* tab content [rich text content, sanitized server-side] */}
          <div
            dangerouslySetInnerHTML={{
              __html: sliderTab[activeIndex]?.content ?? "",
            }}
          />

        </div>
      </div>

    </div>
        </div>
    </section>
    
    
    
    
    </>
  )
}
