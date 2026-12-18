import { Link } from 'react-router-dom'
import LegalPage, { type LegalSection } from '../components/LegalPage'

const linkClass =
  'text-foreground underline decoration-line-strong underline-offset-4 hover:decoration-accent rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent'

const SECTIONS: LegalSection[] = [
  {
    id: 'scope',
    number: '01',
    title: 'Who this policy covers',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'This Privacy Policy explains how Market Blueprints (“we”, “us”, “our”) collects, uses, stores, and protects information when you use our website, educational content, and the Market Blueprints mobile application (together, the “Services”).',
          'By using the Services, creating an account, submitting an enquiry, or registering for a course, you acknowledge this policy. If you do not agree, please do not use the Services.',
        ],
      },
    ],
  },
  {
    id: 'information-we-collect',
    number: '02',
    title: 'Information we collect',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'The information we collect depends on how you use the Services. It may include:',
        ],
      },
      {
        type: 'list',
        items: [
          'Full name.',
          'Email address.',
          'Phone number.',
          'Enquiry and contact form information, including the message you send and any other details you choose to provide.',
          'Webinar registration details, such as trading experience, interests, challenges, and an optional referral code.',
          'Course registration details, such as the programme you enquire about or enrol in, and information needed to manage your place.',
          'Payment-related information, where applicable. Payments are processed by authorised third-party payment providers. We do not store full card numbers.',
          'Website usage and analytics information, such as pages visited, browser or device type, approximate location derived from an IP address, and how the site is used.',
          'Account details if you create an account, including profile information you provide.',
          'Security credentials used in the mobile app, including your mPin. We do not share your mPin with anyone.',
          'Learning data, such as course access, progress, and how you use educational features.',
        ],
      },
    ],
  },
  {
    id: 'how-we-use-information',
    number: '03',
    title: 'How we use information',
    blocks: [
      {
        type: 'paragraphs',
        children: ['We use the information we collect to:'],
      },
      {
        type: 'list',
        items: [
          'Respond to enquiries.',
          'Manage webinar and course registrations.',
          'Provide trading education and mentorship.',
          'Communicate course updates.',
          'Process payments through authorised payment providers, where a purchase applies.',
          'Improve the website experience.',
          'Send promotional communications where permitted.',
          'Create, maintain, and secure accounts.',
          'Confirm sensitive actions in the mobile app, including account deletion.',
          'Detect, prevent, and address security or technical issues.',
          'Comply with applicable law and enforce our Terms.',
        ],
      },
    ],
  },
  {
    id: 'sharing',
    number: '04',
    title: 'Information sharing',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'We do not sell your personal information. We may share information with:',
        ],
      },
      {
        type: 'list',
        items: [
          'Payment gateway providers, where a payment is processed.',
          'Website hosting providers.',
          'Analytics and communication services.',
          'Other authorised service providers where necessary to operate the Services, such as customer support tools.',
          'Authorities or other parties where we are required to do so by law, or to protect the rights, safety, and security of Market Blueprints, our users, or others.',
          'A successor in a business transfer, such as a merger or acquisition, where information may be transferred as part of that transaction.',
        ],
      },
    ],
  },
  {
    id: 'cookies',
    number: '05',
    title: 'Cookies and tracking',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'The website may use cookies and similar technologies. These may include:',
        ],
      },
      {
        type: 'list',
        items: [
          'Website cookies needed to operate the site or remember preferences.',
          'Analytics tools that help us understand how the website is used.',
          'Website performance tracking that helps us keep the site working reliably.',
          'Marketing and advertising tracking, if implemented.',
        ],
      },
      {
        type: 'paragraphs',
        children: [
          'You can control cookies through your browser settings. Blocking some cookies may affect how the site works. Third-party services used on or linked from the website, such as YouTube, may also use their own cookies or similar technologies.',
        ],
      },
    ],
  },
  {
    id: 'security',
    number: '06',
    title: 'Data security',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'We take reasonable technical and organisational measures to protect personal information against unauthorised access, loss, misuse, or alteration. These measures may include limiting access to information, using reputable hosting and payment providers, and protecting account credentials.',
          'No online transmission or storage system can guarantee absolute security. You use the Services with that understanding, and you should keep any account credentials confidential.',
        ],
      },
    ],
  },
  {
    id: 'retention',
    number: '07',
    title: 'Data retention',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'We retain personal information for as long as it is needed for the purpose it was collected, including responding to enquiries, managing course registrations, providing education and mentorship, and operating the Services.',
          'We may keep information for longer where applicable deletion and retention requirements apply. For example, we may retain limited transaction, tax, accounting, or dispute records for as long as the law requires, even after an account is deleted or a course ends.',
          'When information is no longer needed and no retention requirement applies, we delete it or take reasonable steps to anonymise it.',
        ],
      },
    ],
  },
  {
    id: 'your-rights',
    number: '08',
    title: 'User rights',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'Depending on where you live and the law that applies, you may:',
        ],
      },
      {
        type: 'list',
        items: [
          'Request access to personal information we hold about you.',
          'Request correction of inaccurate information.',
          'Request deletion where legally applicable.',
          'Withdraw marketing consent.',
          'Contact Market Blueprints regarding privacy concerns.',
        ],
      },
      {
        type: 'paragraphs',
        children: [
          <>
            To make a request, use the contact details in the Contact section below. If you have a
            Market Blueprints mobile app account, you can also delete that account from the app, as
            described in{' '}
            <Link to="/privacy-policy#account-deletion" className={linkClass}>
              Deleting your account
            </Link>
            .
          </>,
        ],
      },
    ],
  },
  {
    id: 'third-parties',
    number: '09',
    title: 'Third-party services',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'The Services may use or link to third-party services, including payment providers, hosting providers, analytics or communication tools, and platforms such as YouTube. Those third-party services may have their own privacy policies and practices. We encourage you to read them. Market Blueprints is not responsible for the privacy practices of third parties.',
        ],
      },
    ],
  },
  {
    id: 'mpin',
    number: '10',
    title: 'Account security and mPin',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'Your mPin is a security code you set in the Market Blueprints mobile app. It is used to confirm that you — and not someone else — are authorizing a sensitive action.',
          'Keep your mPin confidential. Do not share it with anyone, including people who claim to represent Market Blueprints. We will never ask for your mPin by email, social media, or a public message.',
        ],
      },
    ],
  },
  {
    id: 'account-deletion',
    number: '11',
    title: 'Deleting your account',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'You can delete your Market Blueprints account yourself from the mobile app. This is the supported way to close an account and remove the personal data tied to it.',
        ],
      },
      {
        type: 'callout',
        tone: 'accent',
        title: 'How to delete your account',
        body: 'Use the steps below in the Market Blueprints mobile app. You will be asked for your mPin before the deletion is completed.',
      },
      {
        type: 'steps',
        items: [
          {
            title: 'Open the app and go to Profile',
            body: 'Sign in to the Market Blueprints mobile app, then open your Profile.',
          },
          {
            title: 'Tap Delete Account',
            body: 'In Profile, press Delete Account to start the process.',
          },
          {
            title: 'Confirm with your mPin',
            body: 'Enter your mPin when asked. This confirmation is required so your account cannot be deleted by mistake or by someone else using your device.',
          },
          {
            title: 'Your account is deleted',
            body: 'Once your mPin is confirmed, your account will be deleted and you will lose access to it.',
          },
        ],
      },
      {
        type: 'paragraphs',
        children: [
          'Account deletion is permanent. After it is completed you will lose access to your account, purchased or enrolled courses, and saved progress.',
          'We delete the personal data associated with your account. We may keep limited records where the law requires it — for example transaction or tax records — for only as long as that requirement lasts.',
          'If you cannot open the app, recover access to your account first so you can confirm deletion with your mPin.',
        ],
      },
    ],
  },
  {
    id: 'children',
    number: '12',
    title: 'Children',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'Market Blueprints is intended for adults. We do not knowingly collect personal information from anyone under 18. If you believe a child has created an account or submitted personal information, please contact us so we can delete it.',
        ],
      },
    ],
  },
  {
    id: 'changes',
    number: '13',
    title: 'Changes to this policy',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'We may update this Privacy Policy from time to time. The latest version will be published on this website, and the “Last updated” date at the top of this page will change when we do.',
        ],
      },
    ],
  },
  {
    id: 'contact',
    number: '14',
    title: 'Contact information',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          <>
            For privacy questions, access or correction requests, deletion requests, marketing
            opt-outs, or other privacy concerns, contact Market Blueprints through the{' '}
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
            , or by post at B-9/1344, Ground Floor, Vishnu Nagar, Yamunanagar, Haryana 135002. You
            can also reach us through the Market Blueprints YouTube channel at{' '}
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
          <>
            Related documents:{' '}
            <Link to="/terms" className={linkClass}>
              Terms &amp; Conditions
            </Link>{' '}
            and{' '}
            <Link to="/risk-disclaimer" className={linkClass}>
              Risk Disclaimer
            </Link>
            .
          </>,
        ],
      },
    ],
  },
]

export default function PrivacyPolicy() {
  return (
    <LegalPage
      path="/privacy-policy"
      eyebrow="Legal"
      title="Privacy Policy"
      description="How Market Blueprints collects, uses, shares, and protects your information — including enquiries, course registration, cookies, and how to delete your account from the mobile app."
      sheetLabel="MB / PRIVACY · 011"
      sections={SECTIONS}
    />
  )
}
