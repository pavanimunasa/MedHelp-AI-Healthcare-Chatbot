import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import medhelpLogo from '../../assets/medhelp-logo.png'
import './Register.css'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const phonePattern = /^\+?[\d\s()-]{7,20}$/

const features = [
  {
    title: 'AI Healthcare Assistant',
    icon: (
      <>
        <path d="M12 3v2m0 14v2M3 12h2m14 0h2" />
        <rect x="6" y="6" width="12" height="12" rx="4" />
        <path d="M9 10h.01M15 10h.01M9 14h6" />
      </>
    )
  },
  {
    title: 'Secure Medical Records',
    icon: (
      <>
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    )
  },
  {
    title: '24/7 Smart Health Guidance',
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2M3 12h2m14 0h2" />
      </>
    )
  }
]

const countries = [
  'Australia',
  'Brazil',
  'Canada',
  'France',
  'Germany',
  'India',
  'Japan',
  'United Kingdom',
  'United States'
]

function getPasswordStrength(password) {
  if (!password) return 0

  return [
    password.length >= 8,
    /[a-z]/.test(password) && /[A-Z]/.test(password),
    /\d/.test(password),
    /[^A-Za-z0-9]/.test(password)
  ].filter(Boolean).length
}

function Register() {
  const [values, setValues] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    country: '',
    gender: '',
    dateOfBirth: ''
  })
  const [touched, setTouched] = useState({})
  const [agreed, setAgreed] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')

  useEffect(() => {
    if (!loading) return undefined

    const timer = window.setTimeout(() => {
      setLoading(false)
      setStatusMessage('This demo does not create or save accounts.')
    }, 850)

    return () => window.clearTimeout(timer)
  }, [loading])

  const today = new Date()
  const maxDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0')
  ].join('-')

  const errors = {
    fullName: !values.fullName.trim()
      ? 'Full name is required.'
      : values.fullName.trim().length < 2
        ? 'Enter at least 2 characters.'
        : '',
    email: !values.email.trim()
      ? 'Email address is required.'
      : !emailPattern.test(values.email.trim())
        ? 'Enter a valid email address.'
        : '',
    phone: !values.phone.trim()
      ? 'Phone number is required.'
      : !phonePattern.test(values.phone.trim()) || values.phone.replace(/\D/g, '').length < 7
        ? 'Enter a valid phone number.'
        : '',
    password: !values.password
      ? 'Password is required.'
      : values.password.length < 8
        ? 'Use at least 8 characters.'
        : '',
    confirmPassword: !values.confirmPassword
      ? 'Please confirm your password.'
      : values.confirmPassword !== values.password
        ? 'Passwords do not match.'
        : '',
    country: values.country ? '' : 'Please select your country.',
    gender: values.gender ? '' : 'Please select an option.',
    dateOfBirth: !values.dateOfBirth
      ? 'Date of birth is required.'
      : values.dateOfBirth > maxDate
        ? 'Date of birth cannot be in the future.'
        : ''
  }

  const isFormValid = Object.values(errors).every((error) => !error)
  const passwordStrength = getPasswordStrength(values.password)
  const strengthLabels = ['Enter a password', 'Weak', 'Fair', 'Good', 'Strong']

  const updateValue = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setStatusMessage('')
  }

  const handleBlur = (event) => {
    setTouched((current) => ({ ...current, [event.target.name]: true }))
  }

  const fieldError = (name) => touched[name] && errors[name]

  const handleSubmit = (event) => {
    event.preventDefault()
    setTouched(Object.keys(values).reduce((fields, name) => ({ ...fields, [name]: true }), {}))
    if (!isFormValid || !agreed || loading) return

    setStatusMessage('')
    setLoading(true)
  }

  const renderError = (name) => (
    fieldError(name) ? (
      <span className="register-error" id={`register-${name}-error`}>
        {errors[name]}
      </span>
    ) : null
  )

  return (
    <main className="register-page">
      <section className="register-intro" aria-labelledby="register-welcome">
        <div className="register-intro-glow register-intro-glow-one" />
        <div className="register-intro-glow register-intro-glow-two" />

        <motion.a
          className="register-brand"
          href="/"
          aria-label="MedHelp home"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <img src={medhelpLogo} alt="MedHelp AI Healthcare Chatbot" />
        </motion.a>

        <div className="register-intro-content">
          <motion.div
            className="register-welcome"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
          >
            <span className="register-eyebrow">
              <span className="register-eyebrow-pulse" />
              YOUR HEALTH, IN GOOD HANDS
            </span>
            <h1 id="register-welcome">Welcome to <span>MedHelp</span></h1>
            <p>Your intelligent healthcare companion powered by AI.</p>
          </motion.div>

          <motion.div
            className="register-illustration"
            aria-hidden="true"
            animate={{ y: [0, -9, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="register-orbit register-orbit-one" />
            <div className="register-orbit register-orbit-two" />
            <div className="register-illustration-glow" />
            <div className="register-ai-card">
              <div className="register-ai-scanline" />
              <svg className="register-ai-heart" viewBox="0 0 120 120" fill="none">
                <path d="M60 103S18 78 18 47c0-17 12-29 28-29 9 0 17 5 22 13 5-8 13-13 22-13 16 0 28 12 28 29 0 31-42 56-42 56Z" />
                <path d="M25 61h19l10-17 14 33 11-20h17" />
                <circle cx="60" cy="61" r="52" />
              </svg>
              <span className="register-ai-status"><i /> AI HEALTH ASSISTANT</span>
              <div className="register-ai-metrics">
                <span><b>98.6°</b><small>Temperature</small></span>
                <span><b>72 <em>BPM</em></b><small>Heart rate</small></span>
              </div>
            </div>
            <span className="register-float-badge register-float-badge-top">
              <svg viewBox="0 0 24 24"><path d="m12 3 2 6 6 3-6 2-2 7-2-7-6-2 6-3 2-6Z" /></svg>
              Intelligent care
            </span>
            <span className="register-float-badge register-float-badge-bottom">
              <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></svg>
              Your data stays safe
            </span>
          </motion.div>

          <motion.ul
            className="register-feature-list"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12, delayChildren: 0.28 } }
            }}
          >
            {features.map((feature) => (
              <motion.li
                key={feature.title}
                variants={{
                  hidden: { opacity: 0, x: -12 },
                  visible: { opacity: 1, x: 0 }
                }}
                transition={{ duration: 0.4 }}
              >
                <span className="register-feature-icon">
                  <svg viewBox="0 0 24 24">{feature.icon}</svg>
                </span>
                <span>{feature.title}</span>
                <svg className="register-feature-check" viewBox="0 0 24 24">
                  <path d="m5 12 4 4L19 6" />
                </svg>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        <p className="register-privacy-note">
          <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></svg>
          Private by design. Care you can trust.
        </p>
      </section>

      <section className="register-panel" aria-labelledby="register-title">
        <motion.div
          className="register-card"
          initial={{ opacity: 0, y: 24, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <header className="register-card-heading">
            <span className="register-mobile-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M12 3v18M3 12h18" /></svg>
            </span>
            <span className="register-card-kicker">GET STARTED FOR FREE</span>
            <h2 id="register-title">Create Your Account</h2>
            <p>Join MedHelp and start your healthcare journey.</p>
          </header>

          <form className="register-form" onSubmit={handleSubmit} noValidate>
            <div className="register-fields">
              <div className="register-field register-field-wide">
                <label htmlFor="register-full-name">Full Name <span>*</span></label>
                <input
                  id="register-full-name"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  placeholder="e.g. Alex Morgan"
                  value={values.fullName}
                  aria-invalid={Boolean(fieldError('fullName'))}
                  aria-describedby={fieldError('fullName') ? 'register-fullName-error' : undefined}
                  onChange={updateValue}
                  onBlur={handleBlur}
                />
                {renderError('fullName')}
              </div>

              <div className="register-field">
                <label htmlFor="register-email">Email Address <span>*</span></label>
                <input
                  id="register-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={values.email}
                  aria-invalid={Boolean(fieldError('email'))}
                  aria-describedby={fieldError('email') ? 'register-email-error' : undefined}
                  onChange={updateValue}
                  onBlur={handleBlur}
                />
                {renderError('email')}
              </div>

              <div className="register-field">
                <label htmlFor="register-phone">Phone Number <span>*</span></label>
                <input
                  id="register-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+1 (555) 000-0000"
                  value={values.phone}
                  aria-invalid={Boolean(fieldError('phone'))}
                  aria-describedby={fieldError('phone') ? 'register-phone-error' : undefined}
                  onChange={updateValue}
                  onBlur={handleBlur}
                />
                {renderError('phone')}
              </div>

              <div className="register-field">
                <label htmlFor="register-password">Password <span>*</span></label>
                <div className="register-password-wrap">
                  <input
                    id="register-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    placeholder="At least 8 characters"
                    value={values.password}
                    aria-invalid={Boolean(fieldError('password'))}
                    aria-describedby={fieldError('password') ? 'register-password-error' : 'register-strength'}
                    onChange={updateValue}
                    onBlur={handleBlur}
                  />
                  <button
                    className="register-password-toggle"
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    aria-pressed={showPassword}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
                <div className="register-strength" id="register-strength" aria-live="polite">
                  <span className="register-strength-bars" aria-hidden="true">
                    {[1, 2, 3, 4].map((level) => (
                      <i
                        key={level}
                        className={passwordStrength >= level ? `is-active strength-${passwordStrength}` : ''}
                      />
                    ))}
                  </span>
                  <span>{strengthLabels[passwordStrength]}</span>
                </div>
                {renderError('password')}
              </div>

              <div className="register-field">
                <label htmlFor="register-confirm-password">Confirm Password <span>*</span></label>
                <div className="register-password-wrap">
                  <input
                    id="register-confirm-password"
                    name="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    placeholder="Re-enter your password"
                    value={values.confirmPassword}
                    aria-invalid={Boolean(fieldError('confirmPassword'))}
                    aria-describedby={fieldError('confirmPassword') ? 'register-confirmPassword-error' : undefined}
                    onChange={updateValue}
                    onBlur={handleBlur}
                  />
                  <button
                    className="register-password-toggle"
                    type="button"
                    onClick={() => setShowConfirmPassword((visible) => !visible)}
                    aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                    aria-pressed={showConfirmPassword}
                  >
                    {showConfirmPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
                {renderError('confirmPassword')}
              </div>

              <div className="register-field">
                <label htmlFor="register-country">Country <span>*</span></label>
                <select
                  id="register-country"
                  name="country"
                  autoComplete="country-name"
                  value={values.country}
                  aria-invalid={Boolean(fieldError('country'))}
                  aria-describedby={fieldError('country') ? 'register-country-error' : undefined}
                  onChange={updateValue}
                  onBlur={handleBlur}
                >
                  <option value="">Select country</option>
                  {countries.map((country) => <option key={country} value={country}>{country}</option>)}
                </select>
                {renderError('country')}
              </div>

              <div className="register-field">
                <label htmlFor="register-gender">Gender <span>*</span></label>
                <select
                  id="register-gender"
                  name="gender"
                  value={values.gender}
                  aria-invalid={Boolean(fieldError('gender'))}
                  aria-describedby={fieldError('gender') ? 'register-gender-error' : undefined}
                  onChange={updateValue}
                  onBlur={handleBlur}
                >
                  <option value="">Select gender</option>
                  <option value="female">Female</option>
                  <option value="male">Male</option>
                  <option value="non-binary">Non-binary</option>
                  <option value="prefer-not-to-say">Prefer not to say</option>
                  <option value="self-describe">Self-describe</option>
                </select>
                {renderError('gender')}
              </div>

              <div className="register-field">
                <label htmlFor="register-date-of-birth">Date of Birth <span>*</span></label>
                <input
                  id="register-date-of-birth"
                  name="dateOfBirth"
                  type="date"
                  autoComplete="bday"
                  max={maxDate}
                  value={values.dateOfBirth}
                  aria-invalid={Boolean(fieldError('dateOfBirth'))}
                  aria-describedby={fieldError('dateOfBirth') ? 'register-dateOfBirth-error' : undefined}
                  onChange={updateValue}
                  onBlur={handleBlur}
                />
                {renderError('dateOfBirth')}
              </div>
            </div>

            <label className="register-terms">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(event) => {
                  setAgreed(event.target.checked)
                  setStatusMessage('')
                }}
              />
              <span className="register-custom-check" aria-hidden="true">
                <svg viewBox="0 0 16 16"><path d="m3 8 3 3 7-7" /></svg>
              </span>
              <span>
                I agree to the <a href="#terms">Terms &amp; Conditions</a> and{' '}
                <a href="#privacy">Privacy Policy</a>.
              </span>
            </label>

            <button className="register-submit" type="submit" disabled={!isFormValid || !agreed || loading}>
              {loading ? (
                <>
                  <span className="register-spinner" aria-hidden="true" />
                  Creating account...
                </>
              ) : (
                <>
                  Create Account
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
                </>
              )}
            </button>

            <div className="register-divider"><span>OR</span></div>

            <div className="register-social">
              <button type="button" className="register-social-button">
                <svg className="register-google-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="currentColor" d="M21.6 12.23c0-.71-.06-1.39-.18-2.05H12v3.88h5.38a4.6 4.6 0 0 1-2 3.02v2.52h3.24c1.9-1.75 2.98-4.33 2.98-7.37Z" />
                  <path fill="currentColor" opacity=".8" d="M12 22c2.7 0 4.96-.9 6.61-2.4l-3.24-2.52c-.9.6-2.04.96-3.37.96-2.6 0-4.8-1.76-5.58-4.12H3.08v2.6A10 10 0 0 0 12 22Z" />
                  <path fill="currentColor" opacity=".65" d="M6.42 13.92a6 6 0 0 1 0-3.84v-2.6H3.08a10 10 0 0 0 0 9.04l3.34-2.6Z" />
                  <path fill="currentColor" opacity=".9" d="M12 5.96c1.47 0 2.79.5 3.82 1.5l2.86-2.86C16.95 2.97 14.7 2 12 2a10 10 0 0 0-8.92 5.48l3.34 2.6C7.2 7.72 9.4 5.96 12 5.96Z" />
                </svg>
                Continue with Google
              </button>
              <button type="button" className="register-social-button">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="currentColor" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.61-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.84.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0 1 12 6.82c.85 0 1.7.11 2.5.34 1.91-1.29 2.74-1.02 2.74-1.02.55 1.38.2 2.4.1 2.65.65.7 1.03 1.59 1.03 2.68 0 3.85-2.33 4.7-4.56 4.95.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
                </svg>
                Continue with GitHub
              </button>
            </div>

            <p className="register-login-link">
              Already have an account? <a href="/login">Log In</a>
            </p>
            <p className="register-status" role="status" aria-live="polite">{statusMessage}</p>
          </form>
        </motion.div>
        <p className="register-panel-footer">© {today.getFullYear()} MedHelp AI. Made for better care.</p>
      </section>
    </main>
  )
}

export default Register
