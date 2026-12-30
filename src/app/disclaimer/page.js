import { canonicalUrl } from '@/lib/seo'
import React from 'react'
import ContentPageBanner from '../components/UI/ContentPageBanner'
import "@/app/components/UI/ContentPageBanner.css"
import Link from 'next/link'

export const metadata = {
  title: "DISCLAIMER - Rela Hospital",
  description: "We at Dr. Rela Hospital offer you the online booking for medical facilities quite in advance to avoid any inconveniences. Kindly provide all the",
  alternates: { canonical: canonicalUrl('/disclaimer') },
}

export default function page() {
  return (
    <>

    <ContentPageBanner title="Disclaimer"/>
    
    <section className="common_section">
        <div className='container'>
   



<div className="content">
  <p>
    We at <Link
      href="/"
      target="_blank"
      rel="noopener noreferrer"
    >
      Dr. Rela Hospital
    </Link>{" "}
    offer online booking for medical facilities in advance to help avoid any
    inconvenience. Kindly provide all the necessary details, including your
    name, address, appointment date, and other required information. Ensure
    that the information provided is accurate and error-free, enabling us to
    provide you with the best possible service. If you face any difficulty or
    have any doubts, please feel free to contact us.
  </p>

  <p>
    <strong>A.</strong> The User expressly agrees that the use of{" "}
    <Link
      href="https://www.relainstitute.com"
      target="_blank"
      rel="noopener noreferrer"
    >
      www.relainstitute.com
    </Link>{" "}
    is at the User&apos;s sole risk. Neither the Website, its affiliates, nor
    any of their respective employees, agents, third-party content providers,
    or licensors warrant that the Website will be uninterrupted or error-free.
    Nor do they make any warranty regarding the results that may be obtained
    from using the Website or the accuracy, reliability, or content of any
    information, service, or merchandise provided through it.
  </p>

  <p>
    <strong>B.</strong> The Website is provided on an &quot;as is&quot; basis
    without warranties of any kind, either express or implied, including, but
    not limited to, warranties of title or implied warranties of
    merchantability or fitness for a particular purpose, except for those
    warranties that are implied by and incapable of exclusion, restriction, or
    modification under the laws applicable to this Agreement.
  </p>

  <p>
    <strong>C.</strong> This disclaimer of liability applies to any damages or
    injury caused by any failure of performance, error, omission,
    interruption, deletion, defect, delay in operation or transmission,
    computer virus, communication line failure, theft or destruction, or
    unauthorized access to, alteration of, or use of records, whether arising
    from breach of contract, tort, negligence, or any other cause of action.
    The Website does not warrant that defects will be corrected or make any
    representations regarding the use or results of the use of the materials
    on this Website in terms of their correctness, accuracy, reliability, or
    otherwise. The User, and not the Website, assumes the entire cost of all
    necessary servicing, repair, or correction. Applicable law may not allow
    the exclusion of implied warranties, so the above exclusion may not apply
    to the User. The User specifically acknowledges that the Website is not
    liable for the defamatory, offensive, or illegal conduct of other Users
    or third parties, and that the risk of injury arising from such conduct
    rests entirely with the User.
  </p>

  <p>
    <strong>D.</strong> In no event shall the Website or any person or entity
    involved in creating, producing, or distributing the Website or its
    software be liable for any damages, including, without limitation,
    direct, indirect, incidental, special, consequential, or punitive damages
    arising out of the use of, or inability to use, the Website. The User
    hereby acknowledges that the provisions of this section apply to all
    content on the Website.
  </p>

  <p>
    <strong>E.</strong> In addition to the terms set forth above, neither the
    Website nor its affiliates, information providers, or content partners
    shall be liable, regardless of the cause or duration, for any errors,
    inaccuracies, omissions, or other defects in, or untimeliness or
    unauthenticity of, the information contained within the Website, or for
    any delay or interruption in the transmission thereof to the User, or for
    any claims or losses arising therefrom or occasioned thereby. None of the
    foregoing parties shall be liable for any third-party claims or losses of
    any nature, including, but not limited to, lost profits, punitive damages,
    or consequential damages. Neither the Website nor its affiliates,
    information providers, or content providers warrant or guarantee the
    timeliness, sequence, accuracy, or completeness of this information.
    Additionally, no warranties are made regarding the results obtained from
    the use of the information.
  </p>

  <p>
    <strong>Note:</strong> Registrations are strictly permitted through
    corporate email IDs only. Any registration made using a personal email ID
    shall be considered void, and no refunds will be entertained.
  </p>
</div>




</div>
    </section>

    
    </>
  )
}
