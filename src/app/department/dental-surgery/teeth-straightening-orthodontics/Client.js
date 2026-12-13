import React from 'react'
import style from '../../TreatmentPage.module.css'
import Link from 'next/link'
import { treatmentLinks } from '../treatmentLinks'
import TreatmentSidebar from '@/app/components/DepartmentComponents/TreatmentSidebar/TreatmentSidebar'
import BackToDepartmentCTA from '@/app/components/DepartmentComponents/BackToDepartmentCTA/BackToDepartmentCTA'

const CURRENT_SLUG = 'teeth-straightening-orthodontics'
const PAGE_NAME = 'Dental Surgery'

export default function Client() {
  return (
    <section className={`common_section ${style.treatmentPage}`}>
        <div className={`container section_container ${style.container}`}>
            <TreatmentSidebar
                mode="links"
                items={treatmentLinks}
                deptSlug="dental-surgery"
                currentSlug={CURRENT_SLUG}
                title="Treatments & Procedures"
            />

<div className={style.content}>

{/* back to main department CTA  */}
<BackToDepartmentCTA pageName={PAGE_NAME} link="/department/dental-surgery" />


{/* page heading here  */}
<h1 className={style.pageHeading}>Department of Dental Surgery</h1>

{/* sub heading here  */}
<h2 className={style.subHeading}>Teeth Straightening – Orthodontics</h2>

{/* page contents here  */}
<p>“A smile is the prettiest thing you’ll ever wear”. Hollywood smile is everybody’s dream. Here, at <Link href="/"><b>Rela Hospital</b></Link>, we offer all available teeth straightening techniques ranging from the conventional metal braces to the tooth coloured ceramic braces. The trend today is invisible braces like..</p>
<ul className='common_list'>
    <li><b>Lingual orthodontics</b>– braces are attached to the backside of your teeth and are not visible outside. 3M incognito is one such practice where every component of orthodontic treatment are customized and fabricated for each patient using CAD-CAM.</li>
    <li><b>INVISALIGN, CAREALIGN</b> – We also use the more sophisticated and patient friendly invisible braces which are nothing but vacuum pressed bio-compatible thermoplastic sheets. They are custom made for individual patients and each patient gets up-to 20-25 set of these sheets to bring their crowded teeth into alignment.</li>
    <li>Orthognathic surgery- More severe and complicated jaw and teeth problems are also corrected by a surgical approach called as orthognathic surgery.</li>
    <li><b>Adult Orthodontics</b>– The services offered does not end here, teeth straightening are not aimed only for children and adolescents, middle and old aged adults also can avail teeth straightening treatment with the options of invisible braces. There is a separate entity called Adult Orthodontics which addresses teeth alignment problems for adults above 30 years of age.</li>
</ul>

</div>

        </div>
    </section>
  )
}
