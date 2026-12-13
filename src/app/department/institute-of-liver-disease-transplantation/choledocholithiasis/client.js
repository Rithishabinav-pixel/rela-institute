
import React from 'react'
import style from '../../TreatmentPage.module.css'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'choledocholithiasis'
const PAGE_NAME = 'Institute of Liver Disease & Transplantation'

export default function Client() {
  return (
    <section className={`common_section ${style.treatmentPage}`}>
      <div className={`container section_container ${style.container}`}>
        <TreatmentSidebar
          mode="links"
          items={treatmentLinks}
          deptSlug="institute-of-liver-disease-transplantation"
          currentSlug={CURRENT_SLUG}
          title="Treatments & Procedures"
        />

        <div className={style.content}>
          {/* back to main department CTA */}
          <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/institute-of-liver-disease-transplantation" />

          {/* page heading */}
          <h1 className={style.pageHeading}>Choledocholithiasis</h1>

          {/* page contents */}
          <h2 className={style.subHeading}>What is choledocholithiasis?</h2>
          <p>Choledocholithiasis (also called bile duct stones or gallstones in the bile duct) is the presence of a gallstone in the common bile duct. Gallstones usually form in your gallbladder. The bile duct is the small tube that carries bile from the gallbladder to the intestine. The gallbladder is a pear-shaped organ below your liver in the upper right side of your abdomen. These stones usually remain in the gallbladder or pass through the common bile duct unobstructed.</p>
          <p>However, about 15 percent of all people with gallstones will have gallstones in the bile duct, or choledocholithiasis.</p>

          <h3>What are the symptoms?</h3>
          <p>Gallstones in the bile duct may not cause symptoms for months or even years. But if a stone becomes lodged in the duct and obstructs it, you may experience the following:</p>
          <ul className="common_list">
            <li>Abdominal pain in the right upper or middle upper abdomen</li>
            <li>Fever</li>
            <li>Jaundice (yellowing of the skin and eyes)</li>
            <li>loss of appetite</li>
            <li>Nausea and vomiting</li>
            <li>Clay-colored stools</li>
          </ul>
          <p>The pain caused by gallstones in the bile duct can be sporadic, or it can linger. The pain may be mild at times and then suddenly severe. Severe pain may require emergency medical treatment. The most severe symptoms may be confused with a cardiac event like a heart attack.</p>
          <p>When a gallstone is stuck in the bile duct, the bile can become infected. The bacteria from the infection can spread rapidly, and may move into the liver. If this happens, it can become a life-threatening infection. Other possible complications include biliary cirrhosis and pancreatitis.</p>

          <h3>Who is at risk?</h3>
          <p>People with a history of gallstones or gallbladder disease are at risk for bile duct stones. Even people who have had their gallbladders removed can experience this condition.</p>

          <h3>Diagnosing choledocholithiasis</h3>
          <p>If you have symptoms, a doctor will want to verify the presence of a gallstone in the common bile duct. He or she may use one of the following imaging tests:</p>
          <p>Transabdominal ultrasound (TUS): an imaging procedure that uses high-frequency sound waves to examine the liver, gallbladder, spleen, kidneys, and pancreas</p>
          <p>Abdominal CT scan: cross-sectional X-rays of the abdomen</p>
          <p>Endoscopic ultrasound (EUS): an ultrasound probe is inserted on a flexible endoscopic tube and inserted through the mouth to examine the digestive tract</p>
          <p>Endoscopic retrograde cholangiography (ERCP): a procedure used to identify stones, tumors, and narrowing in the bile ducts</p>
          <p>magnetic resonance cholangiopancreatography (MRCP): an MRI of the gallbladder, bile ducts, and pancreatic duct</p>
          <p>percutaneous transhepatic cholangiogram (PTCA): an X-ray of the bile ducts</p>

          <h3>Labs</h3>
          <p>Your doctor may also order one or more of the following blood tests to look for an infection and to check liver and pancreas function:</p>
          <ul className="common_list">
            <li>Complete blood count</li>
            <li>Bilirubin</li>
            <li>Pancreatic enzymes</li>
            <li>Liver function tests</li>
          </ul>

          <h3>Treating choledocholithiasis</h3>
          <p>Treating gallstones in the bile duct focuses on relieving the blockage. These treatments may include:</p>
          <ul className="common_list">
            <li>Stone extraction</li>
            <li>Fragmenting stones (lithotripsy)</li>
            <li>Surgery to remove the gallbladder and stones (cholecystectomy)</li>
            <li>Surgery that makes a cut into the common bile duct to remove stones or help them pass (sphincterotomy)</li>
            <li>Biliary stenting</li>
          </ul>
          <p>The most common treatment for gallstones in the bile duct is Endoscopic sphincterotomy (ES). During a ES procedure, a balloon- or basket-type device is inserted into the bile duct and used to extract the stone or stones. About 85 percent of bile duct stones can be removed with ES.</p>
          <p>If a stone does not pass on its own or cannot be removed with ES, doctors may use lithotripsy. This procedure is designed to fragment stones so they can be captured or passed easily.</p>
          <p>Patients with gallstones in the bile duct and gallstones still in the gallbladder may be treated by removing the gallbladder. While performing the surgery, your doctor will also inspect your bile duct to check for remaining gallstones.</p>
          <p>If stones cannot be removed completely or you have a history of gallstones causing problems but do not wish to have your gallbladder removed, your doctor may place biliary stents (tiny tubes to open the passage). These will provide adequate drainage and help prevent future choledocholithiasis episodes. The stents can also prevent infection.</p>

          <h3>How can it be prevented?</h3>
          <p>If you have bile duct stones once, it’s likely you will experience them again. Even if you have your gallbladder removed, a risk remains.</p>
          <p>Lifestyle changes such as moderate physical activity and dietary changes (increasing fiber and decreasing saturated fats) can reduce your likelihood of developing gallstones in the future.</p>
        </div>
      </div>
    </section>
  )
}
