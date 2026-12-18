import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import Container from '../components/Container'
import BlueprintBackground from '../components/BlueprintBackground'
import Button from '../components/Button'
import Badge from '../components/Badge'
import FAQItem from '../components/FAQItem'
import founderPortrait from '../assets/akshul-chawla.png'
import { FEATURED_COURSES, formatInr, getCourseBySlug, type Course } from '../data/courses'
import {
  CHECKOUT_WHATSAPP_DISPLAY,
  CHECKOUT_WHATSAPP_NUMBER,
  couponDiscount,
  findCoupon,
  normalizeCouponCode,
  payableAmount,
  type Coupon,
} from '../config/checkout'

const fieldClass =
  'h-11 w-full rounded-btn border border-line bg-surface px-4 text-sm text-foreground placeholder:text-muted/70 transition-colors duration-200 focus:border-accent/50 focus:outline-none'

const labelClass = 'text-sm font-medium text-foreground'

const linkClass =
  'text-foreground underline decoration-line-strong underline-offset-4 hover:decoration-accent rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent'

type FormState = {
  firstName: string
  lastName: string
  email: string
  mobile: string
  couponCode: string
  termsAccepted: boolean
}

type FormErrors = Partial<Record<keyof FormState, string>>

const INITIAL_FORM: FormState = {
  firstName: '',
  lastName: '',
  email: '',
  mobile: '',
  couponCode: '',
  termsAccepted: false,
}

const PURCHASE_FAQS = [
  {
    number: '01',
    question: 'What happens after I click Buy Now?',
    answer: [
      'Your enrolment details are prepared for WhatsApp. Send the message so we can confirm your place, share payment instructions, and complete the purchase.',
    ],
  },
  {
    number: '02',
    question: 'How do I use a coupon code?',
    answer: [
      'Enter the code in the checkout panel and click Apply. If the code is valid, the discount and the amount payable update before you buy.',
    ],
  },
  {
    number: '03',
    question: 'Do I need previous trading experience?',
    answer: [
      'No. Basic to Advance starts with market foundations and builds toward more structured concepts.',
    ],
  },
  {
    number: '04',
    question: 'Does this course provide trading signals?',
    answer: [
      'No. The course is education. The goal is to help you understand the reasoning behind trading decisions and follow a process of your own.',
    ],
  },
]

function digitsOnly(value: string) {
  return value.replace(/\D/g, '')
}

function normalizeMobile(value: string) {
  const digits = digitsOnly(value)
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2)
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1)
  return digits
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {}
  const firstName = form.firstName.trim()
  const lastName = form.lastName.trim()
  const email = form.email.trim()
  const mobile = normalizeMobile(form.mobile)

  if (!firstName) errors.firstName = 'Enter your first name.'
  else if (firstName.length < 2) errors.firstName = 'First name looks too short.'

  if (!lastName) errors.lastName = 'Enter your last name.'
  else if (lastName.length < 2) errors.lastName = 'Last name looks too short.'

  if (!email) errors.email = 'Enter your email address.'
  else if (!isValidEmail(email)) errors.email = 'Enter a valid email address.'

  if (!form.mobile.trim()) errors.mobile = 'Enter your mobile number.'
  else if (!/^[6-9]\d{9}$/.test(mobile)) errors.mobile = 'Enter a valid 10-digit Indian mobile number.'

  if (!form.termsAccepted) errors.termsAccepted = 'Accept the terms to continue.'

  return errors
}

