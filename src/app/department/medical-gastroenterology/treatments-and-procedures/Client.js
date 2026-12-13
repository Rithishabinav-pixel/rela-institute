import React from 'react';
import { treatmentLinks } from './treatmentLinks';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Medical Gastroenterology';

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
          <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/hepatology-medical-gastroenterology" />

          <div id="top">
            <h1 className={style.pageHeading}>
              Medical Gastroenterology: Treatments &amp; Procedures
            </h1>
  <p>Our specialists at the gastroenterology department at Dr. Rela’s Institute and Medical Center have had an in-depth experience of many years when it comes to treating patients with digestive health disorders concerning the gallbladder, liver, small intestine, and many more. The team of doctors sits together to find the most effective treatment procedure for each patient.</p>
  <p>We, at Dr. Rels’s Institute, give appropriate treatment for many conditions regarding gastroenterology. You can call us and book an appointment for specific treatments. We will further diagnose your condition to verify if the requested treatment is right for you.</p>
          </div>

  <h2 id="what-are-the-conditions-treated" className={style.subHeading}>What are the conditions treated?</h2>
  <p>Here are the various conditions of gastroenterology that can be treated:</p>
  <h3 id="abdominal-pain">Abdominal Pain:</h3>
  <p>Abdominal pain is quite common. It could be a mild stomach ache that would recede in a while or it could even be a very severe ache that might persist for weeks and months. In the latter case, you will have to seek the help of a doctor, especially if you are not able to move without experiencing pain. Also, do check if the pain is accompanied by the following symptoms:</p>
  <ul className="common_list">
      <li>Bloody Stools</li>
      <li>Fever</li>
      <li>Loss of weight</li>
      <li>Yellow tinge to the skin</li>
      <li>Uncanny tenderness when you touch the abdomen</li>
      <li>Abdomen swelling</li>
      <li>Nausea and vomiting</li>
  </ul>
  <h3 id="achalasia">Achalasia:</h3>
  <p>A rare disorder that hinders the movement of food and liquid from the esophagus (swallowing tube connecting your mouth to the stomach) to the stomach. Such a condition usually takes place when the nerves of the esophagus malfunction, leading to it becoming paralyzed and dilated. As time passes the esophagus becomes unable to push the food from the mouth into the stomach. The food could eventually get collected in the esophagus. It could then get fermented and will be washed back into the mouth at times. There is no certain cure for achalasia, but the symptoms can be controlled through endoscopy. The symptoms include:</p>
  <ul className="common_list">
      <li>Unable to swallow food</li>
      <li>heartburn</li>
      <li>pneumonia</li>
      <li>weight loss</li>
      <li>frequent chest pain</li>
      <li>regurgitation of food or saliva</li>
  </ul>
  <h3 id="adrenoleukodystrophy">Adrenoleukodystrophy (ALD):</h3>
  <p>Adrenoleukodystrophy is a kind of genetic or hereditary condition that harms the myelin sheath, a membrane that insulates the nerve cells of our brain. As a result, your body won’t be able to decompose the very long-chain fatty acids (VLCFAs). It causes the saturated VLCFAs to collect in your brain, adrenal gland, and nervous system. There are different types of ALD, the most common type being X-linked ALD. It is caused due to a genetic disorder in the X chromosome and affects males much more severely.</p>
  <h3 id="alcoholic-hepatitis">Alcoholic hepatitis:</h3>
  <p>Alcohol hepatitis causes the inflammation of the liver due to excessive intake of alcohol. Alcoholic hepatitis can be seen more commonly in heavy drinkers. However, not all heavy drinkers succumb to this condition. So, if you are diagnosed with hepatitis, you will have to give up on your drinking habits. If you still continue consuming alcohol even after the diagnosis, you are a very serious risk of liver damage and even death. As for the symptoms, the most common ones are the development of yellow color on the skin and whites of the eye. Other symptoms include accumulation of fluid in the abdomen, kidney failure, loss of appetite, fatigue, and weakness.</p>
  <h3 id="ampullary-cancer">Ampullary Cancer:</h3>
  <p>It is a rare condition. This cancer is observed mainly in an area called the ampulla of Vater, present in the digestive system. The ampulla of Vater is situated where the connection of the bile duct and pancreatic duct happens in order to empty into the small intestine. Ampullary cancer forms in various other parts of the digestive system like the liver, pancreas, etc. as it grows further. The treatment of ampullary cancer often involves extensive surgery where the surgeon removes cancer and even a large margin of healthy tissue. The symptoms of cancer include:</p>
  <ul className="common_list">
      <li>The appearance of a yellow tinge on the skin and eyes</li>
      <li>Abdominal pain</li>
      <li>Rectum bleeding</li>
      <li>Fever</li>
      <li>Nausea and vomiting</li>
      <li>Loss of weight</li>
  </ul>
  <h3 id="amyloidosis">Amyloidosis</h3>
  <p>Amyloidosis too is a rare condition that happens when an abnormal protein, amyloid, obstructs the normal function of organs by accumulating in them. The heart, kidneys, liver, digestive tract, etc. are the organs that are more prone to be affected by amyloids. However, amyloid is not a protein that’s usually found in the body rather it is formed from various different proteins.</p>
  <p>While some types of amyloidosis are associated with other diseases and can be improved with treatment of the same, some others may be extremely fatal.</p>
  <p>The treatments may involve chemotherapy along with other medications to reduce the formation of amyloid and control symptoms. Sometimes, an organ or cell transplant is also conducted.</p>
  <h2 id="procedures" className={style.subHeading}>Procedures:</h2>
  <p>Your gastroenterologist has to perform certain procedures and tests according to the symptoms shown by you. Here are some of the tests and procedures carried out as part of the treatment of gastrointestinal diseases.</p>
  <h3 id="barium-swallow">Barium Swallow:</h3>
  <p>Barium Swallow is basically an imaging test. It utilizes X-rays to observe your upper gastrointestinal tract, which includes the esophagus, the back of your mouth, and throat. A small amount of radiation is used by X-rays to create images of the internal organs and the structure of the body. Fluoroscopy is also a part of a barium swallow. It is a type of X-ray that can depict the organs in motion. Evidently, the test also utilizes barium, so that the medical professional can see the areas of the body more clearly.</p>
  <p>A barium swallow will help identify the cause for various symptoms like vomiting, pain in the abdomen, sudden weight loss, or swallowing difficulties. It helps your provider diagnose issues in the esophagus and pharynx.</p>
  <p>Your doctor will recommend this test if he thinks you are going through the following health problems:</p>
  <ul className="common_list">
      <li>Cancer concerning the pharynx, head, neck, or esophagus</li>
      <li>Ulcers</li>
      <li>Hiatal hernia</li>
      <li>Muscle disorders</li>
      <li>Structural problems, like pouches or a certain growth</li>
      <li>Achalasia</li>
      <li>GERD</li>
  </ul>
  <h3 id="upper-gi-endoscopy">Upper GI Endoscopy:</h3>
  <p>As the name suggests, this procedure helps diagnose and treat issues in your gastrointestinal (GI) tract. The upper GI tract comprises the food pipe, stomach, and a part of your small intestine called the duodenum. This endoscopy is performed using a long tube called the endoscope. The tube has a small torch-like light at the end along with a camera to depict the video images on a screen. This tube is then put into your mouth and is slowly passed into the esophagus, stomach, and duodenum through the throat. This method is used to diagnose and identify the cause of symptoms and conditions like:</p>
  <ul className="common_list">
      <li>Strictures or blockages</li>
      <li>Bleeding the upper GI tract</li>
      <li>Sudden weight loss</li>
      <li>Chest pain</li>
      <li>Tumors ( could be cancerous or non-cancerous)</li>
      <li>Celiac disease</li>
      <li>Infections in the upper GI tract</li>
      <li>Swallowing difficulties</li>
  </ul>
  <h3 id="colon-cancer-screening-and-colonoscopy">Colon Cancer Screening and Colonoscopy:</h3>
  <p>This exam is conducted using a flexible tube-like instrument. It helps you take a look inside the rectum and colon for any polyps, cancer or other abnormalities. Tissue samples can be then collected via biopsy and later the abnormal growths can be detached and removed from your body.</p>
  <h3 id="endoscopic-retrograde-cholangiopancreatography">Endoscopic retrograde cholangiopancreatography (ERCP):</h3>
  <p>ERCP is a process used to diagnose and treat problems in areas like the liver, gallbladder, bile ducts, and pancreas. This test uses a combination of the X-ray and endoscope. As mentioned earlier, your doctor will slowly push the endoscope through the mouth and throat to the esophagus, stomach, and duodenum (part of the small intestine). Your doctor can get a video image of the organs, after which your doctor passes a tube through the endoscope and injects a dye to see the organs much clearly on X-ray. ERCP can help find the following:</p>
  <ul className="common_list">
      <li>The cause of abdominal pain</li>
      <li>The cause for yellowing of the skin</li>
      <li>Leakage of fluids from pancreatic or bile ducts</li>
      <li>Tumors</li>
      <li>Stones or obstructions in bile ducts</li>
      <li>Infection in the bile ducts</li>
  </ul>
  <h4 id="winding-up">Winding Up</h4>
  <p>Gastrointestinal diseases aren’t trivial health issues. It is always advisable to seek medical health if you observe any related symptoms to be on the safer side. Remember timely diagnosis and treatment is very important to sustain life.</p>
  <p>If you are looking for the best gastroenterologists, then Dr.Rela’s Institute and Medical Centre is the right choice. Do meet our team of specialists for top-notch diagnosis and treatment. Let’s not wait longer. Book your appointment today itself.</p>
        </div>
      </div>
    </section>
  );
}
