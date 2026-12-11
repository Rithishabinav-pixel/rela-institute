import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const PAGE_NAME = 'Cardiology'

export const treatmentLinks = [
  { name: "Treatments and Procedures", id: "top" },
  { name: "Primary Angioplasty", id: "primary-angioplasty" },
  { name: "Elective Coronary Angiography and Angioplasty", id: "elective-coronary-angiography-and-angioplasty" },
  { name: "Complex Coronary Angioplasty with Advanced Imaging Technology (IVUS & OCT)", id: "complex-coronary-angioplasty" },
  { name: "Chronic Total Occlusion PCI", id: "chronic-total-occlusion-pci" },
  { name: "FFR Guided PCI", id: "ffr-guided-pci" },
  { name: "Diagnostic Cardiac Catheterisation", id: "diagnostic-cardiac-catheterisation" },
  { name: "Percutaneous Valvuloplasty", id: "percutaneous-valvuloplasty" },
  { name: "Transcutaneous Aortic Valve Implantation (TAVR)", id: "transcutaneous-aortic-valve-implantation-tavr" },
  { name: "Implantation of Pacemakers", id: "implantation-of-pacemakers" },
  { name: "Implantation of Automatic Cardiac Defibrillators", id: "implantation-of-automatic-cardiac-defibrillators" },
  { name: "Implantation of IVC Filters", id: "implantation-of-ivc-filters" },
  { name: "ASD/VSD/PDA/Collateral Device Closures", id: "asd-vsd-pda-collateral-device-closures" },
  { name: "Coil Closure of PDA/MAPCAs", id: "coil-closure-of-pda-mapcas" },
  { name: "Balloon Pulmonary/Aortic Valvuloplasty", id: "balloon-pulmonary-aortic-valvuloplasty" },
  { name: "LPA/PDA/Coarctation of Aorta – Balloon Dilation and Stenting", id: "lpa-pda-coarctation-of-aorta-balloon-dilation-and-stenting" },
]