function buildWhatsAppUrl(course: Course, form: FormState, coupon: Coupon | undefined, total: number) {
  const price = course.price ?? 0
  const lines = [
    'Course purchase — Market Blueprints',
    '',
    `Course: ${course.title}`,
    `Course fee: ${formatInr(price)}`,
    `Coupon: ${coupon ? `${coupon.code} (${coupon.label})` : 'None'}`,
    coupon ? `Discount: ${formatInr(couponDiscount(price, coupon))}` : 'Discount: ₹0',
    `Amount payable: ${formatInr(total)}`,
    '',
    `First name: ${form.firstName.trim()}`,
    `Last name: ${form.lastName.trim()}`,
    `Email: ${form.email.trim()}`,
    `Mobile: ${normalizeMobile(form.mobile)}`,
  ]

  return `https://wa.me/${CHECKOUT_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} className="text-xs text-[#ffb4a8]" role="alert">
      {message}
    </p>
  )
}

function RequiredMark() {
  return <span className="ml-1.5 text-[11px] font-medium text-muted">Required</span>
}

function CourseMissing() {
  return (
    <main className="relative overflow-hidden">
      <BlueprintBackground />
      <Container className="relative">
        <div className="flex min-h-[60vh] flex-col items-start justify-center py-20">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">Course</p>
          <h1 className="mt-4 text-3xl font-semibold sm:text-4xl">This course page is not available.</h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">
            The Basic to Advance course is the current live programme. Open that page to review the
            details and become a student.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={FEATURED_COURSES[0].path ?? '/'} size="lg">
              View Basic to Advance
            </Button>
            <Button href="/" variant="secondary" size="lg">
              Back to home
            </Button>
          </div>
        </div>
      </Container>
    </main>
  )
}

export default function CourseBuy() {
  const { slug } = useParams()
  const course = slug ? getCourseBySlug(slug) : undefined

  if (!course) return <CourseMissing />
  return <CourseBuyPage course={course} />
}

function CourseBuyPage({ course }: { course: Course }) {
  const price = course.price ?? 0
  const [form, setForm] = useState<FormState>(INITIAL_FORM)
  const [errors, setErrors] = useState<FormErrors>({})
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | undefined>()
  const [couponMessage, setCouponMessage] = useState('')
  const [couponError, setCouponError] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [whatsappUrl, setWhatsappUrl] = useState('')
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const firstErrorRef = useRef<HTMLDivElement>(null)
  const successRef = useRef<HTMLDivElement>(null)
  const checkoutRef = useRef<HTMLElement>(null)

  const discount = appliedCoupon ? couponDiscount(price, appliedCoupon) : 0
  const total = payableAmount(price, appliedCoupon)
  const errorCount = useMemo(() => Object.keys(errors).length, [errors])

  useEffect(() => {
    document.title = `Become a student — ${course.title} | Market Blueprints`
    return () => {
      document.title = 'Market Blueprints — Gold & Crypto Trading Education'
    }
  }, [course.title])

  useEffect(() => {
    if (!submitted) return
    successRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [submitted])

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((current) => ({ ...current, [key]: value }))
    setErrors((current) => {
      if (!current[key]) return current
      const next = { ...current }
      delete next[key]
      return next
    })
    if (key === 'couponCode') {
      setCouponError('')
      setCouponMessage('')
      if (appliedCoupon && normalizeCouponCode(String(value)) !== appliedCoupon.code) {
        setAppliedCoupon(undefined)
      }
    }
  }

  const applyCoupon = () => {
    const code = normalizeCouponCode(form.couponCode)
    setForm((current) => ({ ...current, couponCode: code }))

    if (!code) {
      setAppliedCoupon(undefined)
      setCouponMessage('')
      setCouponError('Enter a coupon code to apply.')
      return
    }

    const coupon = findCoupon(code)
    if (!coupon) {
      setAppliedCoupon(undefined)
      setCouponMessage('')
      setCouponError('This coupon code is not valid.')
      return
    }

    setAppliedCoupon(coupon)
    setCouponError('')
    setCouponMessage(`${coupon.label} applied. You save ${formatInr(couponDiscount(price, coupon))}.`)
  }

  const removeCoupon = () => {
    setAppliedCoupon(undefined)
    setCouponMessage('')
    setCouponError('')
    setForm((current) => ({ ...current, couponCode: '' }))
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    let coupon = appliedCoupon
    const typedCode = normalizeCouponCode(form.couponCode)
    if (typedCode && typedCode !== appliedCoupon?.code) {
      const matched = findCoupon(typedCode)
      if (!matched) {
        setCouponError('This coupon code is not valid.')
        setCouponMessage('')
        checkoutRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
      coupon = matched
      setAppliedCoupon(matched)
      setCouponError('')
      setCouponMessage(`${matched.label} applied. You save ${formatInr(couponDiscount(price, matched))}.`)
    }

    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      window.requestAnimationFrame(() => firstErrorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }))
      return
    }

    const amount = payableAmount(price, coupon)
    const url = buildWhatsAppUrl(course, form, coupon, amount)
    setWhatsappUrl(url)
    setSubmitted(true)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <main className="relative overflow-hidden">
      <BlueprintBackground />
      <Container className="relative">
        <div className="py-10 sm:py-12 lg:py-16">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link to="/" className="rounded-sm hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link to="/#courses" className="rounded-sm hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
                  Courses
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-foreground">{course.title}</li>
            </ol>
          </nav>

          <div className="mt-8 grid items-start gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(20rem,0.85fr)] lg:gap-12">
            <section aria-labelledby="course-heading" className="order-1">
              <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                <span aria-hidden="true" className="h-px w-6 bg-gold/80" />
                Live trading course
              </p>
              <h1 id="course-heading" className="mt-5 text-4xl font-semibold leading-[1.08] sm:text-5xl">
                {course.title}
              </h1>
              <p className="mt-4 font-display text-3xl font-bold tracking-normal text-foreground sm:text-4xl">
                <span className="sr-only">Course fee </span>
                {formatInr(price)}
              </p>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                {course.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <Badge tone="accent">{course.level}</Badge>
                {course.liveClasses && <Badge tone="gold">Live Classes</Badge>}
                {course.startLabel && <Badge tone="neutral">Starts {course.startLabel}</Badge>}
              </div>

              <dl className="mt-8 grid gap-4 border-t border-line pt-6 sm:grid-cols-3">
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">Format</dt>
                  <dd className="mt-1.5 text-sm text-foreground">{course.formatLabel ?? 'Live classes'}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">Starts</dt>
                  <dd className="mt-1.5 text-sm text-foreground">{course.startLabel ?? 'To be announced'}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">Level</dt>
                  <dd className="mt-1.5 text-sm text-foreground">{course.level}</dd>
                </div>
              </dl>
            </section>

            <aside
              ref={checkoutRef}
              id="checkout"
              aria-labelledby="checkout-heading"
              className="order-2 rounded-card border border-line bg-ink p-6 sm:p-7 lg:row-span-2 lg:self-start"
            >
              {submitted ? (
                <div ref={successRef} className="flex scroll-mt-32 flex-col items-start py-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">Order ready</p>
                  <h2 id="checkout-heading" className="mt-4 text-2xl font-semibold">
                    Thank you, {form.firstName.trim()}.
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    Your enrolment details are ready to send on WhatsApp. Send the message so we can
                    confirm your place, share payment instructions, and complete the purchase of{' '}
                    {course.title} for {formatInr(total)}.
                  </p>
                  <dl className="mt-6 w-full space-y-2 border-t border-line pt-5 text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-muted">Course fee</dt>
                      <dd>{formatInr(price)}</dd>
                    </div>
                    {appliedCoupon && (
                      <div className="flex justify-between gap-4">
                        <dt className="text-muted">Coupon {appliedCoupon.code}</dt>
                        <dd>−{formatInr(discount)}</dd>
                      </div>
                    )}
                    <div className="flex justify-between gap-4 font-semibold">
                      <dt>Amount payable</dt>
                      <dd>{formatInr(total)}</dd>
                    </div>
                  </dl>
                  <div className="mt-8 flex w-full flex-col gap-3">
                    <Button href={whatsappUrl} target="_blank" rel="noopener noreferrer" size="lg" className="w-full">
                      Send on WhatsApp
                    </Button>
                    <Button href="/" variant="secondary" size="lg" className="w-full">
                      Back to home
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">Checkout</p>
                  <h2 id="checkout-heading" className="mt-3 text-2xl font-semibold">
                    Become a student
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    Review the fee, apply a coupon if you have one, and share your details to buy this
                    course.
                  </p>

                  <dl className="mt-6 space-y-2.5 border-y border-line py-5 text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-muted">{course.title}</dt>
                      <dd>{formatInr(price)}</dd>
                    </div>
                    {appliedCoupon && (
                      <div className="flex justify-between gap-4 text-accent">
                        <dt>Coupon {appliedCoupon.code}</dt>
                        <dd>−{formatInr(discount)}</dd>
                      </div>
                    )}
                    <div className="flex justify-between gap-4 text-base font-semibold">
                      <dt>Amount payable</dt>
                      <dd>{formatInr(total)}</dd>
                    </div>
                  </dl>

                  <form className="mt-6 flex flex-col gap-5" onSubmit={onSubmit} noValidate>
                    {errorCount > 0 && (
                      <div
                        ref={firstErrorRef}
                        className="rounded-btn border border-[#ffb4a8]/30 bg-[#ffb4a8]/10 px-4 py-3 text-sm text-[#ffb4a8]"
                        role="alert"
                      >
                        Please check the highlighted fields and try again.
                      </div>
                    )}

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="coupon-code" className={labelClass}>
                        Coupon code
                      </label>
                      <div className="flex gap-2">
                        <input
                          id="coupon-code"
                          name="couponCode"
                          autoComplete="off"
                          placeholder="Enter code"
                          value={form.couponCode}
                          onChange={(event) => update('couponCode', event.target.value)}
                          onKeyDown={(event) => {
                            if (event.key === 'Enter') {
                              event.preventDefault()
                              applyCoupon()
                            }
                          }}
                          className={`${fieldClass} ${couponError ? 'border-[#ffb4a8]/50' : ''}`}
                          aria-invalid={Boolean(couponError)}
                          aria-describedby={couponError ? 'coupon-error' : couponMessage ? 'coupon-status' : 'coupon-hint'}
                        />
                        {appliedCoupon ? (
                          <Button type="button" variant="secondary" onClick={removeCoupon} className="shrink-0">
                            Remove
                          </Button>
                        ) : (
                          <Button type="button" variant="secondary" onClick={applyCoupon} className="shrink-0">
                            Apply
                          </Button>
                        )}
                      </div>
                      <p id="coupon-hint" className="text-xs text-muted">
                        Optional. Apply a code before you buy if you have one.
                      </p>
                      {couponError && <FieldError id="coupon-error" message={couponError} />}
                      {couponMessage && (
                        <p id="coupon-status" className="text-xs text-accent" role="status">
                          {couponMessage}
                        </p>
                      )}
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="first-name" className={labelClass}>
                          First name
                          <RequiredMark />
                        </label>
                        <input
                          id="first-name"
                          name="firstName"
                          autoComplete="given-name"
                          value={form.firstName}
                          onChange={(event) => update('firstName', event.target.value)}
                          className={`${fieldClass} ${errors.firstName ? 'border-[#ffb4a8]/50' : ''}`}
                          aria-invalid={Boolean(errors.firstName)}
                          aria-describedby={errors.firstName ? 'first-name-error' : undefined}
                        />
                        <FieldError id="first-name-error" message={errors.firstName} />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="last-name" className={labelClass}>
                          Last name
                          <RequiredMark />
                        </label>
                        <input
                          id="last-name"
                          name="lastName"
                          autoComplete="family-name"
                          value={form.lastName}
                          onChange={(event) => update('lastName', event.target.value)}
                          className={`${fieldClass} ${errors.lastName ? 'border-[#ffb4a8]/50' : ''}`}
                          aria-invalid={Boolean(errors.lastName)}
                          aria-describedby={errors.lastName ? 'last-name-error' : undefined}
                        />
                        <FieldError id="last-name-error" message={errors.lastName} />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="email" className={labelClass}>
                        Email address
                        <RequiredMark />
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        inputMode="email"
                        value={form.email}
                        onChange={(event) => update('email', event.target.value)}
                        className={`${fieldClass} ${errors.email ? 'border-[#ffb4a8]/50' : ''}`}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                      />
                      <FieldError id="email-error" message={errors.email} />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="mobile" className={labelClass}>
                        Mobile number
                        <RequiredMark />
                      </label>
                      <input
                        id="mobile"
                        name="mobile"
                        type="tel"
                        autoComplete="tel"
                        inputMode="numeric"
                        placeholder="10-digit mobile number"
                        value={form.mobile}
                        onChange={(event) => update('mobile', event.target.value)}
                        className={`${fieldClass} ${errors.mobile ? 'border-[#ffb4a8]/50' : ''}`}
                        aria-invalid={Boolean(errors.mobile)}
                        aria-describedby={errors.mobile ? 'mobile-error' : undefined}
                      />
                      <FieldError id="mobile-error" message={errors.mobile} />
                    </div>

                    <label className="flex cursor-pointer items-start gap-3 rounded-sm text-sm leading-relaxed text-foreground focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent">
                      <span
                        className={`mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                          form.termsAccepted ? 'border-accent bg-accent' : 'border-line-strong'
                        }`}
                      >
                        {form.termsAccepted && <span className="h-1.5 w-1.5 rounded-full bg-navy" />}
                      </span>
                      <input
                        type="checkbox"
                        checked={form.termsAccepted}
                        onChange={(event) => update('termsAccepted', event.target.checked)}
                        className="sr-only"
                        aria-invalid={Boolean(errors.termsAccepted)}
                        aria-describedby={errors.termsAccepted ? 'terms-error' : undefined}
                      />
                      <span>
                        I agree to the{' '}
                        <Link to="/terms" className={linkClass}>
                          Terms & Conditions
                        </Link>
                        ,{' '}
                        <Link to="/privacy-policy" className={linkClass}>
                          Privacy Policy
                        </Link>
                        , and{' '}
                        <Link to="/risk-disclaimer" className={linkClass}>
                          Risk Disclaimer
                        </Link>
                        .
                        <RequiredMark />
                      </span>
                    </label>
                    <FieldError id="terms-error" message={errors.termsAccepted} />

                    <Button type="submit" size="lg" className="w-full">
                      Buy Now — {formatInr(total)}
                    </Button>

                    <p className="text-xs leading-relaxed text-faint">
                      After you click Buy Now, send the WhatsApp message so we can confirm payment and
                      enrolment. Questions? Message{' '}
                      <a
                        href={`https://wa.me/${CHECKOUT_WHATSAPP_NUMBER}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkClass}
                      >
                        {CHECKOUT_WHATSAPP_DISPLAY}
                      </a>
                      .
                    </p>
                  </form>
                </>
              )}
            </aside>

            <div className="order-3 flex flex-col gap-12">
              <section aria-labelledby="includes-heading">
                <h2 id="includes-heading" className="text-2xl font-semibold">
                  What this course includes
                </h2>
                <ul className="mt-5 flex list-none flex-col gap-3">
                  {(course.includes ?? course.topics).map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-muted sm:text-base">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 border border-accent/50" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="curriculum-heading">
                <h2 id="curriculum-heading" className="text-2xl font-semibold">
                  Curriculum
                </h2>
                <ol className="mt-5 grid list-none gap-3">
                  {(course.curriculum ?? []).map((module) => (
                    <li key={module.number} className="rounded-card border border-line bg-surface p-5">
                      <p className="font-mono text-xs tracking-[0.16em] text-gold">{module.number}</p>
                      <h3 className="mt-2 text-lg font-semibold">{module.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{module.description}</p>
                    </li>
                  ))}
                </ol>
              </section>

              <section aria-labelledby="audience-heading" className="grid gap-6 sm:grid-cols-2">
                <div>
                  <h2 id="audience-heading" className="text-2xl font-semibold">
                    Who it is for
                  </h2>
                  <ul className="mt-5 flex list-none flex-col gap-3">
                    {(course.audience ?? []).map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-muted">
                        <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 border border-accent/50" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h2 className="text-2xl font-semibold">Who it is not for</h2>
                  <ul className="mt-5 flex list-none flex-col gap-3">
                    {(course.notFor ?? []).map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-muted">
                        <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 border border-line-strong" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              <section
                aria-labelledby="instructor-heading"
                className="overflow-hidden rounded-card border border-line bg-surface"
              >
                <div className="grid sm:grid-cols-[9rem_minmax(0,1fr)]">
                  <img
                    src={founderPortrait}
                    alt="Akshul Chawla, founder of Market Blueprints"
                    className="h-48 w-full object-cover object-top sm:h-full"
                  />
                  <div className="p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">Instructor</p>
                    <h2 id="instructor-heading" className="mt-2 text-2xl font-semibold">
                      Akshul Chawla
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      Founder of Market Blueprints. The course is taught live, with the same focus as
                      the rest of the brand: structure, risk management, and a process you can follow.
                    </p>
                  </div>
                </div>
              </section>

              <section aria-labelledby="purchase-faq-heading">
                <h2 id="purchase-faq-heading" className="text-2xl font-semibold">
                  Before you buy
                </h2>
                <ul className="mt-5 flex list-none flex-col gap-3">
                  {PURCHASE_FAQS.map((faq, index) => (
                    <FAQItem
                      key={faq.number}
                      id={`purchase-faq-${faq.number}`}
                      number={faq.number}
                      question={faq.question}
                      answer={faq.answer}
                      open={openFaq === index}
                      onToggle={() => setOpenFaq(openFaq === index ? null : index)}
                    />
                  ))}
                </ul>
              </section>

              <p className="rounded-card border border-line bg-ink px-5 py-4 text-sm leading-relaxed text-muted">
                Market Blueprints provides education only. Trading involves risk, and no course can
                guarantee profits. Read the{' '}
                <Link to="/risk-disclaimer" className={linkClass}>
                  Risk Disclaimer
                </Link>{' '}
                before you enrol.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </main>
  )
}
