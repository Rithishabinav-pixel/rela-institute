"use client"

import React, { useState } from 'react'
import style from './Appointment.module.css'
import AppointmentForm from './AppointmentForm';

const stepTags = [
    "Enter Patient Details",
 "Enter Medical Details",
 "Choose Preferred Week for the Appointment",
 "Review Information and Confirm"
]

export default function Page() {

const [step,setStep] = useState(0);
const [maxStepReached, setMaxStepReached] = useState(0);

const goToStep = (index) => {
    if (index <= maxStepReached) setStep(index);
};


  return (
   <>

<section className={`common_section gray_bg ${style.formSection}`}>
    <div className={`container ${style.container}`}>

{/* steps start  */}

<div className={style.formWrapper}>

<div className={`${style.steps} ${style[`step${step + 1}`]}`} style={{ position: 'relative' }}>
  <div style={{ position: 'absolute', top: 20, left: 20, right: 20, height: 2, backgroundColor: 'rgba(0, 0, 0, 0.1)', zIndex: 0 }} />
  <div style={{ position: 'absolute', top: 20, left: 20, height: 2, backgroundColor: 'var(--orange)', zIndex: 0, width: `calc((100% - 40px) * ${step / 3})`, transition: 'width 0.3s ease' }} />
  {Array.from({ length: 4 }, (_, i) => (
  <button
    key={i}
    type="button"
    className={style.step}
    onClick={() => goToStep(i)}
    style={{ cursor: i <= maxStepReached ? 'pointer' : 'default', position: 'relative', zIndex: 1 }}
  >
    <div className={style.count} style={i <= step ? { backgroundColor: 'var(--orange)', color: 'white' } : undefined}>{i + 1}</div>
    <p>Step {i + 1}</p>
  </button>
))}

</div>
{/* steps end  */}


{/* steps info start */}

<div className={style.stepInfo}>
    Step {step+1} of {stepTags.length}: {stepTags[step]}
</div>

{/* steps info end */}

{/* step1 form  */}
<AppointmentForm
  bgStyle="white_form"
  padding={`no_padding`}
  step={step}
  setStep={setStep}
  maxStepReached={maxStepReached}
  setMaxStepReached={setMaxStepReached}
/>

</div>




    </div>
</section>

   </>
  )
}
