import Link from 'next/link'
import { SITE } from '@/lib/site'
import { ManageCookiesButton } from '@/components/legal/manage-cookies-button'

export type PolicySection = { id: string; title: string; body: React.ReactNode }

function P({ children }: { children: React.ReactNode }) {
  return <p className="text-pretty text-[16px] leading-relaxed text-ink/80">{children}</p>
}

function H3({ children }: { children: React.ReactNode }) {
  return <h3 className="pt-2 text-[17px] font-medium text-ink">{children}</h3>
}

function List({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 text-[16px] leading-relaxed text-ink/80">
          <span aria-hidden="true" className="mt-[11px] size-1.5 shrink-0 rounded-full bg-brand" />
          <span className="text-pretty">{item}</span>
        </li>
      ))}
    </ul>
  )
}

function Strong({ children }: { children: React.ReactNode }) {
  return <strong className="font-medium text-ink">{children}</strong>
}

function Mail() {
  return (
    <a href={`mailto:${SITE.email}`} className="font-medium text-brand underline underline-offset-4 hover:text-brand-deep">
      {SITE.email}
    </a>
  )
}

function Table({ head, rows, caption }: { head: string[]; rows: React.ReactNode[][]; caption: string }) {
  return (
    <div className="overflow-x-auto rounded-[4px] border border-line">
      <table className="w-full min-w-[640px] border-collapse text-left text-[14px] leading-relaxed">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-paper">
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="border-b border-line px-4 py-3 font-mono text-[11px] font-normal uppercase tracking-[0.12em] text-muted-foreground">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="align-top">
              {row.map((cell, j) =>
                j === 0 ? (
                  <th key={j} scope="row" className="border-b border-line px-4 py-3 font-medium text-ink last-of-type:border-b-0">
                    {cell}
                  </th>
                ) : (
                  <td key={j} className="border-b border-line px-4 py-3 text-ink/80">
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export const PRIVACY_SECTIONS: PolicySection[] = [
  {
    id: 'introduction',
    title: 'Introduction and Scope',
    body: (
      <>
        <P>
          {SITE.legalName} (&ldquo;Soinix,&rdquo; &ldquo;we,&rdquo; &ldquo;our&rdquo; or &ldquo;us&rdquo;) is a limited liability company in
          the United States. We provide marketing technology, business intelligence, client acquisition, digital marketing,
          AI automation, paid distribution, direct distribution and organic distribution services to financial services firms,
          wealth management firms, financial advisors, commercial insurance agencies and other business-to-business organizations.
        </P>
        <P>
          This Privacy Policy explains how we collect, use, disclose and protect personal information when you visit{' '}
          <Link href="/" className="font-medium text-brand underline underline-offset-4 hover:text-brand-deep">
            soinix.com
          </Link>{' '}
          (the &ldquo;Site&rdquo;), contact us, request one of our resources, receive our communications or otherwise interact with
          us in a business context. It also explains the choices and rights available to you.
        </P>
        <P>
          This policy does not apply to personal information we process on behalf of our clients under a services agreement. In
          that role we act as a service provider or processor, and the client&apos;s own privacy notice governs that information.
          It also does not apply to third-party websites or services that we link to.
        </P>
      </>
    ),
  },
  {
    id: 'information-we-collect',
    title: 'Information We Collect',
    body: (
      <>
        <P>The personal information we collect depends on how you interact with us. It may include:</P>
        <List
          items={[
            <>
              <Strong>Contact and identity details</Strong>, such as your name, first name and business email address.
            </>,
            <>
              <Strong>Professional information</Strong>, such as your firm or company name, company website, industry, areas of
              interest and how you heard about us.
            </>,
            <>
              <Strong>Communications</Strong>, including the content of messages you send us and records of our correspondence
              with you.
            </>,
            <>
              <Strong>Resource requests and preferences</Strong>, such as which guide you requested and whether you agreed to
              receive marketing emails from us.
            </>,
            <>
              <Strong>Campaign and referral information</Strong>, such as UTM campaign parameters, the referring page and the
              page on which you arrived.
            </>,
            <>
              <Strong>Device and usage information</Strong>, such as IP address, browser and device type, operating system,
              pages viewed, approximate location derived from your IP address and the date and time of your visit.
            </>,
            <>
              <Strong>Consent choices</Strong>, meaning the cookie categories you have accepted or declined and when you made
              that choice.
            </>,
          ]}
        />
        <P>
          We do not ask for, and ask that you do not submit through the Site, sensitive personal information such as Social
          Security numbers, financial account numbers, health information or government identification numbers.
        </P>
      </>
    ),
  },
  {
    id: 'how-we-collect',
    title: 'How We Collect Information',
    body: (
      <>
        <H3>Information you provide directly</H3>
        <P>
          We collect information when you complete our contact form, request a guide or other resource, schedule a conversation,
          subscribe to our communications or correspond with us by email.
        </P>
        <H3>Information collected automatically</H3>
        <P>
          When you visit the Site, our hosting infrastructure and analytics tools collect device and usage information. Where you
          have given consent, cookies and similar technologies set through Google Tag Manager also collect this information. See{' '}
          <a href="#cookies" className="font-medium text-brand underline underline-offset-4 hover:text-brand-deep">
            Cookies and Tracking Technologies
          </a>
          .
        </P>
        <H3>Information from other sources</H3>
        <P>
          We may receive professional information about businesses and their representatives from publicly available sources,
          professional networks and business data providers, as described in{' '}
          <a href="#business-intelligence" className="font-medium text-brand underline underline-offset-4 hover:text-brand-deep">
            Business Intelligence and Professional Outreach
          </a>
          .
        </P>
      </>
    ),
  },
  {
    id: 'how-we-use',
    title: 'How We Use Your Information',
    body: (
      <>
        <P>We use personal information for the following business purposes:</P>
        <List
          items={[
            'To respond to inquiries, evaluate fit and provide the information or services you request.',
            'To deliver resources you request, including by email.',
            'To send marketing communications where you have agreed to receive them or where otherwise permitted by law.',
            'To schedule and prepare for conversations with you.',
            'To operate, maintain, secure and improve the Site, including detecting and preventing spam, fraud and abuse.',
            'To understand how the Site is used and to measure the performance of our content and campaigns, subject to your cookie choices.',
            'To keep records of your consent and privacy choices.',
            'To comply with legal obligations, enforce our terms and protect our rights and the rights of others.',
          ]}
        />
      </>
    ),
  },
  {
    id: 'business-intelligence',
    title: 'Business Intelligence and Professional Outreach',
    body: (
      <>
        <P>
          Our work involves identifying and engaging businesses that may benefit from our services or our clients&apos; services.
          To do this, we may collect and use business contact information about professionals, such as name, job title, employer,
          business email address, business phone number and professional profile details. This information may come from public
          sources, professional networks and business data providers.
        </P>
        <P>
          We use this information only in a professional, business-to-business context, for example to research organizations,
          tailor relevant outreach and contact you about services related to your role. Every outreach email we send includes a
          way to opt out of further messages. You may also ask us at any time to stop contacting you or to delete your
          information by emailing <Mail />.
        </P>
      </>
    ),
  },
  {
    id: 'artificial-intelligence',
    title: 'Artificial Intelligence and Automated Technologies',
    body: (
      <>
        <P>
          We use artificial intelligence and automation tools in our operations and in delivering services. Examples include
          drafting and organizing content, summarizing research and supporting campaign workflows. Where these tools process
          personal information, we use them for the purposes described in this policy and subject to appropriate contractual
          terms with the providers.
        </P>
        <P>
          People review the outputs of these tools. We do not use automated decision-making that produces legal or similarly
          significant effects concerning you.
        </P>
      </>
    ),
  },
  {
    id: 'cookies',
    title: 'Cookies and Tracking Technologies',
    body: (
      <>
        <P>
          Cookies are small text files stored on your device. Similar technologies include pixels, tags and scripts. We use a
          cookie consent management system so you can control which non-essential technologies run on the Site.
        </P>
        <Table
          caption="Cookie categories used on the Site"
          head={['Category', 'Purpose', 'Default']}
          rows={[
            [
              'Strictly necessary',
              'Required for the Site to function and to remember your cookie choices. Includes our soinix_consent cookie. These cannot be switched off.',
              'Always active',
            ],
            [
              'Analytics',
              'Helps us understand which pages are visited and how the Site performs, through Google Analytics 4 loaded by Google Tag Manager.',
              'Off until you opt in',
            ],
            [
              'Marketing',
              'Measures and personalizes our advertising. If we enable them, this may include tags for advertising platforms such as Google Ads, Meta and LinkedIn.',
              'Off until you opt in',
            ],
          ]}
        />
        <H3>How consent works on the Site</H3>
        <List
          items={[
            <>
              On your first visit, we show a cookie banner with three options: <Strong>Reject All</Strong>,{' '}
              <Strong>Accept All</Strong> and <Strong>Manage Preferences</Strong>.
            </>,
            <>
              Until you opt in, all analytics and marketing purposes are set to &ldquo;denied,&rdquo; and Google Tag Manager is
              not loaded at all.
            </>,
            <>
              We store your choice in a first-party cookie named <Strong>soinix_consent</Strong> for{' '}
              <Strong>180 days</Strong>. After 180 days, or if we materially change our cookie categories or vendors, we will ask
              you again.
            </>,
            <>
              You can change or withdraw your consent at any time. Use the Cookie Preferences link in the footer of every page or
              the button below. When you withdraw consent, we remove the related first-party cookies that our Site can access and
              reload the page so that only the technologies you allow continue to run.
            </>,
          ]}
        />
        <P>
          Some cookies are set by third-party domains, such as an advertising platform. Our Site cannot delete those cookies. You
          can remove them through your browser settings.
        </P>
        <div className="flex flex-col gap-4 rounded-[4px] border border-line bg-paper p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[15px] leading-relaxed text-ink/80">Review or change your cookie choices for this browser.</p>
          <ManageCookiesButton variant="secondary" />
        </div>
      </>
    ),
  },
  {
    id: 'analytics',
    title: 'Analytics and Third-Party Services',
    body: (
      <>
        <P>We use the following providers to operate the Site. Each processes information under its own terms and privacy policy.</P>
        <Table
          caption="Third-party services used on the Site"
          head={['Provider', 'Purpose', 'When it runs']}
          rows={[
            ['Vercel', 'Hosting, content delivery and security of the Site, including server logs such as IP address and user agent.', 'On every visit'],
            [
              'Vercel Web Analytics',
              'Aggregated, privacy-focused page view and performance measurement. It does not use cookies.',
              'On every visit to the live Site',
            ],
            ['Google Tag Manager', 'Loads the analytics and marketing tags you have allowed.', 'Only after you opt in to Analytics or Marketing'],
            ['Google Analytics 4', 'Measures Site usage, loaded through Google Tag Manager.', 'Only after you opt in to Analytics'],
            ['Resend', 'Sends emails, such as resource deliveries and responses to inquiries, and manages our email contact list.', 'When you submit a form'],
            ['Google Drive', 'Hosts downloadable resources. Google receives your request when you download a file.', 'When you download a resource'],
            ['Calendly', 'Schedules conversations with our team.', 'When you choose to book a time'],
          ]}
        />
      </>
    ),
  },
  {
    id: 'advertising',
    title: 'Advertising and Marketing Communications',
    body: (
      <>
        <H3>Advertising</H3>
        <P>
          We may advertise our services on platforms such as Google, YouTube, Meta and LinkedIn. Where you have opted in to
          Marketing cookies, these platforms may use cookies and similar technologies to measure our campaigns and to show you
          relevant ads. If you have not opted in, we do not load these tags on the Site.
        </P>
        <H3>Email communications</H3>
        <P>
          When you request a resource, you can choose whether to receive our marketing emails. You can unsubscribe at any time
          using the link in any marketing email or by contacting us at <Mail />. We may still send you messages related to a
          request you made, such as the resource you asked for.
        </P>
      </>
    ),
  },
  {
    id: 'sharing',
    title: 'Information Sharing and Disclosure',
    body: (
      <>
        <P>We disclose personal information only as described below:</P>
        <List
          items={[
            <>
              <Strong>Service providers</Strong> that perform services for us, such as hosting, email delivery, analytics,
              scheduling and file hosting, under terms that restrict how they may use the information.
            </>,
            <>
              <Strong>Advertising partners</Strong>, only when you have opted in to Marketing cookies.
            </>,
            <>
              <Strong>Professional advisors</Strong>, such as lawyers and accountants, under duties of confidentiality.
            </>,
            <>
              <Strong>Legal and safety</Strong>, when we believe disclosure is required by law or legal process, or is necessary to
              protect our rights, users or the public.
            </>,
            <>
              <Strong>Business transfers</Strong>, in connection with a merger, acquisition, financing or sale of all or part of
              our business. The information would remain subject to this policy or a notice providing equivalent protection.
            </>,
            <>
              <Strong>With your direction or consent</Strong>, in other cases you request or agree to.
            </>,
          ]}
        />
      </>
    ),
  },
  {
    id: 'sale-and-sharing',
    title: 'Sale and Sharing of Personal Information',
    body: (
      <>
        <P>
          We do not sell personal information for money. We do not knowingly sell or share the personal information of consumers
          under 16 years of age.
        </P>
        <P>
          Under some state laws, letting advertising partners collect information through cookies for cross-context behavioral
          or targeted advertising may be a &ldquo;sale&rdquo; or &ldquo;sharing&rdquo; of personal information. On our Site,
          this only happens if you opt in to Marketing cookies. To opt out, select Reject All or turn off Marketing in Cookie
          Preferences. Your choice applies to the browser and device you are using.
        </P>
        <div>
          <ManageCookiesButton variant="secondary" />
        </div>
      </>
    ),
  },
  {
    id: 'security',
    title: 'Data Security and Confidentiality',
    body: (
      <>
        <P>
          We use reasonable administrative, technical and physical safeguards designed to protect personal information. These
          include encrypted connections (HTTPS) for the Site, access controls and working with service providers that maintain
          their own security programs.
        </P>
        <P>
          No method of transmission or storage is completely secure. We cannot guarantee absolute security. If you believe your
          interaction with us is no longer secure, contact us at <Mail />.
        </P>
      </>
    ),
  },
  {
    id: 'retention',
    title: 'Data Retention',
    body: (
      <>
        <P>
          We keep personal information only for as long as reasonably necessary for the purposes described in this policy. We
          decide how long to keep information based on:
        </P>
        <List
          items={[
            'The nature of our relationship with you, such as an open inquiry, an active client engagement or an email subscription.',
            'Whether you have asked us to delete your information or to stop contacting you.',
            'Our legal, tax, accounting and regulatory obligations.',
            'The need to resolve disputes, enforce agreements and maintain security.',
          ]}
        />
        <P>
          Your cookie consent choice is stored in your browser for 180 days. When information is no longer needed, we delete it
          or de-identify it.
        </P>
      </>
    ),
  },
  {
    id: 'your-rights',
    title: 'Your Privacy Rights and Choices',
    body: (
      <>
        <P>Depending on where you live, you may have some or all of the following rights:</P>
        <List
          items={[
            <>
              <Strong>Know and access</Strong> the personal information we have collected about you, and receive a portable copy.
            </>,
            <>
              <Strong>Correct</Strong> inaccurate personal information.
            </>,
            <>
              <Strong>Delete</Strong> personal information we collected from or about you, subject to legal exceptions.
            </>,
            <>
              <Strong>Opt out</Strong> of the sale or sharing of personal information, targeted advertising and certain profiling.
            </>,
            <>
              <Strong>Limit</Strong> the use of sensitive personal information, where applicable.
            </>,
            <>
              <Strong>Not be discriminated against</Strong> for exercising your rights.
            </>,
          ]}
        />
        <H3>How to make a request</H3>
        <P>
          Email us at <Mail /> with the subject line &ldquo;Privacy Request.&rdquo; Tell us which right you want to exercise. We
          will verify your request using information we already hold, such as your email address. We may ask for more information
          if needed. We respond within the time required by applicable law, generally 45 days, extendable where the law allows.
        </P>
        <H3>Authorized agents</H3>
        <P>
          You may use an authorized agent to make a request on your behalf. We may require proof of the agent&apos;s authority and
          may ask you to verify your identity directly with us.
        </P>
        <H3>Appeals</H3>
        <P>
          If we decline your request, you may appeal by replying to our decision or emailing <Mail /> with the subject line
          &ldquo;Privacy Appeal.&rdquo; If we deny your appeal, you may contact your state attorney general.
        </P>
      </>
    ),
  },
  {
    id: 'state-disclosures',
    title: 'Additional Disclosures for U.S. State Residents, including California',
    body: (
      <>
        <P>
          This section supplements this policy for residents of California and other states with comprehensive privacy laws,
          including the California Consumer Privacy Act as amended by the California Privacy Rights Act (CCPA). In the preceding
          12 months, we have collected the following categories of personal information:
        </P>
        <Table
          caption="Categories of personal information collected"
          head={['Category', 'Examples', 'Disclosed for a business purpose to', 'Sold or shared']}
          rows={[
            ['Identifiers', 'Name, email address, IP address, online identifiers', 'Service providers', 'Online identifiers only if you opt in to Marketing'],
            ['Customer records (Cal. Civ. Code 1798.80(e))', 'Name, email address, business phone number', 'Service providers', 'No'],
            ['Professional or employment information', 'Firm, job title, industry, company website', 'Service providers', 'No'],
            ['Internet or network activity', 'Pages viewed, referrer, campaign parameters, interactions with the Site', 'Service providers', 'Only if you opt in to Marketing'],
            ['Approximate geolocation', 'City or region derived from IP address', 'Service providers', 'Only if you opt in to Marketing'],
            ['Inferences', 'Interests based on resources requested and pages visited', 'Service providers', 'No'],
          ]}
        />
        <P>
          We do not collect sensitive personal information for the purpose of inferring characteristics about you. We collect
          these categories from the sources described in{' '}
          <a href="#how-we-collect" className="font-medium text-brand underline underline-offset-4 hover:text-brand-deep">
            How We Collect Information
          </a>{' '}
          and use them for the purposes described in{' '}
          <a href="#how-we-use" className="font-medium text-brand underline underline-offset-4 hover:text-brand-deep">
            How We Use Your Information
          </a>
          . Retention criteria are described in{' '}
          <a href="#retention" className="font-medium text-brand underline underline-offset-4 hover:text-brand-deep">
            Data Retention
          </a>
          .
        </P>
        <P>
          Residents of other states, including Colorado, Connecticut, Oregon, Texas, Utah and Virginia, may exercise the rights
          those laws provide using the process in{' '}
          <a href="#your-rights" className="font-medium text-brand underline underline-offset-4 hover:text-brand-deep">
            Your Privacy Rights and Choices
          </a>
          . California residents may also request information about disclosures for direct marketing purposes under California
          Civil Code Section 1798.83.
        </P>
      </>
    ),
  },
  {
    id: 'global-privacy-control',
    title: 'Global Privacy Control and Browser Tracking Signals',
    body: (
      <>
        <P>
          Global Privacy Control (GPC) is a browser setting that tells websites you want to opt out of the sale or sharing of
          your personal information. Analytics and marketing technologies on our Site are off by default and run only after you
          opt in. You can also opt out at any time by selecting Reject All or turning off Marketing in Cookie Preferences, or by
          contacting us at <Mail />.
        </P>
        <P>
          Some browsers offer a &ldquo;Do Not Track&rdquo; setting. There is no common industry standard for responding to Do Not
          Track signals, and our Site does not currently respond to them.
        </P>
      </>
    ),
  },
  {
    id: 'international',
    title: 'International Data Processing',
    body: (
      <P>
        We are based in the United States and the Site is intended for visitors in the United States. Our service providers may
        process information in the United States and other countries, which may have data protection laws different from those
        where you live. By using the Site, you understand that your information may be processed in the United States.
      </P>
    ),
  },
  {
    id: 'children',
    title: "Children's Privacy",
    body: (
      <P>
        The Site and our services are intended for businesses and professionals. They are not directed to children under 16. We do
        not knowingly collect personal information from children under 16. If you believe a child has provided us with personal
        information, contact us at <Mail /> and we will delete it.
      </P>
    ),
  },
  {
    id: 'third-party-links',
    title: 'Third-Party Links',
    body: (
      <P>
        The Site may link to third-party websites, tools and resources, including open-source repositories and scheduling pages.
        We do not control these third parties and are not responsible for their privacy practices. We encourage you to review
        their privacy policies.
      </P>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to This Privacy Policy',
    body: (
      <P>
        We may update this Privacy Policy from time to time. When we do, we will revise the &ldquo;Last updated&rdquo; date at the
        top of this page. If we make material changes, we will provide additional notice where required by law. For example, we
        may ask for your cookie consent again when we add a new category or vendor.
      </P>
    ),
  },
  {
    id: 'contact',
    title: 'Contact Information',
    body: (
      <>
        <P>If you have questions about this Privacy Policy or want to exercise your privacy rights, contact us:</P>
        <div className="flex flex-col gap-1 rounded-[4px] border border-line bg-paper p-5 text-[15px] leading-relaxed">
          <p className="font-medium text-ink">{SITE.legalName}</p>
          <p className="text-ink/80">United States of America</p>
          <p className="text-ink/80">
            Email: <Mail />
          </p>
          <p className="text-ink/80">
            Website:{' '}
            <a href={SITE.url} className="font-medium text-brand underline underline-offset-4 hover:text-brand-deep">
              soinix.com
            </a>
          </p>
        </div>
      </>
    ),
  },
]
