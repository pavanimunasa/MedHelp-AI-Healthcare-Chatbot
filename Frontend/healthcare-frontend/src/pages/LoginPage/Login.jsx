import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import './Login.css'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function LoginModal({ isOpen, onClose }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')
  const [touched, setTouched] = useState({ email: false, password: false })
  const emailInputRef = useRef(null)
  const onCloseRef = useRef(onClose)
  const submitTimerRef = useRef(null)

  const handleClose = useCallback(() => {
    if (submitTimerRef.current) window.clearTimeout(submitTimerRef.current)
    setLoading(false)
    setStatusMessage('')
    onClose()
  }, [onClose])

  useEffect(() => {
    onCloseRef.current = handleClose
  }, [handleClose])

  const emailError = !email
    ? 'Email is required.'
    : !emailPattern.test(email)
      ? 'Enter a valid email address.'
      : ''
  const passwordError = !password
    ? 'Password is required.'
    : password.length < 8
      ? 'Password must be at least 8 characters.'
      : ''
  const isFormValid = !emailError && !passwordError

  useEffect(() => {
    if (!isOpen) return undefined

    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    emailInputRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onCloseRef.current()
        return
      }

      if (event.key !== 'Tab') return

      const dialog = document.querySelector('.login-modal')
      if (!dialog) return

      const focusableElements = dialog.querySelectorAll(
        'button:not([disabled]), input:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
      )
      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]

      if (!firstElement || !lastElement) return

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault()
        lastElement.focus()
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault()
        firstElement.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      if (previousFocus instanceof HTMLElement && previousFocus.getClientRects().length > 0) {
        previousFocus.focus()
      } else if (previousFocus instanceof HTMLElement && previousFocus.closest('.nav-links')) {
        document.querySelector('.menu-toggle')?.focus()
      }
      if (submitTimerRef.current) window.clearTimeout(submitTimerRef.current)
    }
  }, [isOpen])

  const handleSubmit = (event) => {
    event.preventDefault()
    setTouched({ email: true, password: true })
    if (!isFormValid || loading) return

    setStatusMessage('')
    setLoading(true)
    submitTimerRef.current = window.setTimeout(() => {
      setLoading(false)
      setStatusMessage('This frontend demo does not authenticate accounts.')
    }, 900)
  }

  const showUnavailableMessage = (service) => {
    setStatusMessage(`${service} sign-in is not connected in this demo.`)
  }

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="login-overlay"
          key="login-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) handleClose()
          }}
        >
          <motion.section
            className="login-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="login-title"
            aria-describedby="login-description"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button
              className="login-close"
              type="button"
              onClick={handleClose}
              aria-label="Close login dialog"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>

            <div className="login-heading">
              <span className="login-mark" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M12 3v18M3 12h18" />
                  <circle cx="12" cy="12" r="9" />
                </svg>
              </span>
              <h1 id="login-title">Welcome Back</h1>
              <p id="login-description">Sign in to continue to MedHelp</p>
            </div>

            <form className="login-form" onSubmit={handleSubmit} noValidate>
              <div className="login-field">
                <label htmlFor="login-email">Email Address</label>
                <input
                  ref={emailInputRef}
                  id="login-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  aria-invalid={Boolean(touched.email && emailError)}
                  aria-describedby={touched.email && emailError ? 'login-email-error' : undefined}
                  onChange={(event) => {
                    setEmail(event.target.value)
                    setStatusMessage('')
                  }}
                  onBlur={() => setTouched((current) => ({ ...current, email: true }))}
                />
                {touched.email && emailError && (
                  <span className="login-error" id="login-email-error">
                    {emailError}
                  </span>
                )}
              </div>

              <div className="login-field">
                <label htmlFor="login-password">Password</label>
                <div className="login-password-wrap">
                  <input
                    id="login-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={password}
                    aria-invalid={Boolean(touched.password && passwordError)}
                    aria-describedby={
                      touched.password && passwordError ? 'login-password-error' : undefined
                    }
                    onChange={(event) => {
                      setPassword(event.target.value)
                      setStatusMessage('')
                    }}
                    onBlur={() => setTouched((current) => ({ ...current, password: true }))}
                  />
                  <button
                    className="login-password-toggle"
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    aria-pressed={showPassword}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
                {touched.password && passwordError && (
                  <span className="login-error" id="login-password-error">
                    {passwordError}
                  </span>
                )}
              </div>

              <div className="login-options">
                <label className="login-remember">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(event) => setRememberMe(event.target.checked)}
                  />
                  <span>Remember Me</span>
                </label>
                <button
                  className="login-text-button"
                  type="button"
                  onClick={() => window.location.assign('/forgot-password')}
                >
                  Forgot Password?
                </button>
              </div>

              <button
                className="login-submit"
                type="submit"
                disabled={!isFormValid || loading}
              >
                {loading ? (
                  <>
                    <span className="login-spinner" aria-hidden="true" />
                    Signing in...
                  </>
                ) : (
                  'Login'
                )}
              </button>

              <div className="login-divider"><span>OR</span></div>

              <div className="login-providers">
                <button
                  className="login-provider"
                  type="button"
                  onClick={() => showUnavailableMessage('Google')}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M21.6 12.23c0-.71-.06-1.39-.18-2.05H12v3.88h5.38a4.6 4.6 0 0 1-2 3.02v2.52h3.24c1.9-1.75 2.98-4.33 2.98-7.37Z" fill="currentColor" />
                    <path d="M12 22c2.7 0 4.96-.9 6.61-2.4l-3.24-2.52c-.9.6-2.04.96-3.37.96-2.6 0-4.8-1.76-5.58-4.12H3.08v2.6A10 10 0 0 0 12 22Z" fill="currentColor" opacity=".8" />
                    <path d="M6.42 13.92a6 6 0 0 1 0-3.84v-2.6H3.08a10 10 0 0 0 0 9.04l3.34-2.6Z" fill="currentColor" opacity=".65" />
                    <path d="M12 5.96c1.47 0 2.79.5 3.82 1.5l2.86-2.86C16.95 2.97 14.7 2 12 2a10 10 0 0 0-8.92 5.48l3.34 2.6C7.2 7.72 9.4 5.96 12 5.96Z" fill="currentColor" opacity=".9" />
                  </svg>
                  Continue with Google
                </button>
                <button
                  className="login-provider"
                  type="button"
                  onClick={() => showUnavailableMessage('GitHub')}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="currentColor" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.61-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.84.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0 1 12 6.82c.85 0 1.7.11 2.5.34 1.91-1.29 2.74-1.02 2.74-1.02.55 1.38.2 2.4.1 2.65.65.7 1.03 1.59 1.03 2.68 0 3.85-2.33 4.7-4.56 4.95.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
                  </svg>
                  Continue with GitHub
                </button>
              </div>

              <p className="login-signup">
                Don&apos;t have an account?{' '}
                <button
                  className="login-text-button"
                  type="button"
                  onClick={() => window.location.assign('/register')}
                >
                  Sign Up
                </button>
              </p>
              {statusMessage && (
                <p className="login-status" role="status">{statusMessage}</p>
              )}
            </form>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}

export default LoginModal
