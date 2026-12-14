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
          'These Terms & Conditions (“Terms”) govern your use of the Market Blueprints website, educational content, and mobile application (together, the “Services”).',
          <>
            By accessing the Services, creating an account, or purchasing a course, you agree to
            these Terms, our{' '}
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
          'Market Blueprints provides structured trading education focused on knowledge, process, risk management, and disciplined decision-making.',
          'We are not a broker, exchange, investment adviser, portfolio manager, research analyst, or signal service. We do not execute trades or hold client funds.',
        ],
      },
    ],
  },
  {
    id: 'education-only',
    number: '03',
    title: 'Educational purpose',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          <>
            All content on the website, in the app, and on our YouTube channel is for education
            and information only. It is not financial, investment, tax, or legal advice, and it
            is not a recommendation to buy or sell any financial instrument. Please read the{' '}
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
    id: 'eligibility',
    number: '04',
    title: 'Eligibility',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'You must be at least 18 years old and able to enter a binding contract to create an account or use paid features. By using the Services, you confirm that you meet this requirement.',
        ],
      },
    ],
  },
  {
    id: 'account',
    number: '05',
    title: 'Your account',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'Some features require an account in the Market Blueprints mobile app. You are responsible for the information you provide and for keeping your login details and mPin confidential.',
        ],
      },
      {
        type: 'list',
        items: [
          'Do not share your account or mPin with anyone else.',
          'You are responsible for activity that happens under your account.',
          'Tell us if you believe someone has used your account without permission.',
          <>
            You may delete your account at any time from Profile in the mobile app by tapping
            Delete Account and confirming with your mPin. The full process is described in the{' '}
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
    id: 'content',
    number: '06',
    title: 'Courses, content, and access',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'Access to a course or other paid material depends on the offering you purchased or that we make available to you. Free educational content, including YouTube videos, may change or be removed at any time.',
          'We grant you a personal, limited, non-exclusive, non-transferable license to use the content for your own learning. You may not copy, resell, share login access, or publicly redistribute course materials unless we give written permission.',
          'We may update, add, or retire content as the curriculum develops.',
        ],
      },
    ],
  },
  {
    id: 'acceptable-use',
    number: '07',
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
    id: 'ip',
    number: '08',
    title: 'Intellectual property',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'The Market Blueprints name, logo, website, app, videos, course materials, and other content are owned by Market Blueprints or its licensors. These Terms do not transfer any ownership to you. All rights not expressly granted are reserved.',
        ],
      },
    ],
  },
  {
    id: 'payments',
    number: '09',
    title: 'Payments',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'Prices for paid courses or other offerings are shown at checkout. Payments are processed by third-party providers. Unless a refund is expressly offered at the time of purchase, charges are as described in the checkout flow for that offering.',
        ],
      },
    ],
  },
  {
    id: 'disclaimers',
    number: '10',
    title: 'Disclaimers',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'The Services are provided on an “as is” and “as available” basis. We do not warrant that content is complete, current, or error-free, or that the Services will be uninterrupted.',
          'We do not guarantee trading results, profits, or any particular financial outcome. Trading involves risk, including the risk of loss.',
        ],
      },
    ],
  },
  {
    id: 'liability',
    number: '11',
    title: 'Limitation of liability',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'To the fullest extent permitted by law, Market Blueprints and its founders, instructors, and partners are not liable for trading losses, lost profits, lost data, or any indirect, incidental, or consequential damages arising from your use of the Services or your reliance on educational content.',
          'Nothing in these Terms limits liability that cannot be limited under applicable law.',
        ],
      },
    ],
  },
  {
    id: 'termination',
    number: '12',
    title: 'Termination',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          <>
            We may suspend or terminate access if you violate these Terms or misuse the
            Services. You may stop using the Services and delete your account at any time
            through Profile in the mobile app, as described in the{' '}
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
    number: '13',
    title: 'Changes to these terms',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'We may update these Terms from time to time. The “Last updated” date at the top of this page will change when we do. Continued use of the Services after an update means you accept the revised Terms.',
        ],
      },
    ],
  },
  {
    id: 'governing-law',
    number: '14',
    title: 'Governing law',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'These Terms are governed by the laws of India, without regard to conflict-of-law rules. If you are a consumer, mandatory protections in your country of residence still apply where they cannot be waived.',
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
      description="The rules for using the Market Blueprints website, courses, and mobile app — including accounts, content, and your responsibilities."
      sheetLabel="MB / TERMS · 012"
      sections={SECTIONS}
    />
  )
}
