import React from 'react';
import { treatmentLinks } from './treatmentLinks';
import style from '../../TreatmentPage.module.css';
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar';
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA';

const PAGE_NAME = 'Vascular Surgery';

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
          <BackToDepartmentCTA pageName={PAGE_NAME} link="/department/vascular-surgery" />

          <div id="top">
            <h1 className={style.pageHeading}>
              Vascular Surgery: Treatments &amp; Procedures
            </h1>
          </div>

          <h2 id="diseases-and-conditions" className={style.subHeading}>Diseases and Conditions</h2>
          <h3>Conditions treated by Vascular Surgery?</h3>

          <h4 id="aneurysm">i) Aneurysm</h4>
          <p>
            An aneurysm is caused by a weakness in the arterial wall. This
            weakness incites a ballooning of the weakened area in the
            artery.
          </p>
          <p><b>Areas typically affected by aneurysm are:-</b></p>
          <ul className="common_list">
            <li>Aorta (the main artery that carries blood away from the heart)</li>
            <li>Brain</li>
            <li>Back of the knee</li>
            <li>Intestine</li>
            <li>Spleen</li>
          </ul>
          <p>
            If these aneurysms rupture, it could prove to be fatal. When an
            aneurysm ruptures it can cause internal bleeding and can even
            lead to a stroke. Aneurysm does not show any perceptible
            symptoms at the onset, although patients may experience pain in
            the abdomen, arm, back or leg.
          </p>

          <h4 id="atherosclerosis">ii) Atherosclerosis</h4>
          <p>
            Atherosclerosis refers to a hardening of arteries due to plaque
            build up on the walls of the artery. This plaque consists of
            fats, cholesterol and other substances. This plaque build-up
            can restrict blood flow through the arteries. It could also
            burst and trigger a blood clot.
          </p>
          <p>
            Commonly afflicting the heart, atherosclerosis can affect any
            artery in the body. Atherosclerosis doesn&rsquo;t show any
            symptoms until a rupture occurs. Thus, atherosclerosis is
            usually undetectable without a medical diagnosis.
          </p>
          <p>However, patients suffering from atherosclerosis could have</p>
          <ul className="common_list">
            <li>Leg Pain during exercise</li>
            <li>Erectile Dysfunction</li>
            <li>Heart Attacks</li>
            <li>Mini Stroke / Stroke</li>
            <li>Take a long time for wounds to heal</li>
          </ul>

          <h4 id="carotid-pad">iii) Carotid Artery Disease or Peripheral Artery Disease (PAD)</h4>
          <p>
            Peripheral arteries refer to arteries in places other than the
            brain and heart. PAD refers to the narrowing of these arteries.
            These narrowed blood vessels reduce the blood flow, PAD
            predominantly affects the legs but can also affect the
            stomach, arms and head. A common symptom of PAD is leg pain
            while walking. Patients could also experience pain in their
            buttocks.
          </p>
          <p><b>Other Symptoms include</b></p>
          <ul className="common_list">
            <li>Cramping in your hips, thighs or calf muscles after certain activities.</li>
            <li>Leg numbness or weakness</li>
            <li>Toes, feet or legs sores that take too long to heal</li>
            <li>Hair loss in leg</li>
            <li>Slower growth of your toenails</li>
            <li>Shiny skin on your legs</li>
            <li>No pulse or a weak pulse in your legs or feet</li>
            <li>Erectile dysfunction</li>
            <li>Leg colour starts changing</li>
          </ul>

          <h4 id="thoracic-outlet-syndrome">iv) Thoracic Outlet Syndrome</h4>
          <p>
            The thoracic outlet is the first rib in the body. A bunch of
            nerves &amp; blood vessels run in the space between the
            thoracic outlet &amp; the collarbone. Sometimes these nerves
            and blood vessels get compressed. Thoracic Outlet Syndrome
            refers to the complications arising out of this compression.
          </p>
          <p>
            Repetitive trauma or injuries can cause Thoracic Outlet
            Syndromes. It can also be due to natural causes like pregnancy
            or any anatomical defects in the rib cage.
          </p>
          <p>Common symptoms of thoracic outlet syndrome are:-</p>
          <ul className="common_list">
            <li>Shoulder Pain</li>
            <li>Neck Pain</li>
            <li>Fingers feeling weak, numb and cold</li>
            <li>Headache</li>
            <li>Muscle Weakness or Swelling</li>
          </ul>

          <h4 id="nutcracker-syndrome">v) Nutcracker Syndrome</h4>
          <p>
            Nutcracker syndrome is a very rare disorder caused by the
            compression of the left renal vein. Sometimes, the left renal
            vein gets squeezed by the abdominal aorta and superior
            mesenteric artery. This causes compression in the vein leading
            to nutcracker syndrome.
          </p>
          <p>Common symptoms of nutcracker syndrome are</p>
          <ul className="common_list">
            <li>Abdominal Pain concentrated on the left side</li>
            <li>Traces of blood in the urine</li>
            <li>Testicular Pain in men</li>
            <li>Women may experience pain in the left lower quadrant</li>
          </ul>

          <h4 id="dvt">vi) Deep Vein Thrombosis (DVT)</h4>
          <p>
            Deep vein thrombosis refers to the formation of blood clots in
            veins that are deep inside the body. It is a very serious
            condition. Usually, DVTs occur in the thighs or lower leg. But
            it can also form in other body parts. The dangerous part of
            DVT is that the blood clots could loosen and lodge in the
            lungs.
          </p>
          <p>
            Patients with DVT can experience leg pain and swelling. There
            are no other major symptoms. Although patients may experience
            tenderness or warm skin in extremities.
          </p>

          <h4 id="spider-veins">vii) Spider Veins</h4>
          <p>
            The medical term for spider veins is telangiectasias. It
            refers to a collection of tiny blood vessels developing close
            to the skin or mucous membranes. They appear like a
            spider&rsquo;s web and are often red, blue or purple.
          </p>
          <p>
            Spider veins can occur anywhere in the body but are mostly
            found on the face or legs. The cause of spider veins could be
            obesity, hormone fluctuation, trauma or even hereditary. It is
            usually found in people over 30 and pregnant women.
          </p>

          <h4 id="varicose-veins">viii) Varicose Veins</h4>
          <p>
            Varicose veins are enlarged, twisted, and swollen veins.
            Varicose veins are generally benign conditions but can cause
            aching pains &amp; discomfort. They usually appear blue or
            dark purple.
          </p>
          <p>
            Varicose veins are caused by defective valves in veins. These
            valves allow blood to flow in the opposite direction or to
            pool.
          </p>
          <p><b>Common symptoms of Varicose Veins are:-</b></p>
          <ul className="common_list">
            <li>Dark purple or blue colour veins</li>
            <li>Twisted and Bulging veins</li>
            <li>Leg aches or Leg feeling heavy</li>
            <li>Burning, throbbing, muscle cramping and swelling in lower legs</li>
            <li>Standing for longer periods causing pain</li>
            <li>The area around veins feeling itchy</li>
            <li>Discolouration of the skin around a varicose vein</li>
          </ul>

          <h4 id="venous-ulcers">ix) Venous Ulcers</h4>
          <p>
            Venous ulcers usually occur in the leg so it is generally
            referred to as leg ulcers. They are nothing but wounds on the
            leg or ankle that are caused by damaged venous valves. Reasons
            for valve damage include obesity, blood clots, injury and
            ageing. In the majority of cases, leg ulcers lead to chronic
            wounds.
          </p>
          <p><b>Symptoms of Venous Ulcers include:-</b></p>
          <ul className="common_list">
            <li>Swelling in the legs</li>
            <li>Aching or tiredness in the legs</li>
            <li>Red, Irritated Skin Rashes</li>
            <li>Rashes developing into open wounds</li>
          </ul>

          <h3 id="who-needs-vascular-surgery">Who needs Vascular Surgery?</h3>
          <p>
            Vascular surgeons specialize in conditions related to the
            blood vessels. They help diagnose, treat and manage a variety
            of conditions related to the blood vessels. Anyone suffering
            from a vascular condition can consult a vascular surgeon. Most
            of the vascular conditions that could need vascular surgery
            have been listed above.
          </p>
          <p><b>Apart from these vascular surgery may be required for:-</b></p>
          <ul className="common_list">
            <li>Placing Graft or Fistula for Dialysis treatment.</li>
            <li>To treat any trauma to arteries or veins caused by accidents or injuries.</li>
          </ul>

          <h2 id="treatments-and-procedures" className={style.subHeading}>Treatments and Procedures</h2>
          <h3 id="non-surgical-treatments">Treatments</h3>
          <p>
            Patients diagnosed with vascular diseases don&rsquo;t
            necessarily need surgical treatment. Some conditions can be
            cured by lifestyle changes like quitting smoking, being more
            active and healthy eating. Taking medicines that cut blood
            clot risks are another form of treatment.
          </p>
          <p><b>Other Non-surgical treatments include:-</b></p>

          <h4>1) Compression Therapy</h4>
          <p>
            A simple procedure to increase blood flow in the lower limbs.
            Patients wear specially designed stockings that gently apply
            pressure to the ankle and legs.
          </p>

          <h4>2) Sclerotherapy</h4>
          <p>
            Generally used for treating varicose veins and spider veins.
            Sclerotherapy requires only an injection. A medicine is
            injected into the blood vessels causing them to shrink.
          </p>

          <h4>3) Thrombolysis</h4>
          <p>
            Thrombolysis is also known as fibrinolytic therapy. It&rsquo;s
            a procedure by which blood clots are dissolved using
            medication.
          </p>

          <p>
            Surgical treatments for vascular diseases include both open
            surgeries and minimally invasive surgery. The type of surgery
            is decided based on the condition. Wherever possible minimally
            invasive surgery is preferred.
          </p>
          <p>
            A sub-section of vascular surgeries is endovascular surgeries.
            Endovascular means &ldquo;inside the blood vessel&rdquo;.
            During endovascular surgeries, small tubes called catheters
            are placed in blood vessels. These catheters then repair the
            blood vessels from inside.
          </p>

          <h3 id="procedures">Procedures</h3>

          <h4>1) Thoracic Endovascular Aortic Repair (TEVAR)</h4>
          <p>
            TEVAR is a minimally invasive endovascular surgical procedure.
            During TEVAR small incisions are made in the groin. A
            stent-graft is then placed to repair the aneurysm.
          </p>
          <p><b>Condition Treated:-</b></p>
          <ul className="common_list">
            <li>Thoracic Aortic Aneurysm</li>
            <li>Aortic Dissection</li>
          </ul>

          <h4>2) Endovascular Aneurysm Repair (EVAR)</h4>
          <p>
            EVAR is another minimally invasive procedure. Like TEVAR the
            surgeon makes an incision in the groin and places a
            stent-graft. This allows blood to flow through the aorta
            without further growth or rupture of the Aneurysm.
          </p>
          <p><b>Condition Treated:-</b></p>
          <ul className="common_list">
            <li>Abdominal Aortic Aneurysm</li>
          </ul>

          <h4>3) Fenestrated Endovascular Aneurysm Repair (FEVAR)</h4>
          <p>
            FEVAR is another viable treatment for Abdominal Aortic
            Aneurysm. This is also a minimally invasive procedure. Here
            too an incision is made in the groin and a stent graft is
            placed. The catheter repairs the aneurysm without changing
            the blood flow to the kidneys, intestine, stomach and liver.
          </p>
          <p><b>Condition Treated:-</b></p>
          <ul className="common_list">
            <li>Abdominal Aortic Aneurysm</li>
          </ul>

          <h4>4) Angioplasty &amp; Stenting</h4>
          <p>
            Angioplasty is a procedure to remove clogs in the heart
            arteries. It requires a tiny balloon catheter. Inserting this
            catheter into the clogged artery to widen the artery is
            Angioplasty. It improves blood flow to the heart and is a
            minimally invasive procedure.
          </p>
          <p>
            Usually, during Angioplasty a small wire mesh tube or STENT is
            placed in the artery. The major function of the stent is to
            open the artery. Usually, these stents are coated with
            medication that help keep open the artery.
          </p>
          <p><b>Condition Treated:-</b></p>
          <ul className="common_list">
            <li>Cerebrovascular Disease</li>
            <li>Vertebrobasilar Disease</li>
            <li>Peripheral Arterial Disease (PAD)</li>
          </ul>

          <h4>5) Cryoplasty:-</h4>
          <p>
            Cryoplasty is very similar to Angioplasty. Here too a balloon
            catheter is used. The Surgeon places this catheter blocked
            artery. On reaching the blockage the catheter is filled with
            liquid nitrous oxide. This nitrous oxide immediately
            evaporates into gas inflating the balloon. This freezes the
            surrounding tissue and opens up the artery. This procedure
            reduces the growth of new scar tissues and the reoccurrence of
            blockage.
          </p>
          <p><b>Condition Treated:-</b></p>
          <ul className="common_list">
            <li>Peripheral Arterial Disease (PAD)</li>
          </ul>

          <h4>6) Percutaneous or Laser Atherectomy</h4>
          <p>
            A procedure to remove plaque buildup that is blocking the
            arteries. The surgeon inserts a catheter into the affected
            artery. This catheter is fitted with a sharp rotatable blade
            or laser filament. It also has a collection system to get the
            plaque off the wall and collect any debris.
          </p>
          <p><b>Condition Treated:-</b></p>
          <ul className="common_list">
            <li>Peripheral Arterial Disease (PAD)</li>
          </ul>

          <h4>7) Open Abdominal Aortic Surgery</h4>
          <p>
            This is an open surgery performed in the abdominal region. The
            artery with an aneurysm is dilated using a fabric graft.
          </p>
          <p><b>Conditions treated:-</b></p>
          <ul className="common_list">
            <li>Abdominal Aortic Aneurysm</li>
            <li>Aortoiliac Occlusive Disease</li>
          </ul>

          <h4>8) Bypass Surgery</h4>
          <p>
            Bypass is also an open surgical procedure. It is performed to
            help blood flow by bypassing damage or blockage in the blood
            vessel. The graft for the procedure is prepared from another
            vein in the patient&rsquo;s body or with synthetic material.
          </p>
          <p><b>Conditions Treated:-</b></p>
          <ul className="common_list">
            <li>Vertebrobasilar Disease</li>
            <li>Peripheral Arterial Disease (PAD)</li>
            <li>Renal Vascular Disease</li>
            <li>Mesenteric Vascular Disease</li>
          </ul>

          <h3 id="risks-of-vascular-surgery">Risks of Vascular Surgery:</h3>
          <p>
            All surgeries have an element of risk. Vascular surgeries are
            slightly riskier as they involve blood vessels. Smokers,
            patients with high BP, elderly people, people with lung or
            kidney diseases have more chances of complications.
          </p>
          <p><b>Other risks of vascular surgery include:-</b></p>
          <ul className="common_list">
            <li>Bleeding</li>
            <li>Heart Attack</li>
            <li>Swelling of legs</li>
            <li>Graft Failure</li>
            <li>Impotence</li>
          </ul>
          <p>
            Surgeons will have detailed discussion about possible
            complications with the patient.
          </p>

          <h3 id="aftercare">Aftercare</h3>
          <p>
            The duration of hospital stay after the surgery varies based
            on the procedure. It can also depend on other factors like
            patients&rsquo; health condition, complications during surgery
            etc.
          </p>
          <p>
            Patients are usually given medications to control the
            cholesterol levels, BP and Diabetes. Anticoagulants are
            prescribed to persons with a risk of blood clots.
          </p>
          <p>Post-surgery patients are encouraged to:</p>
          <ul className="common_list">
            <li>Quit Smoking</li>
            <li>Regularly exercise</li>
            <li>Eat Healthier (Nutritious Food with low Fat)</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
