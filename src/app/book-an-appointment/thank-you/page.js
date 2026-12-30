import style from '@/app/components/UI/ThankYou.module.css'
import Button from '@/app/components/UI/Button'

export default function Page() {
  return (
    <section className='common_section'>
      <div className={`container ${style.container}`}>
        <h1 className='common_heading'>Thank you for reaching out to Rela Hospital.</h1>
        <p>Your appointment request has been received. Our patient care team is reviewing your details and will call you shortly to confirm a convenient time for your consultation. Wishing you good health and peace of mind.</p>

        <b>For urgent medical assistance, please call our 24/7 emergency desk at +91 44 6666 7788.</b>
        <div className={style.buttons}>
          <Button type={`call`} link={`tel:+914466667788`} classname={`orange_btn`} text={`Call now`}/>
          <Button link="/" classname={`white_btn orange_stroke`} text={`GoTo Home`}/>
        </div>
      </div>
    </section>
  )
}
