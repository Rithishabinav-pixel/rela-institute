import React from 'react';
import { treatmentLinks } from './treatmentLinks';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Liver Anaesthesia and Intensive Care';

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
          <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/liver-anaesthesia-and-intensive-care" />

          <div id="top">
            <h1 className={style.pageHeading}>
              Liver Anaesthesia and Intensive Care: Treatments &amp; Procedures
            </h1>
          </div>

          <h2 id="diseases-and-conditions" className={style.subHeading}>Diseases and Conditions</h2>
          <h3>Diseases of the Liver</h3>
          <p>
            The liver is one of the most actively functioning organs of the
            human body and is integral to a host of biological activities.
            Therefore, liver health is vital to lead a high quality of life.
            There are numerous conditions that plague the liver These arise
            due to both genetic and environmental factors. Liver diseases
            can be broadly classified into 4 strata.
          </p>
          <p>These include:</p>
          <ul className="common_list">
            <li>Infectious diseases caused by pathogens such as viruses</li>
            <li>Liver Cancer</li>
            <li>Diseases caused by external agents like drugs, alcohol and other toxic substances</li>
            <li>Inherited liver diseases</li>
          </ul>

          <h3 id="infectious-diseases">Infectious diseases</h3>
          <p>
            Certain pathogens cause inflammation of the liver that can have
            potentially serious consequences. The most common liver
            infection is viral hepatitis and it falls under three
            categories:
          </p>
          <ul className="common_list">
            <li><b>Hepatitis A:</b>Caused by the hepatitis A virus, the pathogen responsible is often passed on by close contact with an infected individual or due to the consumption of contaminated food or drinks. Compared to the other strains, hepatitis A is mild and usually goes away without treatment. However, older patients are at risk of a sudden loss of liver function and should seek immediate treatment.</li>
            <li><b>Hepatitis B:</b>Hepatitis B is more serious than Hepatitis A and recovery periods could extend well beyond 6 months. There is also the likelihood of the disease turning chronic in certain individuals. Although a preventive vaccine is available, there is no cure once infected. The complications of Hepatitis B include kidney diseases, scarring of the liver and acute liver failure.</li>
            <li><b>Hepatitis C:</b>It can lead to severe liver damage and is the most potent of the three. It can turn chronic and cause serious inflammation which ultimately leads to liver failure. Using unsanitary needles, sexual intercourse with an infected person, sharing hygiene care items like toothbrush are some of the ways hepatitis C can be contracted.</li>
          </ul>

          <h3 id="liver-cancer">Liver Cancer</h3>
          <p>
            The liver is susceptible to cancer and it usually spreads to the
            liver rather than originating from there. There are no
            immediate symptoms of liver cancer but there are certain
            warning signs.
          </p>
          <p>These include:</p>
          <ul className="common_list">
            <li>Unintentional weight loss</li>
            <li>Swelling in the abdomen</li>
            <li>Loss of appetite</li>
            <li>Prolonged periods of fatigue</li>
            <li>Jaundice</li>
            <li>Discolouration of stool</li>
          </ul>
          <p>
            Liver cancer usually arises as a complication of diseases that
            affect the liver, primarily hepatitis infection and cirrhosis.
            Ensuring preventive care for these illnesses can drastically
            reduce the risk of cancer.
          </p>

          <h3 id="drug-alcohol-use">Drug &amp; Alcohol Use</h3>
          <p>
            The liver is responsible for filtering out toxins in the blood.
            About 90% of consumed alcohol is processed by the liver.
            Naturally, increased consumption of alcohol and alcohol abuse
            leads to damage to the liver. This causes the formation of
            scars in the liver which ultimately replaces the healthier
            parts. The condition is termed Cirrhosis. It can also lead to
            fatty liver disease which involves the build-up of fat in the
            liver followed by inflammation. Drugs affect the liver by
            inciting the release of higher levels of enzymes which
            eventually leads to liver failure. The danger is doubled when
            certain drugs and alcohol are used simultaneously.
          </p>

          <h3 id="inherited-diseases">Inherited Diseases</h3>
          <p>
            Some people have a genetic predisposition to getting liver
            disease. Liver diseases that are hereditary in nature include:
          </p>
          <ul className="common_list">
            <li><b>Hemochromatosis:</b>It is a condition where iron from food is not broken down and builds up in the body. Since the liver stores iron, this overload can lead to complete failure of the organ.</li>
            <li><b>Alpha-1 Antitrypsin Deficiency:</b>Alpha-1 Antitrypsin is a protein that safeguards the lungs against potential damage by natural enzymes. Individuals suffering from Alpha-1 Antitrypsin Deficiency have a lower than recommended amount of this protein in their bloodstream. This is because the disorder prompts the protein to accumulate in the liver. The result being damage to the lungs and cirrhosis in the liver.</li>
          </ul>

          <h3 id="symptoms-of-liver-diseases">Symptoms of Liver Diseases</h3>
          <p>
            Although the effects of liver diseases are not immediately
            perceivable, there are certain symptoms that can point to an
            underlying condition. Different types of the liver disease
            exhibit their own set of symptoms, but the following ones are
            common amongst the diseases that affect the liver:
          </p>
          <ul className="common_list">
            <li><b>Jaundice:</b>Jaundice is a condition that manifests as a yellowish discolouration of the mucous membranes, skin and whites of the eye. The yellow pigmentation is caused due to high levels of bilirubin which is yellowish-orange in colour. A bile pigment, bilirubin is formed when red blood cells break down.</li>
            <li><b>Abdominal pain:</b>The pain varies from mild to extremely severe and can manifest as bursts or persist for prolonged periods. It occurs in the upper-right part of the abdomen and is often mistaken for kidney pain.</li>
            <li><b>Swelling in the limbs:</b>Puffiness of the skin especially in the legs and ankles is a telling sign of a liver disorder. Stiffness in the legs can also be experienced alongside it.</li>
            <li><b>Dark urine:</b>Since liver disease disrupts the functioning of the liver, bilirubin is not broken down at previous rates. This results in the kidneys excreting bilirubin thus giving urine a darker shade.</li>
            <li><b>Fatigue:</b>Chronic fatigue accompanies all hepatic diseases although it is not exclusive to liver diseases.</li>
            <li>Other common symptoms include nausea, vomiting, loss of appetite and itchy skin.</li>
          </ul>

          <h3 id="liver-failure">Liver failure</h3>
          <p>
            Since the liver possesses a wide range of functionalities and is
            indispensable to daily function, evolution has given it the
            potential to regenerate. Up to a certain threshold, the liver
            is the only organ that can regenerate in the human body.
            However, once that critical point is passed, the damage is
            irreversible. This is known as liver failure.
          </p>
          <p>
            Liver failure is a potentially fatal condition with falling
            into a coma or death being likely possibilities. Health
            professionals can try and stop the progression but at the end
            stage, the only possible recovery option is a liver transplant.
          </p>

          <h3 id="when-to-meet-a-doctor">When to meet a doctor</h3>
          <p>
            The majority of liver diseases tend to cure by themselves and
            do not need professional help. However, certain conditions such
            as acute liver failure require immediate medical assistance as
            the risk of developing serious complications is quite high. The
            onset of diseases like acute liver failure tends to be
            instantaneous and fall under the category of emergency care.
            Therefore, meeting with a doctor instantly following the
            manifestation of symptoms is paramount.
          </p>

          <h2 id="treatments-and-procedures" className={style.subHeading}>Treatments and Procedures</h2>
          <p>
            The treatment protocols for hepatic diseases vary with the type
            of disorder but basic principles are often similar. Medical
            therapy, supportive care and transplants are often employed for
            more serious liver conditions. Although at early stages,
            lifestyle changes can ensure full recovery owing to the
            regenerative properties of the liver.
          </p>
          <p>These include:</p>
          <ul className="common_list">
            <li>Reducing or regulating the consumption of alcohol. An effective strategy is to fix a weekly limit and keep the period between the drinks as far away as possible.</li>
            <li>Avoid recreational drugs and consume therapeutic drugs only when necessary.</li>
            <li>Reduce the intake of certain foods such as processed meat, processed carbohydrates and foods containing high concentrations of fructose and trans-fats.</li>
            <li>Exercise regularly. It is recommended to get more than 30 minutes of exercise at least 3 days a week.</li>
            <li>Cut down on caloric intake, if overweight.</li>
          </ul>

          <h3 id="advanced-upcoming-treatment-options">Advanced &amp; Upcoming treatment options</h3>
          <p>
            Dr. Rela Hospital seeks to incorporate novel and modern forms of
            treatment in order to treat liver diseases such as acute liver
            failure. We believe that our patients should be entitled to all
            the options of treatment. This is why Dr. Rela Hospital is one
            of the foremost hepatic treatment centres in the country.
          </p>
          <p>
            An advanced and new treatment that has shown promise for
            countering acute liver failure is High-Volume Plasma Exchange
            or HVPE. This is particularly effective against autoimmune
            disorders which cause liver diseases. It involves the
            replacement of a certain percentage of blood plasma with fresh
            frozen blood plasma. This method of treatment is still at the
            early stage and has shown immense therapeutic potential with no
            adverse side effects.
          </p>
          <p>
            Another emerging medical technology is the use of support
            devices that mimic liver function. These include artificial and
            bioartificial support systems. They perform detoxification
            similar to that of the liver. These support devices are still
            under trial and more data is needed to conclusively determine
            their efficacy.
          </p>
        </div>
      </div>
    </section>
  );
}
