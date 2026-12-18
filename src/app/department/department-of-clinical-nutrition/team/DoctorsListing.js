"use client"

import React, { useEffect, useMemo, useState } from 'react'
import style from './doctor.module.css'
import Image from 'next/image'
import DoctorCard from '@/app/components/UI/DoctorCard';
import DoctorForm from '@/app/components/DoctorForm/DoctorForm';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';


export default function DoctorsListing({ doctors, departments, quickSearchDepartments }) {

 const [mobile,setMobile] = useState(false);
 const [search, setSearch] = useState('');
 const [department, setDepartment] = useState('');

   useEffect(()=>{

          const checkDevice = () =>{
              setMobile(window.innerWidth<1200)
          }

          checkDevice();

          window.addEventListener("resize",checkDevice);

          return(()=>{
              window.removeEventListener("resize",checkDevice)
      })

      },[])

  const selectDepartment = (id) => {
    setDepartment(id === '' ? '' : String(id))
  }

  const filteredDoctors = useMemo(() => {
    const term = search.trim().toLowerCase()

    return doctors
      .filter((doctor) => !term || doctor.name.toLowerCase().includes(term))
      .filter((doctor) => !department || doctor.departments.some((d) => String(d.departmentId) === department))
      .map((doctor) => ({
        image: doctor.image,
        name: doctor.name,
        speciality: doctor.speciality?.name ?? '',
        position: doctor.position,
        mainPosition: doctor.mainPosition,
        link: `/doctors/${doctor.slug}`,
      }))
  }, [doctors, search, department])

  return (
      <>

<div className={`static_page`}>
<section className={style.topSection}>
  <div className={`container ${style.container}`}>
    <BackToDepartmentCTA pageName="Department of Clinical Nutrition" link="/department/department-of-clinical-nutrition" />
    <h1 className='common_heading'>Find a <span>Doctor</span></h1>

  </div>
</section>

<section className={style.articlesGrid}>

  <div className={`container ${style.container}`}>

    <div className={style.doctorsListing}>



<div className={style.doctorsCards}>
{filteredDoctors.map((doctor,i)=>(
<DoctorCard key={i} doctor={doctor} cardStyle={'doctorGridCard'}/>

))}
</div>
</div>

{/* form  */}
{!mobile &&
<div className={style.form}>
  <DoctorForm/>
</div>
}


</div>

</section>
</div>
    </>
  )
}
