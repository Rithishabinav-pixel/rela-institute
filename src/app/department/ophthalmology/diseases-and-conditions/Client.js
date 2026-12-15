import React from 'react';
import { treatmentLinks } from './treatmentLinks';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Ophthalmology';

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
          <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/ophthalmology" />

          <div id="top">
            <h1 className={style.pageHeading}>
              Ophthalmology: Diseases &amp; Conditions
            </h1>
          </div>

          <h2 id="types-of-vision" className={style.subHeading}>Types of Vision</h2>
          <p>
            There are various states of vision and each of them require a
            unique corrective measure to ensure normal sight. The most
            common conditions are expounded below.
          </p>

          <h3 id="emmetropia">Emmetropia</h3>
          <p>
            Emmetropia refers to a state of vision in which images formed on
            the eye are clear, precise and focused. In common parlance,
            emmetropia is known as 20/20 vision. Corrective measures are not
            required in this state.
          </p>

          <h3 id="nearsightedness">Nearsightedness</h3>
          <p>
            Nearsightedness is a condition in which faraway objects appear
            blurry. But objects at a distance are clear to the eyes . Also
            known as myopia, this condition occurs if the cornea is too
            steep or the eye is too long. In the eye&rsquo;s suffering from
            this condition the images get focused in front of the retina
            instead of on it. One suffering from this condition requires
            glasses, contacts or lens implants . This condition is curable
            with corrective surgery.
          </p>

          <h3 id="farsightedness">Farsightedness</h3>
          <p>
            Farsightedness is a condition in which nearby objects appear
            blurry. But objects close to the eyes are clear. Also known as
            hypermetropy, this condition occurs if the cornea is too flat or
            the eye is too short. In the eye&rsquo;s suffering from this
            condition the images get focused behind the retina instead of
            on it. One suffering from this condition requires glasses,
            contacts or lens implants . This condition is curable with
            corrective surgery.
          </p>

          <h3 id="astigmatism">Astigmatism</h3>
          <p>
            Astigmatism occurs in eyes where the cornea is not shaped
            perfectly. Due to this images get focused behind or in front of
            the cornea instead of on it. This results in blurry vision,
            double images, shadow formation and ghosting. Astigmatism
            generally requires corrective LASIK surgery. In some cases
            glasses, contacts or lens implants could also do the trick.
          </p>

          <h3 id="presbyopia">Presbyopia</h3>
          <p>
            Presbyopia is a condition that occurs with increasing age.
            Usually found in people in their mid-40&rsquo;s. This condition
            is a result of the eyes losing its ability to focus on objects
            close by. Overtime presbyopia affects everyone and the condition
            can continue to deteriorate with age. One suffering from this
            condition requires glasses, contacts or lens implants . This
            condition is curable with corrective surgery.
          </p>

          <h2 id="common-problems" className={style.subHeading}>Most Common Problems of the Eye</h2>

          <h3 id="refractive-errors">Refractive Errors</h3>
          <p>
            Refractive errors of the eye are very common. This order results
            in blurry vision and could even lead to visual impairment.
            Refractive errors are difficult to prevent. But with early
            detection and correction, we can prevent visual impairment.
          </p>

          <h3 id="amd">Age-Related Macular Degeneration</h3>
          <p>
            Macula is part of the human eye located at the center of the
            retina. It helps the eye produce sharp, clear and straight-ahead
            vision. It handles all our central vision and most of our
            colour vision.
          </p>
          <p>
            AMD or Age-Related Macular Degeneration occurs when any damage
            happens to the Macula. AMD causes a drop in our central field of
            vision.
          </p>
          <h4>There are 2 types of AMD</h4>
          <ul className="common_list">
            <li><b>Dry Macular Degeneration</b>:- Results in the deterioration at the center of the Retina</li>
            <li><b> Wet Macular Degeneration:</b>&ndash; Caused by leaky blood vessels growing under the retina.</li>
          </ul>
          <p>
            Symptoms of AMD are blurry vision, spots in images, difficulty
            in perceiving colour. Treatments for AMD include medications to
            reduce disease progression and corrective surgery.
          </p>

          <h3 id="cataract">Cataract</h3>
          <p>
            A Cataract is an opacification of the lens of an eye. This
            prevents the lens from forming clearer images. Cataract develops
            over time, forming a cloudy layer on the lens of the eye.
          </p>
          <p>
            Cataracts can cause blurry vision, difficulty in driving,
            inability to read facial expressions. Cataract treatment
            includes replacing the cloudy lens with clearer artificial lens
            by Cataract surgery.
          </p>

          <h3 id="diabetic-retinopathy">Diabetic Retinopathy</h3>
          <p>
            As the name suggests, diabetic retinopathy is a diabetic
            complication in the eyes. Damages to the blood vessels in the
            tissue at the retina causes diabetic retinopathy.
          </p>
          <p>There are 4 stages of Diabetic Retinopathy.</p>
          <ul className="common_list">
            <li>Mild Non-Proliferative Balloon like swelling in small areas of the blood vessels in the Retina</li>
            <li>Moderate NonProliferative Blockage in a few blood vessels in the Retina</li>
            <li>Severe Non-Proliferative Higher number of blood vessels in the retina get blocked. Causing a drop in blood flow to certain areas of the retina.</li>
            <li>Proliferative In this most advanced stage, extra blood vessels start to grow in the retina. But they will be weak and fragile. This causes leakage of blood that causes impairment of vision.</li>
          </ul>
          <p>
            Proper diabetes management and regular eye checks is an
            effective cure as well preventive measure. In severe cases
            surgical corrections are also done.
          </p>

          <h3 id="glaucoma">Glaucoma</h3>
          <p>
            Glaucoma is the result of damages to the optic nerve. These
            damages result in blind spots. Increased pressure in the eyes is
            often seen as the cause for these damages to the optic nerve.
          </p>
          <p>Glaucoma can be categorized into five major types:</p>
          <ul className="common_list">
            <li><b>Open-Angle (Chronic) Glaucoma:</b> A common type of Glaucoma, this causes a slow degradation of your vision. The slowness of the degradation makes it almost impossible to detect early. Permanent damages may occur to the eyes before the first symptoms show up.</li>
            <li><b>Angle-Closure (Acute) Glaucoma:</b> Aqueous Humor Fluid is a fluid produced by the eyes to maintain eye in a pressurized state. Blocking of the flow of this, immediately creates a painful increase in pressure. Angle-closure glaucoma requires immediate supervision from a doctor.</li>
            <li><b>Congenital Glaucoma</b>: This is a hereditary eye defect. Kids born with this defect suffer from a defect in the angle of the eye. This prevents normal fluid drainage. Common symptoms include cloudy eyes, high light sensitivity and excessive tearing.</li>
            <li><b>Secondary Glaucoma:</b> This is often a side effect of an eye injury or another ailment in the eye. Certain eye medications and in rare instances eye surgery cause Secondary Glaucoma.</li>
            <li><b>Normal Tension Glaucoma:</b> Sometimes optic nerves get damaged with no increased eye pressure noted. Extreme sensitivity or lack of blood flow to the optic nerve are often factors in this.</li>
          </ul>
          <p>Anti-Glaucoma medications and laser surgery are the common treatments done.</p>

          <h3 id="amblyopia">Amblyopia</h3>
          <p>
            <b>Amblyopia</b>: Amblyopia is colloquially known as lazy eye.
            Often found in young children, this condition makes the brain
            favor one eye over the other. It is caused by the inadequate
            stimulation of the nerve pathways between an eye and the brain.
          </p>
          <p>Corrective EyeWear, Eye Patches, Eyedrops, Surgery etc are some of the common treatments.</p>

          <h3 id="strabismus">Strabismus</h3>
          <p>
            <b>Strabismus:</b> A condition caused by the improper alignment
            of the 2 eyes. Strabismus is colloquially known as cross eyes.
          </p>
          <p>There are different types of Strabismus. Categorized based on the direction of the turned eye.</p>
          <ul className="common_list">
            <li>Inward turning (esotropia)</li>
            <li>Outward turning (exotropia)</li>
            <li>Upward turning (hypertropia)</li>
            <li>Downward turning (hypotropia)</li>
          </ul>
          <p>
            Many effective treatments are available for Strabismus.
            Corrective EyeWear, Eye Exercises, Surgery, etc., are the most
            common treatments.
          </p>
        </div>
      </div>
    </section>
  );
}
