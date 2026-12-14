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
          'By creating an account or using the Services, you agree to this policy. If you do not agree, please do not use the Services.',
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
          'Account details you provide, such as your name, email address, phone number, and other profile information.',
          'Security credentials, including your mPin, which is used to confirm sensitive actions in the app. We do not share your mPin with anyone.',
          'Learning data, such as course access, progress, and how you use educational features.',
          'Device and usage information, such as device type, app version, and general activity needed to operate and improve the Services.',
          'Payment information if you purchase a course or other paid offering. Payments are processed by third-party payment providers. We do not store full card numbers.',
          'Messages you send us through the website, the app, or other support channels.',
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
          'Create, maintain, and secure your account.',
          'Provide courses, content, and progress tracking.',
          'Confirm sensitive actions with your mPin, including account deletion.',
          'Process purchases and send related account or transaction notices.',
          'Improve the website, app, and educational experience.',
          'Detect, prevent, and address security or technical issues.',
          'Comply with applicable law and enforce our Terms.',
        ],
      },
    ],
  },
  {
    id: 'sharing',
    number: '04',
    title: 'How we share information',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'We do not sell your personal information. We may share information only in these limited cases:',
        ],
      },
      {
        type: 'list',
        items: [
          'Service providers who help us operate the Services, such as hosting, analytics, customer support, or payment processing — only as needed for that work.',
          'Legal or regulatory requests, or to protect the rights, safety, and security of Market Blueprints, our users, or others.',
          'A business transfer, such as a merger or acquisition, where information may be transferred as part of that transaction.',
        ],
      },
    ],
  },
  {
    id: 'mpin',
    number: '05',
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
    number: '06',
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
    id: 'cookies',
    number: '07',
    title: 'Cookies and similar technologies',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'The website may use cookies and similar technologies that are needed to operate the site, remember preferences, or understand how pages are used. You can control cookies through your browser settings. Blocking some cookies may affect how the site works.',
        ],
      },
    ],
  },
  {
    id: 'retention',
    number: '08',
    title: 'How long we keep information',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'We keep account and learning data while your account is active and as needed to provide the Services. After you delete your account, we remove personal data except where a legal obligation requires a limited record to be retained.',
        ],
      },
    ],
  },
  {
    id: 'your-rights',
    number: '09',
    title: 'Your rights',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'Depending on where you live, you may have rights to access, correct, or delete personal information we hold about you, or to object to certain uses of it.',
          'You can update many profile details inside the app. To delete your account and the personal data tied to it, follow the process in Deleting your account above.',
        ],
      },
    ],
  },
  {
    id: 'children',
    number: '10',
    title: 'Children',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'Market Blueprints is intended for adults. We do not knowingly collect personal information from anyone under 18. If you believe a child has created an account, please contact us so we can delete it.',
        ],
      },
    ],
  },
  {
    id: 'changes',
    number: '11',
    title: 'Changes to this policy',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'We may update this Privacy Policy from time to time. The “Last updated” date at the top of this page will change when we do. Continued use of the Services after an update means you accept the revised policy.',
        ],
      },
    ],
  },
  {
    id: 'contact',
    number: '12',
    title: 'Contact',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          <>
            For privacy questions, use the{' '}
            <Link to="/#contact" className={linkClass}>
              Contact
            </Link>{' '}
            section on this website or the support options in the Market Blueprints
            mobile app. Related documents:{' '}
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
      description="How Market Blueprints collects, uses, and protects your information — including how to delete your account from the mobile app."
      sheetLabel="MB / PRIVACY · 011"
      sections={SECTIONS}
    />
  )
}
