import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'
import { CustomCursor } from '../components/CustomCursor'
import { GrainOverlay } from '../components/GrainOverlay'
import { Vignette } from '../components/Vignette'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useNavbarScroll } from '../hooks/useNavbarScroll'

const listClassName = 'list-disc pl-6 space-y-1'
const linkClassName = 'text-gold underline hover:text-purpleLight transition-colors'

const TOC_ITEMS = [
  { id: 'introduction', label: '1. Introduction' },
  { id: 'information-we-collect', label: '2. Information We Collect' },
  { id: 'cookies', label: '5. Cookies' },
  { id: 'third-party-services', label: '6. GA4 & AdSense' },
  { id: 'children', label: "7. Children's Privacy" },
  { id: 'rights', label: '9. Privacy Rights' },
  { id: 'data-erasure', label: '10. Data Erasure' },
  { id: 'contact-info', label: '14. Contact' },
]

const RELATED_LINKS = [
  { label: 'Terms of Service', to: '/terms/' },
  { label: 'Content Guidelines', to: '/guidelines/' },
  { label: 'FAQ', to: '/faq/' },
  { label: 'About Meme Capsule', to: '/about/' },
]

export default function Privacy() {
  useScrollReveal()
  const { isHidden, isStuck } = useNavbarScroll()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen bg-bg flex flex-col relative">
      <CustomCursor />
      <GrainOverlay />
      <Vignette />
      <Navbar isHidden={isHidden} isStuck={isStuck} />
      <main id="main-content" role="main" className="flex-1 max-w-3xl mx-auto px-4 py-32 w-full">
        <h1 className="font-anton text-5xl text-purple uppercase mb-8 border-b-4 border-purple pb-4">Privacy Policy</h1>
        <div className="font-oswald text-text text-base leading-relaxed space-y-8">
          <div className="space-y-2 text-muted text-sm uppercase tracking-widest">
            <p>Version: 3.5</p>
            <p>Effective Date: <time dateTime="2026-09-25">25 September 2026</time></p>
            <p>Last Updated: <time dateTime="2026-10-13">13 October 2026</time></p>
            <p>Website: https://memecapsule.wtf</p>
            <p>Website Operator: Meme Capsule</p>
            <p>Privacy / Grievance Email: <a href="mailto:support@memecapsule.wtf" className={linkClassName}>support@memecapsule.wtf</a></p>
            <p>Designation: Grievance Officer</p>
          </div>

          <nav aria-label="Privacy policy sections" className="border-2 border-purple/60 bg-surface p-4">
            <p className="font-anton text-sm uppercase tracking-wider text-gold mb-3">Quick Jump</p>
            <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
              {TOC_ITEMS.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="text-purpleLight hover:text-gold transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <section id="introduction" className="space-y-4 scroll-mt-24">
            <h2 className="font-anton text-2xl text-gold uppercase mb-4">1. Introduction</h2>
            <p>Welcome to Meme Capsule.</p>
            <p>This Privacy Policy explains how Meme Capsule (&quot;Meme Capsule&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;), as the operator of memecapsule.wtf (the &quot;Website&quot;), collects, uses, and processes personal data when you visit or interact with the Website.</p>
            <p>This Privacy Policy applies only to the Website.</p>
            <p>The Meme Capsule mobile application is a separate product and is not governed by this Privacy Policy. The mobile application may have separate privacy practices and notices.</p>
            <p>This Privacy Policy is focused on the Website&apos;s operations in India and is intended to operate consistently with applicable Indian privacy and data-protection law, including the Digital Personal Data Protection Act, 2023 (&quot;DPDP Act&quot;), the Digital Personal Data Protection Rules, 2025 (&quot;DPDP Rules&quot;), and other applicable Indian law, to the extent applicable and in force from time to time.</p>
          </section>

          <section id="information-we-collect" className="space-y-4 scroll-mt-24">
            <h2 className="font-anton text-2xl text-gold uppercase mb-4">2. Information We Collect</h2>
            <p>We seek to collect only information reasonably necessary for operating the Website, responding to enquiries, and understanding Website usage.</p>
            <h3 className="font-anton text-xl text-gold uppercase">2.1 Contact Form</h3>
            <p>When you use the Website&apos;s contact form, we collect:</p>
            <ul className={listClassName}>
              <li>your name;</li>
              <li>your email address; and</li>
              <li>the message you choose to submit.</li>
            </ul>
            <p>The message field allows you to provide information of your choosing.</p>
            <p>Please do not voluntarily submit unnecessary sensitive or confidential information through the contact form, including passwords, payment information, government identification numbers, authentication credentials, or other information that is not necessary for your enquiry.</p>
            <h3 className="font-anton text-xl text-gold uppercase">2.2 Website Analytics</h3>
            <p>The Website collects technical and usage information that does not directly identify you by name or contact details through Google Analytics 4 (GA4).</p>
            <p>This may include:</p>
            <ul className={listClassName}>
              <li>browser type;</li>
              <li>operating system;</li>
              <li>approximate, non-identifying location information;</li>
              <li>referring URL;</li>
              <li>pages viewed;</li>
              <li>page interactions;</li>
              <li>general Website usage information; and</li>
              <li>related technical analytics information.</li>
            </ul>
            <p>Google Analytics is configured for website analytics and is not used by Meme Capsule for advertising or remarketing.</p>
          </section>

          <section className="space-y-4">
            <h2 className="font-anton text-2xl text-gold uppercase mb-4">3. How We Use Personal Data</h2>
            <p>We use personal data for purposes connected with operating and improving the Website, including:</p>
            <ul className={listClassName}>
              <li>providing and maintaining the Website;</li>
              <li>understanding how visitors use the Website;</li>
              <li>improving Website content, functionality, and performance;</li>
              <li>responding to enquiries submitted through the contact form;</li>
              <li>communicating with individuals regarding their enquiries;</li>
              <li>understanding general Website traffic and usage;</li>
              <li>detecting or addressing misuse, abuse, or technical issues; and</li>
              <li>complying with applicable law or responding to lawful requests.</li>
            </ul>
            <p>We do not use contact-form information merely because it has been provided to us for unrelated purposes.</p>
          </section>

          <section className="space-y-4">
            <h2 className="font-anton text-2xl text-gold uppercase mb-4">4. Contact Form and Consent</h2>
            <p>The Website&apos;s contact form collects only your name, email address, and message.</p>
            <p>Before submitting the form, you will be presented with a consent checkbox linked to this Privacy Policy.</p>
            <p>The checkbox will state:</p>
            <p>&quot;I have read the Privacy Policy and consent to the processing of my personal data for the purpose of responding to my enquiry.&quot;</p>
            <p>The checkbox will be unchecked by default and will require an affirmative action before the form can be submitted.</p>
            <p>The consent is limited to receiving, reviewing, understanding, and responding to your enquiry. It does not constitute consent to unrelated processing, advertising, behavioural profiling, marketing communications, or future uses unrelated to your enquiry.</p>
            <p>Where applicable law provides a right to withdraw consent, you may contact Meme Capsule at <a href="mailto:support@memecapsule.wtf" className={linkClassName}>support@memecapsule.wtf</a>.</p>
            <p>Withdrawal of consent does not affect the lawfulness of processing carried out before withdrawal.</p>
            <p>Meme Capsule will maintain an appropriate record of consent where required or reasonably necessary to demonstrate that consent was obtained.</p>
            <p>The contact-form consent mechanism does not replace any separate consent or verification requirement that may apply to children&apos;s personal data.</p>
          </section>

          <section id="cookies" className="space-y-4 scroll-mt-24">
            <h2 className="font-anton text-2xl text-gold uppercase mb-4">5. Cookies and Similar Technologies</h2>
            <p>The Website uses cookies and similar technologies, including cookies associated with Google Analytics and third-party advertising networks such as Google AdSense.</p>
            <p>Cookies may be used for:</p>
            <ul className={listClassName}>
              <li>essential Website functionality;</li>
              <li>security and technical operation;</li>
              <li>analytics and understanding Website usage; and</li>
              <li>delivering, measuring, and reporting third-party advertisements.</li>
            </ul>
            <p>Google Analytics cookies are used for analytics purposes and are not used by Meme Capsule for proprietary behavioral remarketing.</p>
            <p>Where a consent mechanism is required for non-essential cookies under applicable law, Meme Capsule will obtain the required consent before activating those cookies and will provide an appropriate means of declining or withdrawing such consent.</p>
            <p>The Website&apos;s actual cookie configuration may change as its technical implementation changes. This Privacy Policy will be updated where a material change affects the purposes or manner of cookie-based processing.</p>
          </section>

          <section id="third-party-services" className="space-y-4 scroll-mt-24">
            <h2 className="font-anton text-2xl text-gold uppercase mb-4">6. Third-Party Services, Analytics &amp; Advertising</h2>
            <h3 className="font-anton text-xl text-gold uppercase">6.1 Google Analytics (GA4)</h3>
            <p>Meme Capsule uses Google Analytics 4 (GA4) provided by Google to understand how visitors use the Website.</p>
            <p>The Website collects technical and usage information that does not directly identify you by name or contact details through GA4, including browser type, operating system, approximate non-identifying location, referring URL, and page interactions.</p>
            <p>GA4 uses IP information at collection for purposes such as determining approximate geographic information and routing data, but Google states that IP addresses are discarded before the data is logged or stored by Google Analytics. Meme Capsule does not implement a separate custom IP-address collection or tracking system through the Website&apos;s GA4 implementation.</p>
            <p>The Website&apos;s GA4 user-level and event-level analytics data is configured to the standard 2-month retention period.</p>

            <h3 className="font-anton text-xl text-gold uppercase pt-2">6.2 Third-Party Advertising &amp; Google AdSense Disclosures</h3>
            <p>The Website displays third-party advertisements served by Google AdSense.</p>
            <p>In accordance with Google AdSense program policies, we provide the following required disclosures:</p>
            <ul className={listClassName}>
              <li>Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to this Website or other websites on the Internet.</li>
              <li>Google&apos;s use of advertising cookies enables it and its partners to serve ads to users based on their visits to this Website and/or other sites on the Internet.</li>
              <li>Users may opt out of personalised advertising by visiting Google&apos;s <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-gold underline">Ads Settings</a>.</li>
              <li>Alternatively, users may opt out of a third-party vendor&apos;s use of cookies for personalised advertising by visiting <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-gold underline">www.aboutads.info</a>.</li>
            </ul>

            <h3 className="font-anton text-xl text-gold uppercase pt-2">6.3 Processing Outside India</h3>
            <p>Google Analytics and Google AdSense are operated by Google and may process information using infrastructure located outside India in accordance with Google&apos;s applicable data-processing practices and applicable law.</p>
            <p>Meme Capsule does not independently determine the geographic location of Google&apos;s infrastructure used to process the analytics or advertising information.</p>
          </section>

          <section id="children" className="space-y-4 scroll-mt-24">
            <h2 className="font-anton text-2xl text-gold uppercase mb-4">7. Children&apos;s Privacy</h2>
            <p>The Website is accessible to users of all ages. Meme Capsule does not impose an 18+ restriction on access to the Website.</p>
            <p>We recognise that children may access the Website and may potentially use the contact form or be exposed to Website analytics.</p>
            <p>We do not intentionally request unnecessary personal data from children.</p>
            <p>Where applicable Indian law requires specific safeguards for processing personal data relating to children, Meme Capsule will implement those safeguards.</p>
            <p>In particular, where verifiable parental or lawful-guardian consent is required, Meme Capsule will use a separate verification mechanism rather than relying solely on a child&apos;s completion of the ordinary contact-form consent checkbox.</p>
            <h3 className="font-anton text-xl text-gold uppercase">Website-specific verification mechanism</h3>
            <p>Meme Capsule will implement a Website-specific verification mechanism designed to satisfy the applicable verifiable parental-consent requirements under Indian law, including the requirements applicable under the DPDP Act and DPDP Rules when those provisions are in force.</p>
            <p>The mechanism will be implemented using appropriate technical and organisational measures and will maintain an appropriate audit record of the verification and consent process.</p>
            <p>The mechanism will be adapted as necessary to reflect the verification requirements applicable under Indian law at the time it is used.</p>
            <p>Meme Capsule will not knowingly process a child&apos;s personal data in a manner prohibited by applicable Indian law.</p>
            <p>If Meme Capsule becomes aware that a child&apos;s personal data has been processed without a legally required parental or lawful-guardian consent, Meme Capsule will take appropriate steps to stop the relevant processing and delete the affected personal data where required by applicable law.</p>
            <p>The Website&apos;s analytics configuration will also be reviewed and adjusted as necessary to address requirements applicable to children&apos;s personal data.</p>
          </section>

          <section className="space-y-4">
            <h2 className="font-anton text-2xl text-gold uppercase mb-4">8. Sharing and Disclosure</h2>
            <p>Meme Capsule does not indiscriminately disclose personal data.</p>
            <p>Personal data may be disclosed where reasonably necessary:</p>
            <ul className={listClassName}>
              <li>to operate the Website;</li>
              <li>to use Google Analytics;</li>
              <li>to respond to lawful legal or governmental requests;</li>
              <li>to comply with applicable law;</li>
              <li>to investigate suspected unlawful activity or misuse; or</li>
              <li>to protect the Website, its users, or the rights and safety of others.</li>
            </ul>
            <p>For Website analytics, information is processed by Google through Google Analytics as described in Section 6.</p>
            <p>Meme Capsule does not sell personal data for monetary consideration.</p>
            <p>Meme Capsule does not intentionally use contact-form information for unrelated purposes or add individuals to promotional mailing lists solely because they submitted an enquiry.</p>
          </section>

          <section id="rights" className="space-y-4 scroll-mt-24">
            <h2 className="font-anton text-2xl text-gold uppercase mb-4">9. Privacy Rights and Grievances</h2>
            <p>Subject to applicable Indian law and the provisions in force at the relevant time, individuals may have rights concerning their personal data.</p>
            <p>These may include:</p>
            <ul className={listClassName}>
              <li>access to information concerning the processing of personal data;</li>
              <li>correction or updating of inaccurate or incomplete personal data;</li>
              <li>erasure of personal data where applicable;</li>
              <li>withdrawal of consent, where processing is based on consent;</li>
              <li>grievance redressal concerning the processing of personal data; and</li>
              <li>nomination, where and when the applicable law provides such a right.</li>
            </ul>
            <p>The scope and availability of these rights may depend on the applicable law and the provisions in force at the relevant time.</p>
            <p>To submit a privacy request, withdraw consent where applicable, or raise a privacy-related grievance, contact the Privacy / Grievance Email provided at the end of this Privacy Policy.</p>
            <p>Meme Capsule will process valid requests in accordance with applicable Indian law.</p>
            <p>We may request reasonable information necessary to understand and, where appropriate, verify a request before taking action.</p>
            <h3 className="font-anton text-xl text-gold uppercase">Grievance Officer</h3>
            <p>Designation: Grievance Officer</p>
            <p>Email: <a href="mailto:support@memecapsule.wtf" className={linkClassName}>support@memecapsule.wtf</a></p>
          </section>

          <section id="data-erasure" className="space-y-4 scroll-mt-24">
            <h2 className="font-anton text-2xl text-gold uppercase mb-4">10. Deletion and Privacy Requests (In-App Self-Serve Erasure)</h2>
            <p>Meme Capsule respects user privacy and self-determination over data. The Meme Capsule Android application (<span className="text-gold font-mono">com.meme.capsule</span>) includes built-in, granular self-serve data erasure controls directly within the app under <strong>Settings → Data &amp; History Erasure</strong>.</p>
            <p>Users can execute self-serve data deletion at any time without submitting an external request:</p>
            <ul className={listClassName}>
              <li><strong>Delete All App History &amp; Data:</strong> A 2-step confirmation full local storage wipe that deletes all saved memes, viewed counters, streaks, and custom mood boards, restoring the app to its fresh installation state.</li>
              <li><strong>Clear Past Viewing History &amp; Stats:</strong> Resets all viewed drop counters, streak tracking, and the rolling seen-meme cache while preserving your Meme Vault and custom Mood Boards.</li>
              <li><strong>Empty Vault &amp; Mood Boards:</strong> Clears all locally saved favorite memes and custom mood boards in one action.</li>
              <li><strong>Unblock Reported Memes:</strong> Restores locally hidden or reported meme IDs to the drop pool.</li>
            </ul>
            <p>Because Meme Capsule does not require user accounts, logins, passwords, phone numbers, or cloud user profiles, executing these controls permanently expunges data directly on your device with zero residual cloud trace.</p>
            <p>For any privacy-related enquiries, manual assistance, or data deletion verification, users may contact us at <a href="mailto:support@memecapsule.wtf" className={linkClassName}>support@memecapsule.wtf</a>.</p>
          </section>

          <section className="space-y-4">
            <h2 className="font-anton text-2xl text-gold uppercase mb-4">11. Third-Party Websites</h2>
            <p>The Website may contain links to third-party websites or services.</p>
            <p>Those third parties operate independently from Meme Capsule and may have their own privacy policies, terms, cookies, and data-processing practices.</p>
            <p>This Privacy Policy does not govern information that you provide directly to those third parties.</p>
            <p>We encourage you to review the privacy information applicable to third-party websites before providing them with personal data.</p>
          </section>

          <section className="space-y-4">
            <h2 className="font-anton text-2xl text-gold uppercase mb-4">12. Indian Legal Framework</h2>
            <p>This Privacy Policy is intended to describe the Website&apos;s processing of personal data under applicable Indian law.</p>
            <p>The relevant legal framework includes the Information Technology Act, 2000, applicable rules and regulations made under it where relevant, and the Digital Personal Data Protection Act, 2023 and Digital Personal Data Protection Rules, 2025, to the extent applicable and in force.</p>
            <p>The DPDP Act and DPDP Rules have a phased commencement structure. Accordingly, provisions that are not yet in force are not represented by this Privacy Policy as though they were already operative.</p>
            <p>Meme Capsule will update its privacy practices and this Privacy Policy as additional provisions become applicable or as the Website&apos;s processing activities materially change.</p>
            <p>Nothing in this Privacy Policy is intended to exclude or restrict any right or obligation that cannot lawfully be excluded or restricted under Indian law.</p>
          </section>

          <section className="space-y-4">
            <h2 className="font-anton text-2xl text-gold uppercase mb-4">13. Changes to Our Privacy Policy</h2>
            <p>The Website and its privacy practices may change over time.</p>
            <p>Meme Capsule may make routine updates to this Privacy Policy to reflect changes in the Website, corrections, administrative changes, or changes in applicable law.</p>
            <p>If Meme Capsule introduces a new purpose for processing personal data, materially changes an existing processing purpose, introduces a new category of personal data, or otherwise makes a change for which fresh notice or consent is required under applicable law, Meme Capsule will provide the required notice and obtain fresh consent where required.</p>
            <p>A change to this Privacy Policy alone will not be treated as consent to a materially different purpose where applicable law requires separate consent.</p>
            <p>The latest version will be published on the Website with the revised &quot;Last Updated&quot; date.</p>
          </section>

          <section id="contact-info" className="space-y-4 scroll-mt-24">
            <h2 className="font-anton text-2xl text-gold uppercase mb-4">14. Contact Information</h2>
            <p>For questions concerning this Privacy Policy, personal-data processing, consent, privacy rights, or privacy grievances:</p>
            <p>Meme Capsule</p>
            <p>Website: https://memecapsule.wtf</p>
            <p>Privacy / Grievance Email: <a href="mailto:support@memecapsule.wtf" className={linkClassName}>support@memecapsule.wtf</a></p>
            <p>Designation: Grievance Officer</p>
            <p>This email may be used for:</p>
            <ul className={listClassName}>
              <li>privacy questions;</li>
              <li>requests concerning personal data;</li>
              <li>withdrawal of consent where applicable;</li>
              <li>children&apos;s privacy concerns; and</li>
              <li>privacy grievances.</li>
            </ul>
          </section>

          <section className="border-t-2 border-purple/40 pt-8 space-y-4">
            <h2 className="font-anton text-xl text-gold uppercase">Related Policies &amp; Pages</h2>
            <div className="flex flex-wrap gap-3">
              {RELATED_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="inline-flex items-center gap-1.5 border border-purple/60 bg-surface px-3 py-1.5 text-sm uppercase tracking-wider text-purpleLight hover:border-gold hover:text-gold transition-colors"
                  data-cursor
                >
                  {item.label}
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              ))}
            </div>
            <div className="pt-4">
              <Link
                to="/"
                className="font-oswald font-semibold uppercase text-purple hover:text-gold transition-colors inline-flex items-center gap-2 tracking-wider"
                data-cursor
              >
                <ArrowLeft size={18} aria-hidden="true" />
                Back to Home
              </Link>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}
