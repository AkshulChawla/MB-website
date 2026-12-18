import { useEffect, useId, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import Container from '../components/Container'
import BlueprintBackground from '../components/BlueprintBackground'
import Button from '../components/Button'
import {
  TRADING_CHALLENGE_OPTIONS,
  TRADING_EXPERIENCE_OPTIONS,
  TRADING_INTEREST_OPTIONS,
  WEBINAR,
} from '../config/webinar'

const WHATSAPP_NUMBER = '919050969263'

const fieldClass =
  'h-11 w-full rounded-btn border border-line bg-surface px-4 text-sm text-foreground placeholder:text-muted/70 transition-colors duration-200 focus:border-accent/50 focus:outline-none'

const labelClass = 'text-sm font-medium text-foreground'

type FormState = {
  firstName: string
  lastName: string
  email: string
  mobile: string
  experience: string
  interest: string
  challenge: string
  referralCode: string
  marketingOptIn: boolean
}

type FormErrors = Partial<Record<keyof FormState, string>>

const INITIAL_FORM: FormState = {
  firstName: '',
  lastName: '',
  email: '',
  mobile: '',
  experience: '',
  interest: '',
  challenge: '',
  referralCode: '',
  marketingOptIn: false,
}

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

function optionLabel(
  options: readonly { value: string; label: string }[],
  value: string,
) {
  return options.find((option) => option.value === value)?.label ?? value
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

  if (!form.interest) errors.interest = 'Select the type of trading you are interested in.'
  if (!form.challenge) errors.challenge = 'Select your biggest trading challenge.'

  if (form.referralCode.trim() && !/^[A-Za-z0-9-]{3,20}$/.test(form.referralCode.trim())) {
    errors.referralCode = 'Use 3–20 letters, numbers, or hyphens.'
  }

  return errors
}

function buildWhatsAppUrl(form: FormState) {
  const lines = [
    'Webinar registration — Market Blueprints',
    '',
    `First name: ${form.firstName.trim()}`,
    `Last name: ${form.lastName.trim()}`,
    `Email: ${form.email.trim()}`,
    `Mobile: ${normalizeMobile(form.mobile)}`,
    `Trading experience: ${form.experience ? optionLabel(TRADING_EXPERIENCE_OPTIONS, form.experience) : 'Not specified'}`,
    `Trading interest: ${optionLabel(TRADING_INTEREST_OPTIONS, form.interest)}`,
    `Biggest challenge: ${optionLabel(TRADING_CHALLENGE_OPTIONS, form.challenge)}`,
    `Referral code: ${form.referralCode.trim() || 'None'}`,
    `Updates opt-in: ${form.marketingOptIn ? 'Yes' : 'No'}`,
  ]

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`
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

function OptionalMark() {
  return <span className="ml-1.5 text-[11px] font-medium text-faint">Optional</span>
}

function RadioGroup({
  legend,
  name,
  value,
  options,
  onChange,
  error,
  hint,
}: {
  legend: ReactNode
  name: string
  value: string
  options: readonly { value: string; label: string }[]
  onChange: (value: string) => void
  error?: string
  hint?: string
}) {
  const errorId = `${name}-error`

  return (
    <fieldset className="flex flex-col gap-3">
      <legend className={labelClass}>
        {legend}
        {hint && <span className="ml-1.5 text-[11px] font-medium text-gold">{hint}</span>}
      </legend>
      <div className="flex flex-col gap-2.5" role="radiogroup" aria-invalid={Boolean(error)} aria-describedby={error ? errorId : undefined}>
        {options.map((option) => {
          const selected = value === option.value
          return (
            <label
              key={option.value}
              className="flex cursor-pointer items-center gap-3 rounded-sm text-sm text-foreground focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent"
            >
              <span
                className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                  selected ? 'border-accent bg-accent' : 'border-line-strong bg-transparent'
                }`}
              >
                {selected && <span className="h-1.5 w-1.5 rounded-full bg-navy" />}
              </span>
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={selected}
                onChange={() => onChange(option.value)}
                className="sr-only"
              />
              {option.label}
            </label>
          )
        })}
      </div>
      <FieldError id={errorId} message={error} />
    </fieldset>
  )
}

