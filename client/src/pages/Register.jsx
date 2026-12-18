import { useState } from 'react'
import { ArrowRight, CheckSquare, Eye, EyeOff, LockKeyhole, Mail, UserRound } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { getApiErrorMessage } from '../services/api'

function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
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
      await register(form)
      navigate('/dashboard', { replace: true })
    } catch (requestError) {
      setError(getApiErrorMessage(requestError, 'Unable to create your account. Please try again.'))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-showcase">
        <Link to="/register" className="auth-brand">
          <span className="brand-mark"><CheckSquare size={21} strokeWidth={2.5} /></span>
          <span>TaskFlow</span>
        </Link>
        <div className="showcase-copy">
          <span className="eyebrow">A FRESH START</span>
          <h1>Big goals begin<br /><span>with one task.</span></h1>
          <p>Build a calmer, more intentional way to get things done—one day at a time.</p>
        </div>
        <div className="showcase-note">
          <span className="note-check"><CheckSquare size={18} /></span>
          <span>Your next chapter starts with a simple list.</span>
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
            <span className="eyebrow">GET STARTED</span>
            <h2>Create your account</h2>
            <p>A little structure can make a big difference.</p>
          </div>
          {error && <div className="form-alert" role="alert">{error}</div>}
          <form className="auth-form" onSubmit={handleSubmit}>
            <label htmlFor="register-name">Your name</label>
            <div className="input-wrap">
              <UserRound size={18} />
              <input
                id="register-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Alex Morgan"
                value={form.name}
                onChange={updateField}
                minLength={2}
                maxLength={50}
                required
              />
            </div>
            <label htmlFor="register-email">Email address</label>
            <div className="input-wrap">
              <Mail size={18} />
              <input
                id="register-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={updateField}
                maxLength={254}
                required
              />
            </div>
            <label htmlFor="register-password">Password</label>
            <div className="input-wrap">
              <LockKeyhole size={18} />
              <input
                id="register-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                placeholder="At least 8 characters"
                value={form.password}
                onChange={updateField}
                minLength={8}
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
              {submitting ? 'Creating account…' : 'Create account'}
              {!submitting && <ArrowRight size={17} />}
            </button>
          </form>
          <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
          <p className="auth-legal">Your account is used to securely manage your tasks.</p>
        </div>
      </section>
    </main>
  )
}

export default Register
