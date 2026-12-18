import { useState } from 'react'
import { ArrowRight, CheckSquare, Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { getApiErrorMessage } from '../services/api'

function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await login(form)
      navigate('/dashboard', { replace: true })
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'Unable to sign in. Please try again.'))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-showcase">
        <Link to="/login" className="auth-brand">
          <span className="brand-mark"><CheckSquare size={21} strokeWidth={2.5} /></span>
          <span>TaskFlow</span>
        </Link>
        <div className="showcase-copy">
          <span className="eyebrow">YOUR DAY, IN FLOW</span>
          <h1>Make room for<br /><span>what matters.</span></h1>
          <p>Bring your tasks together, find your focus, and make meaningful progress every day.</p>
        </div>
        <div className="showcase-note">
          <span className="note-check"><CheckSquare size={18} /></span>
          <span>One clear next step can change your whole day.</span>
        </div>
        <div className="showcase-orb orb-one" />
        <div className="showcase-orb orb-two" />
      </section>
      <section className="auth-form-side">
        <div className="auth-form-wrap">
          <div className="auth-mobile-brand">
            <span className="brand-mark"><CheckSquare size={20} /></span>
            <span>TaskFlow</span>
          </div>
          <div className="auth-heading">
            <span className="eyebrow">WELCOME BACK</span>
            <h2>Sign in to your account</h2>
            <p>Pick up right where you left off.</p>
          </div>
          {error && <div className="form-alert" role="alert">{error}</div>}
          <form className="auth-form" onSubmit={handleSubmit}>
            <label htmlFor="login-email">Email address</label>
            <div className="input-wrap">
              <Mail size={18} />
              <input
                id="login-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={updateField}
                required
              />
            </div>
            <label htmlFor="login-password">Password</label>
            <div className="input-wrap">
              <LockKeyhole size={18} />
              <input
                id="login-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="Enter your password"
                value={form.password}
                onChange={updateField}
                required
              />
              <button
                type="button"
                className="input-icon-button"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
            <button className="primary-button auth-submit" type="submit" disabled={submitting}>
              {submitting ? 'Signing in…' : 'Sign in'}
              {!submitting && <ArrowRight size={17} />}
            </button>
          </form>
          <p className="auth-switch">New to TaskFlow? <Link to="/register">Create an account</Link></p>
          <p className="auth-legal">By continuing, you agree to use TaskFlow responsibly.</p>
        </div>
      </section>
    </main>
  )
}

export default Login
