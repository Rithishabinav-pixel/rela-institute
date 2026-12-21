
'use client'

import React, { useEffect, useState } from 'react'
import style from './ImageContent.module.css'
import Image from 'next/image'
import DepartmentImageDimensions from '../DepartmentImageDimensions/DepartmentImageDimensions'

export default function ImageContent({ ImageContentData }) {
  const [expanded, setExpanded] = useState(false)
  const [desktop, setDesktop] = useState(false)

  useEffect(() => {
    const checkDevice = () => {
      setDesktop(window.innerWidth > 1200)
    }

    checkDevice()

    window.addEventListener('resize', checkDevice)

    return () => {
      window.removeEventListener('resize', checkDevice)
    }
  }, [])

  const text = ImageContentData.text || ''
  const isLongText = text.length > 400

  const displayText = expanded || !isLongText
    ? text
    : text.slice(0, 400) + '...'

  return (
    <section className={style.overviewSection}>
      <div className={`container section_container ${style.container}`}>
        <div className={style.image} data-aos="fade-right">
          {/* Temporary department image dimension label: inline wrapper
              keeps the label anchored to the image itself, not the
              surrounding .image div (which has its own top padding). */}
          <span style={{ position: 'relative', display: 'block' }}>
            <Image
              src={`/assets/images/${ImageContentData.image}`}
              width={742}
              height={580}

              alt={ImageContentData.title || ''}
            />
            <DepartmentImageDimensions sizes={[{ width: 742, height: 580 }]} />
          </span>
        </div>

        <div className={style.content}  data-aos="fade-left">
          <div className="top_heading left">
            <h2 className="common_heading">
              {ImageContentData.title}
            </h2>

            <p
              dangerouslySetInnerHTML={{
                __html: desktop ? displayText : text
              }}
            />
            

            {isLongText && desktop && (
              <button
                className="common_btn orange_btn"
                onClick={() => setExpanded(!expanded)}
              >
                {expanded ? 'Read less' : 'Read more'}
                <Image
                  src="/assets/images/btn-arrow.svg"
                  width={24}
                  height={24}
                  alt=""
                />
              </button>
            )}

            {ImageContentData.list && 
<ul className='common_list'>
  {ImageContentData.list.map((item,i)=>(
    <li key={i}>{item}</li>
  ))}
</ul>
}

          </div>
        </div>
      </div>
    </section>
  )
}