export default function Client() {
  return (
    <section className={`common_section ${style.treatmentPage}`}>
        <div className={`container section_container ${style.container}`}>
            <TreatmentSidebar
                mode="anchors"
                items={treatmentLinks}
                title={treatmentLinks[0].name}
            />

<div className={style.content}>

{/* back to main department CTA  */}
<BackToDepartmentCTA pageName={PAGE_NAME} link="/department/cardiology" />

{/* page heading here  */}
<div id="top">
<h1 className={style.pageHeading}>Department of Cardiology</h1>

{/* sub heading here */}
<h2 className={style.subHeading}>Treatments and Procedures</h2>
</div>

{/* page contents here */}

<h3 id="primary-angioplasty">Primary Angioplasty</h3>
<p>Primary Angioplasty also known Percutaneous Coronary Intervention is a life-saving procedure which is usually done in the cases of acute myocardial infarction or heart attack in layman&rsquo;s terms. It treats blocked coronary arteries, and restores immediate blood flow to the heart. Under local anaesthesia, a catheter gets inserted into the main artery through the thigh or arm. The balloon passed over the wire through the catheter then gets inflated opening the artery after which a medicated metal stent gets placed facilitating blood flow. The stent thus becomes the permanent part in the body and reduces the risk for further cardiac events.</p>
<p>Since, every second counts in saving the life during a heart attack, this facility is available 24&times;7 and we ensure performing it within 30 to 60 minutes, soon after suffering from it.</p>

<h3 id="elective-coronary-angiography-and-angioplasty">Elective Coronary Angiography and Angioplasty</h3>
<p>An elective Coronary Angiography and Angioplasty is done to diagnose and to treat the conditions related to heart and blood vessels. It is recommended if the patient complains about chest pain, discomfort or pain in jaw, neck and arms, sudden episodes of chest pain, abnormal results in heart stress tests, a heart valve problem, congenital heart disease. The elective angiography and angioplasty serve as preventive measures to save the heart from an impending heart attack or a stroke.</p>
<p>The Coronary Angiogram procedure is aided by an x-ray machine and a dye gets inserted into the blood vessels. The x-ray machine then takes the imaging of blood vessels and the expert would be able to view clogged arteries, if any. These images are called angiograms.</p>
<p>If the expert diagnoses clogged arteries, then an angioplasty would follow the angiogram. Angioplasty or Percutaneous Coronary Intervention is done under the local anaesthesia, in which a catheter gets inserted into the main artery through the thigh or arm. The balloon passed over the wire through the catheter then gets inflated opening the artery after which a medicated metal stent gets placed facilitating blood flow. The stent thus becomes the permanent part in the body and reduces the risk for further cardiac events.</p>

<h3 id="complex-coronary-angioplasty">Complex Coronary Angioplasty with Advanced Imaging Technology (IVUS & OCT)</h3>
<p>The cardiac procedures have undergone major technological advancements in the recent years helping the medical fraternity in much faster and accurate diagnosis. Complex Coronary Angioplasty with Imaging Technology is one such invention that is greatly aiding the medical experts.</p>
<p>IVUS: Known as Intravascular Ultrasound, IVUS is usually recommended to determine the amount of plaque build-up in epicardial coronary artery. A specially designed catheter with a tiny ultrasound probe attached to computerized ultrasound equipment gets inserted into the coronary arteries. The IVUS not only provides a complete understanding of the regression and progression of artherosclerotic lesions but also helps the expert take stock of hidden plaque or atheroma. This procedure comes in diagnosing patients with restenosis.</p>
<p>Intravascular OCT:</p>
<p>Intravascular Optical Coherence Tomography helps in examining coronary arteries and this procedure offers high resolution of the blocked tubes. It can in fact help the expert doctor in differentiating between fibrous, lipid-rich or calcified plaque. It also provides other detailed information during angioplasty helping the cardiologist to decide upon the type of stent implantation especially in the patients suffering from restenosis.</p>

<h3 id="chronic-total-occlusion-pci">Chronic Total Occlusion PCI</h3>
<p>A Chronic Total Occlusion Percutaneous Coronary Intervention is done to clear blockages that have been present for more than 3 months, often a result of atherosclerosis. It is done in the case of completely blocked arteries and the duration of the procedure varies from patient to patient. This requires a greater expertise as the doctor uses both antegrade and retrograde approaches to reach to the blockage. After identifying the blockage, the expert cardiologist would insert catheter into the collateral vessels for entering the blocked artery. An inflated balloon then gets placed and blown up at the tip of the catheter facilitating a wide opening of the arteries for restoring blood flow and also place a stent.</p>

<h3 id="ffr-guided-pci">FFR Guided PCI</h3>
<p>Fractional Flow Reserve Percutaneous Coronary Intervention helps in ascertaining the pressure differences in case of coronary artery stenosis. It gives a fair idea to the cardiologist if the stenosis is blocking oxygen delivery to the heart muscle, a condition known as myocardial ischemia. During the procedure, a catheter gets inserted through the groin and an FFR &ndash; a small sensor at the tip of the catheter measures the pressure, temperature and severity of the lesion. This procedure helps the expert doctor to determine the amount of pressure decline caused due to vessel narrowing.</p>

<h3 id="diagnostic-cardiac-catheterisation">Diagnostic Cardiac Catheterisation</h3>
<p>Cardiac Catheterisation is a diagnostic procedure to treat various cardiovascular conditions. Under this procedure a long, thin catheter gets inserted into the body via groin, arm or neck to locate narrowed or blocked arteries, measure oxygen and pressure, to check the functioning of right and left ventricles, to extract a tissue from the heart, diagnosing congenital heart ailments and also to study defects in heart valves.</p>
<p>It is also often used as a part of angiogram and angioplasty for interventional purposes.</p>

<h3 id="percutaneous-valvuloplasty">Percutaneous Valvuloplasty</h3>
<p>A Percutaneous Valvuloplasty is a technique where a single or multiple balloon are inserted beneath the skin and then get inflated to open a stenotic valve. It is recommended for patients suffering from mitral, aortic and pulmonic stenosis. It serves as an amazing option for those patients at the high risk of surgical complications and it provides an immediate and a great degree of relief from symptom</p>

<h3 id="transcutaneous-aortic-valve-implantation-tavr">Transcutaneous Aortic Valve Implantation (TAVR)</h3>
<p>Transcutaneous Aortic Valve Implantation or TAVR is done when the aortic valve fails to open and is a great option for the patients at the high risk of surgical complications following an open-heart surgery. Patients with kidney damage and lung related ailments too get benefited through this procedure. It will decrease major symptoms like recurrent chest pain, fainting, swelling in the legs and prevents sudden cardiac failure and death.</p>
<p>During the procedure the surgeon will insert a catheter to access the heart and valve. Soon after positioning the new valve, the balloon gets inflated and replaces the valve in the appropriate place. The catheter is removed after securely placing the valve.</p>

<h3 id="implantation-of-pacemakers">Implantation of Pacemakers</h3>
<p>Pacemaker is a small electronic device that is placed in the chest for regulating slow electric problems in the heartbeat. Comprised of three parts &ndash; a pulse generator, one or more leads and an electrode on each lode, pacemaker sends signals to the heart to beat when it going dangerously low or going irregular. It is needed for the patients who suffer from the lack of electric stimulation of the heart to heart muscle and the response from heart&rsquo;s chambers.</p>
<p>Pacemaker implantation is done under local anaesthesia. A small incision will be under the collarbone and the pacer will be slowly placed with the help of lead wire into the blood vessel and then to the heart. After it reaches inside the heart, the functioning will be tested aided by fluoroscopy and ECG. The pacemaker generator will be then placed on the non-dominant side of body (if you are right-handed person it is placed on to your left and vice-versa). The patient would be able to resume normal duties within few days.</p>

<h3 id="implantation-of-automatic-cardiac-defibrillators">Implantation of Automatic Cardiac Defibrillators</h3>
<p>Automatic Cardiac Defibrillators are a boon to patients with a known ventricular tachycarida or fibrillation. The Cardiac Defibrillator plays a crucial role in preventing sudden cardiac arrest in high risk patients. An ICD in few cases even serves as a pacemaker. It is in fact a battery powered device that gets implanted under the skin which monitors heart rate. The moment it recognises an abnormal rhythm it sends electric shock and restores normal heart rate.</p>
<p>It is implanted under the collarbone just below the skin. The leads are attached to the pulse generator and it prevents the need of open-heart surgery.</p>

<h3 id="implantation-of-ivc-filters">Implantation of IVC Filters</h3>
<p>Inferior Vena Cava Filter of IVC filter is a medical device, implanted into the inferior vena cava a large vein that carries deoxygenated blood to prevent pulmonary emboli. It is implanted a thin catheter is inserted in the inferior vena cava aided by an X-ray or an ultrasound. The filter at the tip of the catheter is then placed and will be securely attached. The catheter is then removed. The filter placed in vena cava traps and stops the blood clots in the lower body, preventing them from travelling to the lungs, thus saving the patient from a life-threatening condition.</p>

<h3 id="asd-vsd-pda-collateral-device-closures">ASD/VSD/PDA/Collateral Device Closures</h3>
<p>Atrial Septal Defect (ASD), Ventricular Septal Defect (VSD) and Patent Ductus Arteriosus (PDS) are congenital birth defects diagnosed in children but can be found in grownups at a later stage. Under these conditions, the blood flows from left side of the heart to the right, mounting a lot of workload on the heart.</p>
<p>Advanced closure methods with the help of catheters also known as device closures come in handy in treating these life-threatening ailments without going for an open-heart surgery. In this technique, a catheter gets inserted via groin and then guided to the heart. After reaching the defect, an umbrella like device gets placed on the defect. The device not only corrects the blood flow but closes the defect over a period of time.</p>

<h3 id="coil-closure-of-pda-mapcas">Coil Closure of PDA/MAPCAs</h3>
<p>Patent Ductus Arteriosus or PDA is a medical condition in which ductus arteriosus or ductus botalli, a blood vessel connecting pulmonary artery to the proximal descending aorta in the developing foetus fails to close after birth. As a result, a portion of oxygenated blood from the left heart flows back to the lungs causing pulmonary hypertension, right-sided heart failure, loss of weight gain, heavy breathing etc in the child.</p>
<p>Major Aortopulmonary Collateral Occlusion is an ailment under which the bronchial arteries that supply blood to the lungs are underdeveloped. These arteries can eventually become stenotic and narrowed and if not attended immediately, can lead to congestive heart failure.</p>
<p>Coil closure of PDA/MAPCAs is done to close the opening between the aorta and pulmonary artery in a child. During the procedure a catheter will be inserted through the groin, neck or arm under the general anaesthesia. The expert paediatric cardiac surgeon then would use 1 or more coils to close the Patent Ductus Arteriosus or (PDA). The catheter gets removed after completing the procedure.</p>
<p>In case of MAPCAs, the similar procedure is followed but it is aimed at grouping the collateral arteries and converting the supply of deoxygenated blood from right side of the heart.</p>

<h3 id="balloon-pulmonary-aortic-valvuloplasty">Balloon Pulmonary/Aortic Valvuloplasty</h3>
<p>Balloon Pulmonary or Aortic Valvuloplasty is a technique to cure congenital pulmonary stenosis in which the pulmonary valve fails to open completely. As a result, the child&rsquo;s heart would suffer from overworked heart and severe symptoms like chest pain, shortness of breath, fatigue and fainting.</p>
<p>Balloon Pulmonary Valvuloplasty is a procedure under the expert inserts a catheter through the groin, to access the pulmonary valve, after which a balloon at the tip of the wire or catheter gets inflated stretching the valve and helping it to open. It facilitates the blood flow to the pulmonary artery without any obstruction.</p>

<h3 id="lpa-pda-coarctation-of-aorta-balloon-dilation-and-stenting">LPA/PDA/Coarctation of Aorta &ndash; Balloon Dilation and Stenting</h3>
<p>Patent Ductus Arteriosus or PDA is a medical condition in which ductus arteriosus or ductus botalli, a blood vessel connecting pulmonary artery to the proximal descending aorta in the developing foetus fails to close after birth.</p>
<p>Coarctation of Aorta is narrowing of the aorta and these both conditions are present at the birth.</p>
<p>The treatment usually involves balloon angioplasty often coupled with stenting for treating the narrowing down of aorta. The doctor during the procedure would insert a thin, catheter through the groin of the child and the balloon at the tip opens the narrowed aorta. Once inflated, the aorta gets widened, facilitating the normal blood flow.</p>
<p>In some cases, the doctors may use a metal mesh or a stent into aorta to prevent it from blocking again. The same procedure is followed in the case of Patent Ductus Arteriosus too but the opening will be closed with the help of catheter.</p>

</div>

        </div>
    </section>
  )
}
