import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import ContentPageBanner from '../components/UI/ContentPageBanner'
import "@/app/components/UI/ContentPageBanner.css"
import Link from 'next/link'

export const metadata = {
  title: "Terms and Conditions | Rela Hospital Chennai",
  description: "Read the terms and conditions that apply to your use of the Rela Hospital website and its online services before you proceed.",
  alternates: { canonical: canonicalUrl('/terms-and-conditions') },
}

export default function page() {
  return (
    <>

    <ContentPageBanner title="Terms And Conditions"/>
    
    <section className="common_section">
        <div className='container'>
   
<div className="content">
  <p>
    <strong>
      Please read these terms and conditions carefully before accessing or
      using the services of this website.
    </strong>
  </p>

  <p>
    This Terms and Conditions of Use Agreement (hereinafter referred to as
    Agreement) describes the terms and conditions applicable to your use of
    Rela Hospital&apos;s website, identified by the Uniform Resource Locator{" "}
    <Link href="/" target="_blank" rel="noopener noreferrer">
      https://www.relainstitute.com
    </Link>{" "}
    (hereinafter referred to as this Website or the Website). This Agreement
    has been entered into between you as the user of this Website (hereinafter
    referred to as User or Patient, as the context may require) and Dr. Rela
    Hospital.
  </p>

  <h4>RECITALS</h4>

  <p>
    Dr. Rela Hospital is a well-known healthcare company engaged in the
    business of providing healthcare services and has only one branch at
    Chromepet, Chennai, India.
  </p>

  <p>
    <strong>NOW THEREFORE, THIS AGREEMENT WITNESSETH AS UNDER:</strong>
  </p>

  <ol className='common_list'>
    <li>
      By accessing or using the services of this Website, the User signifies
      their acceptance and acknowledgment of the terms and conditions set
      forth below, as well as any terms and conditions amended by this Website
      from time to time, including, but not limited to, those available through
      hyperlinks and general principles applicable to the websites of its
      subsidiaries and affiliates. The User also agrees to the Disclaimer,
      Privacy Policy, and Refund and Cancellation Policy of this Website.
      Users are advised not to use the services of this Website if they do not
      agree to these terms and conditions.
    </li>

    <li>
      This Website reserves the right to revise or modify these terms and
      conditions at any time without notice or reason by updating this page.
      The User&apos;s continued use of this Website after any such revision or
      modification signifies acceptance of the revised terms and conditions.
      Therefore, the User is advised to check these terms and conditions
      periodically for changes. These terms and conditions were last updated
      on August 22, 2019.
    </li>

    <li>
      The User agrees not to use the services of this Website if they are
      unable to form legally binding contracts, are under 18 years of age, or
      are temporarily or indefinitely suspended from using this Website.
    </li>

    <li>
      The User is solely responsible for any activity that occurs under their
      screen name or through the use of their email account. The User warrants
      that all information submitted is true, current, and complete. If
      information submitted by the User is found to be false, deceptive,
      incomplete, or deliberately concealed, this Website reserves the right,
      at its sole discretion, to discontinue the service and/or terminate this
      Agreement immediately.
    </li>

    <li>
      The User agrees to use the services provided by this Website, its
      affiliates, consultants, and contracted companies for lawful purposes
      only. The User agrees not to violate any laws, third-party rights, or
      applicable policies. International users agree to comply with all local
      laws regarding online conduct.
    </li>

    <li>
      This Website reserves the right to refuse service to anyone for any
      reason at any time.
    </li>

    <li>
      Dr. Rela Hospital reserves the right, at its sole discretion, to suspend
      or cancel the service at any time if a computer virus, bug, or other
      technical problem compromises the security or proper administration of
      the service.
    </li>

    <li>
      The provisions of this Agreement shall be governed by and construed in
      accordance with Indian law. The rights and obligations of the parties
      under this Agreement, and any disputes arising out of it, shall be
      subject to the exclusive jurisdiction of the courts located in Chennai,
      India. The User/Patient consents to the exclusive jurisdiction of
      Chennai, India.
    </li>
  </ol>
</div>

</div>
    </section>

    
    </>
  )
}
