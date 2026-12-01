import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import medhelpLogo from '../../assets/medhelp-logo.png'
import './ForgotPassword.css'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const recoveryFeatures = [
  {
    title: 'Secure Account Recovery',
    detail: 'Your account stays protected',
    icon: (
      <>
        <rect x="4" y="10" width="16" height="11" rx="2" />
        <path d="M8 10V7a4 4 0 1 1 8 0v3m-4 5v2" />
      </>
    )
  },
  {
    title: 'Fast Password Reset',
    detail: 'Get back to care in moments',
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    )
  },
  {
    title: 'Protected User Data',
    detail: 'Privacy comes first',
    icon: (
      <>
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    )
  }
]

function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [touched, setTouched] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const emailError = !email.trim()
    ? 'Email address is required.'
    : !emailPattern.test(email.trim())
      ? 'Enter a valid email address.'
      : ''
  const isEmailValid = !emailError
  const showEmailError = touched && Boolean(emailError)

  const handleSubmit = (event) => {
    event.preventDefault()
    setTouched(true)
    if (!isEmailValid) return

    setSubmitted(true)
  }

  return (
    <main className="forgot-page">
      <section className="forgot-intro" aria-labelledby="forgot-welcome-title">
        <div className="forgot-intro-glow forgot-intro-glow-blue" />
        <div className="forgot-intro-glow forgot-intro-glow-purple" />

        <motion.a
          className="forgot-brand"
          href="/"
          aria-label="MedHelp home"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <img src={medhelpLogo} alt="MedHelp AI Healthcare Chatbot" />
        </motion.a>

        <div className="forgot-intro-content">
          <motion.div
            className="forgot-welcome"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
          >
            <span className="forgot-eyebrow">
              <i />
              HERE TO HELP, EVERY STEP
            </span>
            <h1 id="forgot-welcome-title">Forgot Your <span>Password?</span></h1>
            <p>Don&apos;t worry. Enter your email and we&apos;ll send you a password reset link.</p>
          </motion.div>

          <motion.div
            className="forgot-illustration"
            aria-hidden="true"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="forgot-orbit forgot-orbit-one" />
            <div className="forgot-orbit forgot-orbit-two" />
            <div className="forgot-illustration-glow" />
            <div className="forgot-lock-card">
              <div className="forgot-lock-sheen" />
              <div className="forgot-lock-icon">
                <svg viewBox="0 0 88 88">
                  <path d="M27 39v-9a17 17 0 0 1 34 0v9" />
                  <rect x="18" y="39" width="52" height="38" rx="10" />
                  <circle cx="44" cy="55" r="4" />
                  <path d="M44 59v7" />
                </svg>
              </div>
              <span className="forgot-lock-label"><i /> ACCOUNT PROTECTED</span>
              <div className="forgot-lock-lines">
                <span />
                <span />
                <span />
              </div>
            </div>
            <span className="forgot-float-tag forgot-float-tag-top">
              <svg viewBox="0 0 24 24"><path d="m5 12 4 4L19 6" /></svg>
              Identity verified
            </span>
            <span className="forgot-float-tag forgot-float-tag-bottom">
              <svg viewBox="0 0 24 24"><path d="M12 3v18M3 12h18" /></svg>
              Secure recovery
            </span>
          </motion.div>

          <motion.ul
            className="forgot-feature-list"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } }
            }}
          >
            {recoveryFeatures.map((feature) => (
              <motion.li
                key={feature.title}
                variants={{
                  hidden: { opacity: 0, x: -12 },
                  visible: { opacity: 1, x: 0 }
                }}
                transition={{ duration: 0.4 }}
              >
                <span className="forgot-feature-icon">
                  <svg viewBox="0 0 24 24">{feature.icon}</svg>
                </span>
                <span className="forgot-feature-copy">
                  <b>{feature.title}</b>
                  <small>{feature.detail}</small>
                </span>
                <svg className="forgot-feature-check" viewBox="0 0 24 24">
                  <path d="m5 12 4 4L19 6" />
                </svg>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        <p className="forgot-privacy-note">
          <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></svg>
          Your health information remains private.
        </p>
      </section>

      <section className="forgot-panel" aria-labelledby="forgot-card-title">
        <motion.div
          className="forgot-card"
          initial={{ opacity: 0, y: 24, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <AnimatePresence mode="wait" initial={false}>
            {submitted ? (
              <motion.div
                className="forgot-success"
                key="forgot-success"
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
              >
                <span className="forgot-success-icon">
                  <svg viewBox="0 0 24 24"><path d="m5 12 4 4L19 6" /></svg>
                </span>
                <span className="forgot-card-kicker">REQUEST CONFIRMED</span>
                <h2 id="forgot-card-title">Check Your Inbox</h2>
                <p className="forgot-success-message">Password reset link sent successfully.</p>
                <p className="forgot-success-detail">
                  Please check your email inbox{email ? <> at <strong>{email}</strong></> : ''}.
                </p>
                <a className="forgot-back-button" href="/login">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m7 7-7-7 7-7" /></svg>
                  Back to Login
                </a>
                <p className="forgot-login-link">
                  Remember your password? <a href="/login">Log In</a>
                </p>
              </motion.div>
            ) : (
              <motion.div
                className="forgot-form-view"
                key="forgot-form"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <header className="forgot-card-heading">
                  <span className="forgot-mobile-mark" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M12 3v18M3 12h18" />
                    </svg>
                  </span>
                  <span className="forgot-card-kicker">ACCOUNT RECOVERY</span>
                  <h2 id="forgot-card-title">Reset Your Password</h2>
                  <p>Enter the email address associated with your account.</p>
                </header>

                <form className="forgot-form" onSubmit={handleSubmit} noValidate>
                  <div className="forgot-field">
                    <label htmlFor="forgot-email">Email Address <span>*</span></label>
                    <input
                      id="forgot-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={email}
                      aria-invalid={Boolean(showEmailError)}
                      aria-describedby={showEmailError ? 'forgot-email-error' : undefined}
                      onChange={(event) => setEmail(event.target.value)}
                      onBlur={() => setTouched(true)}
                    />
                    {showEmailError && (
                      <span className="forgot-error" id="forgot-email-error">
                        {emailError}
                      </span>
                    )}
                  </div>

                  <button className="forgot-submit" type="submit" disabled={!isEmailValid}>
                    Send Reset Link
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
                  </button>
                </form>

                <p className="forgot-login-link">
                  Remember your password? <a href="/login">Log In</a>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
        <p className="forgot-panel-footer">© {new Date().getFullYear()} MedHelp AI. Made for better care.</p>
      </section>
    </main>
  )
}

export default ForgotPassword
