import { Link } from 'react-router-dom'
import LegalPage, { type LegalSection } from '../components/LegalPage'

const linkClass =
  'text-foreground underline decoration-line-strong underline-offset-4 hover:decoration-accent rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent'

const SECTIONS: LegalSection[] = [
  {
    id: 'agreement',
    number: '01',
    title: 'Agreement to these terms',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'These Terms & Conditions (“Terms”) govern your use of the Market Blueprints website, educational content, courses, mentorship, and mobile application (together, the “Services”).',
          <>
            By accessing the Services, submitting an enquiry, registering for a course, creating an
            account, or making a payment, you agree to these Terms, our{' '}
            <Link to="/privacy-policy" className={linkClass}>
              Privacy Policy
            </Link>
            , and our{' '}
            <Link to="/risk-disclaimer" className={linkClass}>
              Risk Disclaimer
            </Link>
            . If you do not agree, do not use the Services.
          </>,
        ],
      },
    ],
  },
  {
    id: 'about',
    number: '02',
    title: 'About Market Blueprints',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'Market Blueprints provides trading education, learning programmes, and mentorship related to Gold and Cryptocurrency markets. The focus is on knowledge, process, risk management, and disciplined decision-making.',
          'We are not a broker, exchange, investment adviser, portfolio manager, research analyst, or signal service. We do not execute trades or hold client funds.',
        ],
      },
    ],
  },
  {
    id: 'nature-of-services',
    number: '03',
    title: 'Nature of services',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'Depending on the programme or content you use, the Services may include:',
        ],
      },
      {
        type: 'list',
        items: [
          'Trading education.',
          'Live educational sessions, including the live classes used to teach the Basic to Advance course.',
          'Free recorded educational videos published on the Market Blueprints YouTube channel.',
          'Mentorship connected with our learning programmes.',
          'Market analysis for educational purposes.',
        ],
      },
      {
        type: 'paragraphs',
        children: [
          'Free educational content, including YouTube videos, may change or be removed at any time. We may update, add, or retire course content as the curriculum develops.',
        ],
      },
    ],
  },
  {
    id: 'education-only',
    number: '04',
    title: 'Educational disclaimer',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'All content provided by Market Blueprints — including the website, courses, live sessions, mentorship, YouTube videos, and any other educational material — is provided for educational and informational purposes.',
          'Market Blueprints is not providing personalised investment or financial advisory services. We do not know your financial situation, objectives, or risk tolerance.',
          'Nothing on the website, in a course, in a live session, or in any other Market Blueprints material should be interpreted as a recommendation to buy, sell, or hold any financial instrument.',
          'Students are responsible for their own trading and investment decisions.',
          <>
            Please also read the{' '}
            <Link to="/risk-disclaimer" className={linkClass}>
              Risk Disclaimer
            </Link>{' '}
            before you act on anything you learn.
          </>,
        ],
      },
    ],
  },
  {
    id: 'risk',
    number: '05',
    title: 'Trading and financial risk disclaimer',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'Trading Gold, Cryptocurrency, and other financial instruments involves substantial financial risk. Losses, including the loss of the entire trading capital, are possible.',
          'Past performance does not guarantee future results. Educational examples and market analysis do not guarantee profits.',
          'Market Blueprints does not promise fixed returns, profits, or trading success. No course, strategy, educator, or system can guarantee a financial outcome.',
          'Users should understand the risks before participating in financial markets. Only trade with money you can afford to lose. If you are unsure whether trading is appropriate for you, seek advice from a licensed professional.',
        ],
      },
    ],
  },
  {
    id: 'eligibility',
    number: '06',
    title: 'Eligibility',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'You must be at least 18 years old and able to enter a binding contract to create an account, register for a course, or use paid features. By using the Services, you confirm that you meet this requirement.',
        ],
      },
    ],
  },
  {
    id: 'registration-payments',
    number: '07',
    title: 'Course registration and payments',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'To enrol in a programme, open the course page on this website and complete the purchase details, or contact us through the Contact section. We will communicate the applicable programme details, pricing, and payment conditions before purchase.',
          'Where a payment is required, it is processed through an authorised third-party payment provider. Market Blueprints does not store full card numbers.',
          'Enrolment is considered confirmed when Market Blueprints confirms your place in the programme. Access to paid course material is granted according to the payment and access conditions communicated for that programme before purchase.',
          'The applicable pricing and payment conditions for a programme will be communicated before purchase. This website does not add unpublished fees on top of those communicated conditions.',
        ],
      },
    ],
  },
  {
    id: 'cancellation-refunds',
    number: '08',
    title: 'Cancellation and refund policy',
    blocks: [
      {
        type: 'callout',
        tone: 'gold',
        title: 'Policy pending business approval',
        body: 'Market Blueprints has not yet published a defined cancellation or refund schedule. The terms below describe the current position until an approved policy is added to this page.',
      },
      {
        type: 'paragraphs',
        children: [
          'Cancellation requests should be sent through the Contact section on this website, or through the support channel used for your enrolment. Please include your name, the programme, and the reason for the request.',
          'Refund eligibility has not yet been defined as a published business policy. Until an approved refund policy is published on this page, any refund will be considered only where it was expressly offered at the time of purchase, or where a refund is required by applicable law.',
          'If a refund is approved, it will be processed through the original payment method where practicable, or by another method we confirm with you. Processing times depend on the payment provider.',
          'Non-refundable services, cooling-off periods, and other exceptions have not yet been defined. They will be stated here, and communicated before purchase, once the business policy is approved.',
          'Nothing in this section limits any cancellation or refund right that cannot be limited under applicable law.',
        ],
      },
    ],
  },
  {
    id: 'ip',
    number: '09',
    title: 'Intellectual property',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'Course materials, videos, presentations, strategies, documents, website content, branding, and other educational resources belong to Market Blueprints or their respective rights holders. These Terms do not transfer any ownership to you. All rights not expressly granted are reserved.',
          'We grant you a personal, limited, non-exclusive, non-transferable licence to use the content for your own learning.',
        ],
      },
      {
        type: 'paragraphs',
        children: ['You must not:'],
      },
      {
        type: 'list',
        items: [
          'Reproduce paid educational material without permission.',
          'Redistribute course recordings.',
          'Share paid course access.',
          'Resell or commercially exploit proprietary materials.',
          'Claim Market Blueprints’ educational material as your own.',
        ],
      },
    ],
  },
  {
    id: 'account',
    number: '10',
    title: 'Account and access responsibilities',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'Where registration or an account is required, you must provide accurate registration information and keep it up to date.',
        ],
      },
      {
        type: 'list',
        items: [
          'Account credentials, including any login details and mPin, must remain confidential.',
          'Course access must not be shared with unauthorised individuals.',
          'You are responsible for activity that happens under your account.',
          'Tell us if you believe someone has used your account or course access without permission.',
          'Market Blueprints may restrict access for violations of applicable terms, subject to applicable law.',
          <>
            You may delete your mobile app account at any time from Profile by tapping Delete
            Account and confirming with your mPin. The full process is described in the{' '}
            <Link to="/privacy-policy#account-deletion" className={linkClass}>
              Privacy Policy
            </Link>
            .
          </>,
        ],
      },
    ],
  },
  {
    id: 'acceptable-use',
    number: '11',
    title: 'Acceptable use',
    blocks: [
      {
        type: 'paragraphs',
        children: ['You agree not to:'],
      },
      {
        type: 'list',
        items: [
          'Use the Services for any unlawful purpose.',
          'Attempt to gain unauthorized access to accounts, systems, or data.',
          'Upload malware or interfere with the operation of the Services.',
          'Impersonate Market Blueprints or another person.',
          'Use our content to offer competing commercial training without permission.',
          'Harass, abuse, or harm other users or our team.',
        ],
      },
    ],
  },
  {
    id: 'liability',
    number: '12',
    title: 'Limitation of liability',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'The Services are provided on an “as is” and “as available” basis. We do not warrant that content is complete, current, or error-free, or that the Services will be uninterrupted.',
          'To the fullest extent permitted by law, Market Blueprints and its founders, instructors, and partners are not liable for:',
        ],
      },
      {
        type: 'list',
        items: [
          'Trading losses.',
          'Losses arising from market volatility.',
          'Technical interruptions.',
          'Third-party service failures, including payment, hosting, communication, or platform providers.',
          'User decisions based on educational content.',
          'Lost profits, lost data, or any indirect, incidental, or consequential damages arising from your use of the Services.',
        ],
      },
      {
        type: 'paragraphs',
        children: [
          'Nothing in these Terms excludes or limits liability where such exclusion or limitation is prohibited by applicable law.',
        ],
      },
    ],
  },
  {
    id: 'termination',
    number: '13',
    title: 'Suspension and termination',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          <>
            We may suspend or terminate access if you violate these Terms or misuse the Services,
            subject to applicable law. You may stop using the Services at any time. If you have a
            mobile app account, you may delete it through Profile, as described in the{' '}
            <Link to="/privacy-policy#account-deletion" className={linkClass}>
              Privacy Policy
            </Link>
            .
          </>,
        ],
      },
    ],
  },
  {
    id: 'changes',
    number: '14',
    title: 'Changes to these terms',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'Market Blueprints may update these Terms from time to time. The latest version will be published on this website, and the “Last updated” date at the top of this page will change when we do. Continued use of the Services after an update means you accept the revised Terms.',
        ],
      },
    ],
  },
  {
    id: 'governing-law',
    number: '15',
    title: 'Governing law and jurisdiction',
    blocks: [
      {
        type: 'callout',
        tone: 'gold',
        title: 'Registered business details pending confirmation',
        body: 'The governing law and courts for these Terms will be stated here once the registered business details of Market Blueprints are confirmed. Until then, these Terms are governed by applicable law.',
      },
      {
        type: 'paragraphs',
        children: [
          'If you are a consumer, mandatory protections in your country of residence still apply where they cannot be waived.',
        ],
      },
    ],
  },
  {
    id: 'contact',
    number: '16',
    title: 'Contact',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          <>
            Questions about these Terms, enrolment, cancellation, or access can be sent through the{' '}
            <Link to="/#contact" className={linkClass}>
              Contact
            </Link>{' '}
            section on this website, on WhatsApp at{' '}
            <a
              href="https://wa.me/919050969263"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              +91-9050969263
            </a>
            , by post at B-9/1344, Ground Floor, Vishnu Nagar, Yamunanagar, Haryana 135002, or
            through the Market Blueprints YouTube channel at{' '}
            <a
              href="https://www.youtube.com/@MarketBlueprints"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              youtube.com/@MarketBlueprints
            </a>
            , or through the support options in the Market Blueprints mobile app.
          </>,
        ],
      },
    ],
  },
]

export default function Terms() {
  return (
    <LegalPage
      path="/terms"
      eyebrow="Legal"
      title="Terms & Conditions"
      description="The rules for using Market Blueprints education, live sessions, and mentorship — including enrolment, intellectual property, trading risk, and your responsibilities."
      sheetLabel="MB / TERMS · 012"
      banner={{
        tone: 'gold',
        title: 'Education only',
        body: 'Market Blueprints provides trading education and mentorship. Nothing on this website is a recommendation to buy, sell, or hold any financial instrument. Trading involves substantial risk, including the possible loss of all capital.',
      }}
      sections={SECTIONS}
    />
  )
}