function ChallengeSelect({
  value,
  onChange,
  error,
}: {
  value: string
  onChange: (value: string) => void
  error?: string
}) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const listId = useId()
  const errorId = 'challenge-error'
  const selected = TRADING_CHALLENGE_OPTIONS.find((option) => option.value === value)

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div className="flex flex-col gap-1.5" ref={rootRef}>
      <label id="challenge-label" className={labelClass}>
        What is your biggest trading challenge?
        <RequiredMark />
      </label>
      <div className="relative">
        <button
          type="button"
          className={`${fieldClass} flex items-center justify-between text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
            selected ? 'text-foreground' : 'text-muted/70'
          } ${error ? 'border-[#ffb4a8]/50' : ''}`}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-labelledby="challenge-label"
          aria-controls={listId}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          onClick={() => setOpen((current) => !current)}
        >
          <span>{selected?.label ?? 'Select a challenge'}</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="text-muted">
            <path d="M4 6.25 8 10.25 12 6.25" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </button>

        {open && (
          <ul
            id={listId}
            role="listbox"
            aria-labelledby="challenge-label"
            className="absolute z-20 mt-2 w-full overflow-hidden rounded-card border border-line bg-surface-raised py-2 shadow-card"
          >
            {TRADING_CHALLENGE_OPTIONS.map((option) => {
              const isSelected = option.value === value
              return (
                <li key={option.value} role="option" aria-selected={isSelected}>
                  <button
                    type="button"
                    className={`flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm transition-colors duration-150 hover:bg-surface ${
                      isSelected ? 'text-foreground' : 'text-muted'
                    }`}
                    onClick={() => {
                      onChange(option.value)
                      setOpen(false)
                    }}
                  >
                    <span className="w-3 text-accent" aria-hidden="true">
                      {isSelected ? '✓' : ''}
                    </span>
                    {option.label}
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </div>
      <FieldError id={errorId} message={error} />
    </div>
  )
}

export default function WebinarRegister() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM)
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [whatsappUrl, setWhatsappUrl] = useState('')
  const firstErrorRef = useRef<HTMLDivElement>(null)
  const successRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    document.title = 'Register for the webinar — Market Blueprints'
    return () => {
      document.title = 'Market Blueprints — Gold & Crypto Trading Education'
    }
  }, [])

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
  }

  const errorCount = useMemo(() => Object.keys(errors).length, [errors])

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      window.requestAnimationFrame(() => firstErrorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }))
      return
    }

    const url = buildWhatsAppUrl(form)
    setWhatsappUrl(url)
    setSubmitted(true)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <main className="relative overflow-hidden">
      <BlueprintBackground />
      <Container className="relative">
        <div className="grid gap-12 py-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16 lg:py-16">
          <section aria-labelledby="webinar-heading" className="lg:sticky lg:top-28 lg:self-start">
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
              <span aria-hidden="true" className="h-px w-6 bg-gold/80" />
              {WEBINAR.eyebrow}
            </p>
            <h1 id="webinar-heading" className="mt-5 text-4xl font-semibold leading-[1.08] sm:text-5xl">
              {WEBINAR.title}
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
              {WEBINAR.description}
            </p>

            <dl className="mt-8 grid gap-4 border-t border-line pt-6 sm:grid-cols-2">
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">When</dt>
                <dd className="mt-1.5 text-sm text-foreground">{WEBINAR.dateLabel}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">Format</dt>
                <dd className="mt-1.5 text-sm text-foreground">{WEBINAR.formatLabel}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">Who it is for</dt>
                <dd className="mt-1.5 text-sm text-foreground">{WEBINAR.audienceLabel}</dd>
              </div>
            </dl>

            <ul className="mt-8 flex list-none flex-col gap-3">
              {WEBINAR.topics.map((topic) => (
                <li key={topic} className="flex items-start gap-3 text-sm text-muted">
                  <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 border border-accent/50" />
                  {topic}
                </li>
              ))}
            </ul>
          </section>

          <section
            aria-labelledby="registration-heading"
            className="rounded-card border border-line bg-ink p-6 sm:p-8"
          >
            {submitted ? (
              <div ref={successRef} className="flex scroll-mt-32 flex-col items-start py-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">Registration received</p>
                <h2 id="registration-heading" className="mt-4 text-2xl font-semibold sm:text-3xl">
                  Thank you, {form.firstName.trim()}.
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-base">
                  Your details are ready to send on WhatsApp. Send the message so we can confirm
                  your place and share the joining details for the webinar.
                </p>
                <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row">
                  <Button href={whatsappUrl} target="_blank" rel="noopener noreferrer" size="lg">
                    Send on WhatsApp
                  </Button>
                  <Button href="/" variant="secondary" size="lg">
                    Back to home
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <h2 id="registration-heading" className="text-2xl font-semibold">
                  Register for the webinar
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Share a few details so we can reserve your place and send the session information.
                </p>

                <form className="mt-8 flex flex-col gap-7" onSubmit={onSubmit} noValidate>
                  {errorCount > 0 && (
                    <div
                      ref={firstErrorRef}
                      className="rounded-btn border border-[#ffb4a8]/30 bg-[#ffb4a8]/10 px-4 py-3 text-sm text-[#ffb4a8]"
                      role="alert"
                    >
                      Please check the highlighted fields and try again.
                    </div>
                  )}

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

                  <RadioGroup
                    legend="Trading experience"
                    hint="Recommended"
                    name="experience"
                    value={form.experience}
                    options={TRADING_EXPERIENCE_OPTIONS}
                    onChange={(value) => update('experience', value)}
                  />

                  <RadioGroup
                    legend={
                      <>
                        What type of trading are you interested in?
                        <RequiredMark />
                      </>
                    }
                    name="interest"
                    value={form.interest}
                    options={TRADING_INTEREST_OPTIONS}
                    onChange={(value) => update('interest', value)}
                    error={errors.interest}
                  />

                  <ChallengeSelect
                    value={form.challenge}
                    onChange={(value) => update('challenge', value)}
                    error={errors.challenge}
                  />

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="referral-code" className={labelClass}>
                      Referral code
                      <OptionalMark />
                    </label>
                    <input
                      id="referral-code"
                      name="referralCode"
                      autoComplete="off"
                      placeholder="If someone referred you"
                      value={form.referralCode}
                      onChange={(event) => update('referralCode', event.target.value)}
                      className={`${fieldClass} ${errors.referralCode ? 'border-[#ffb4a8]/50' : ''}`}
                      aria-invalid={Boolean(errors.referralCode)}
                      aria-describedby={errors.referralCode ? 'referral-code-error' : 'referral-code-hint'}
                    />
                    <p id="referral-code-hint" className="text-xs text-muted">
                      Leave this blank if you do not have a referral code.
                    </p>
                    <FieldError id="referral-code-error" message={errors.referralCode} />
                  </div>

                  <label className="flex cursor-pointer items-start gap-3 rounded-sm text-sm leading-relaxed text-foreground focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent">
                    <span
                      className={`mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                        form.marketingOptIn ? 'border-accent bg-accent' : 'border-line-strong'
                      }`}
                    >
                      {form.marketingOptIn && <span className="h-1.5 w-1.5 rounded-full bg-navy" />}
                    </span>
                    <input
                      type="checkbox"
                      checked={form.marketingOptIn}
                      onChange={(event) => update('marketingOptIn', event.target.checked)}
                      className="sr-only"
                    />
                    <span>
                      I agree to receive future trading education and course updates through email or
                      WhatsApp.
                      <span className="mt-1 block text-muted">(Optional)</span>
                    </span>
                  </label>

                  <Button type="submit" size="lg" className="w-full">
                    Register for the webinar
                  </Button>

                  <p className="text-xs leading-relaxed text-faint">
                    By registering, you acknowledge the{' '}
                    <Link
                      to="/privacy-policy"
                      className="text-muted underline decoration-line-strong underline-offset-4 hover:text-foreground hover:decoration-accent"
                    >
                      Privacy Policy
                    </Link>{' '}
                    and webinar terms. Registration-related communications will be sent separately.
                  </p>
                </form>
              </>
            )}
          </section>
        </div>
      </Container>
    </main>
  )
}
