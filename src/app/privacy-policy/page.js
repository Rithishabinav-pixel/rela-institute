import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import ContentPageBanner from '../components/UI/ContentPageBanner'
import "@/app/components/UI/ContentPageBanner.css"
import Link from 'next/link'

export const metadata = {
  title: "Privacy Policy - Rela Hospital",
  description: "By accessing http://www.relainstitute.com (\"this Website\"), you (\"the User\") are giving your consent to our processing of your information as set forth in",
  alternates: { canonical: canonicalUrl('/privacy-policy') },
}

export default function page() {
  return (
    <>

    <ContentPageBanner title="Privacy Policy"/>
    
    <section className="common_section">
        <div className='container'>
   


<div className="content">
  <p>
    By accessing{" "}
    <Link
      href="/"
      target="_blank"
      rel="noopener noreferrer"
    >
      https://www.relainstitute.com
    </Link>{" "}
    (&quot;this Website&quot;), you (&quot;the User&quot;) give your consent
    to our processing of your information as set forth in this Privacy Policy,
    both now and as amended by this Website from time to time.
  </p>

  <p>
    Dr. Rela Hospital respects the User&apos;s privacy and is committed to
    ensuring that the User&apos;s privacy is protected by safeguarding the
    Personally Identifiable Information shared with this Website. Personally
    Identifiable Information is information by which a person can be
    identified, such as name, address, telephone number, Social Security
    Number (SSN), email ID, date of birth, credit card information, etc.
    Personally Identifiable Information may be received from Users of this
    Website or collected through our services, including, but not limited to,
    information collected via email.
  </p>

  <p>
    When Dr. Rela Hospital asks the User to provide Personally Identifiable
    Information while using the Website, the User can be assured that it will
    be used only in accordance with this Privacy Policy.
  </p>

  <p>
    Dr. Rela Hospital may update this Privacy Policy from time to time without
    prior notice by updating this page. Users should check this page
    periodically to ensure they are comfortable with any changes. This policy
    was last updated on August 22, 2019.
  </p>

  <p>
    <strong>Dr. Rela Hospital may collect:</strong>
  </p>

  <ul>
    <li>Personally Identifiable Information.</li>
    <li>
      Information through cookies and web beacons to manage the User&apos;s
      status and verify the User&apos;s identity.
    </li>
    <li>
      Geographical location, IP address, browser information, and other
      technical information for system and server administration.
    </li>
    <li>Other information relevant to surveys and offers.</li>
  </ul>

  <p>
    <strong>Why Dr. Rela Hospital collects this information:</strong>
  </p>

  <p>
    Dr. Rela Hospital requires this information to understand the User&apos;s
    needs and provide better service, particularly for the following reasons:
  </p>

  <ul>
    <li>
      To fulfill the services the User has requested through this Website.
    </li>
    <li>For internal record-keeping.</li>
    <li>To improve this Website&apos;s products and services.</li>
    <li>
      Dr. Rela Hospital may periodically send promotional emails about new
      products, special offers, or other information that may be of interest
      to the User, using the email address provided. However, the User may
      unsubscribe from such promotional emails through the link provided in
      each email.
    </li>
    <li>
      From time to time, Dr. Rela Hospital may also use the User&apos;s
      information for market research purposes. The Website may contact the
      User by email, phone, fax, or mail. The User may opt out of such
      communications by sending an email to{" "}
      <a href="mailto:info@relainstitute.com">
        info@relainstitute.com
      </a>.
    </li>
    <li>
      To customize the Website according to the User&apos;s interests.
    </li>
  </ul>

  <p>
    <strong>With whom Dr. Rela Hospital shares the information:</strong>
  </p>

  <p>
    As a general rule, Dr. Rela Hospital will not knowingly disclose the
    User&apos;s Personally Identifiable Information to any third party,
    except under the following circumstances:
  </p>

  <ul>
    <li>
      When information is shared with service providers to fulfill the
      services the User has requested through this Website.
    </li>
    <li>
      When Dr. Rela Hospital is legally compelled to provide the information
      to law enforcement authorities, government regulatory or administrative
      bodies, or similar agencies as part of a judicial or administrative
      proceeding.
    </li>
  </ul>

  <h4>Security</h4>

  <p>
    This Website is committed to ensuring that the User&apos;s information is
    secure. To prevent unauthorized access or disclosure, Dr. Rela Hospital
    has implemented appropriate physical, electronic, and managerial
    procedures to safeguard and secure the information collected online.
    While Dr. Rela Hospital strives to protect the User&apos;s personal
    information, it cannot ensure or warrant the complete security of any
    information transmitted over the internet or other transmission medium.
  </p>

  <h4>Limitation of Liability</h4>

  <p>
    This Website may contain links to other websites or advertisements that
    direct the User to external websites. Once the User follows these links
    and leaves this Website, Dr. Rela Hospital has no control over those
    external websites. Therefore, Dr. Rela Hospital cannot be held responsible
    for the protection and privacy of any information provided by the User
    while visiting such websites, as they are not governed by this Privacy
    Policy. Users should exercise caution and review the privacy policy
    applicable to the website in question.
  </p>
</div>



</div>
    </section>

    
    </>
  )
}
