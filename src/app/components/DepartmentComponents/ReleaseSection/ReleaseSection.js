import React from 'react'
import style from './ReleaseSection.module.css'
import Button from '../../UI/Button'
import ArticleImage from '../../ArticleImage'
import DepartmentImageDimensions from '../DepartmentImageDimensions/DepartmentImageDimensions'

// items: [{ id, image, title, link }]. seeAllLink is optional — when the category's
// own listing page doesn't exist yet, omit it to hide the "See All" button rather
// than ship a dead link.
export default function ReleaseSection({ title, bg, items, seeAllLink }) {
  if (!items || items.length === 0) return null

  return (
   <section className={`common_section ${bg} ${style.releasesSection}`}>

<div className={`container section_container column ${style.container}`}>
   <div className={`top_heading ${seeAllLink ? 'split' : ''} ${style.top_heading}`} >
<h2 className="common_heading" data-aos="fade-right">{title}</h2>

{seeAllLink && (
  <Button link={seeAllLink} classname="orange_btn" text={`See All ${title}`} data-aos="fade-left"/>
)}
      </div>

<div className={style.cards}>

{items.map((item) => (
<div className={style.card} key={item.id}>
    <div className={style.top}>
        {/* feature image  */}
        <ArticleImage className={style.featureImg} src={item.image} width={360} height={202} alt={item.title}/>
        {/* Temporary department image dimension label */}
        <DepartmentImageDimensions sizes={[{ width: 360, height: 202 }]} />
        {/* title  */}
<h3>{item.title}</h3>
    </div>
    {/* link */}
    <div className={style.action}>
        <Button type={`link`} classname={`orange_btn`} text={`Read More`} link={item.link}/>
    </div>
</div>
))}

</div>

</div>

    </section>
  )
}
