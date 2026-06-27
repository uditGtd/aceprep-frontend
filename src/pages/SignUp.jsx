import { useState } from 'react'
import { FaEye, FaEyeSlash } from 'react-icons/fa'
import AuthLayout from '../components/AuthLayout/AuthLayout.jsx'

const INITIAL_FORM = { name: '', email: '', password: '', confirmPassword: '' }

function SignUp() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
  }

  return (
    <AuthLayout
      image="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1000&q=80"
      quote="50,000+ learners are already building in-demand skills with LearnUp."
      author="Join the community today"
      topLinkLabel="Already have an account?"
      topLinkText="Sign In"
      topLinkTo="/login"
    >
      <div className="auth-form__heading">
        <h1>Create Your Account</h1>
        <p>Start your learning journey with Ace Prep today.</p>
      </div>

      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="auth-form__field">
          <label htmlFor="signup-name">Full Name</label>
          <input
            id="signup-name"
            type="text"
            name="name"
            placeholder="Your full name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="auth-form__field">
          <label htmlFor="signup-email">Email Address</label>
          <input
            id="signup-email"
            type="email"
            name="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="auth-form__field">
          <label htmlFor="signup-password">Password</label>
          <div className="auth-form__password">
            <input
              id="signup-password"
              type={showPassword ? 'text' : 'password'}
              name="password"
              placeholder="Create a password"
              value={form.password}
              onChange={handleChange}
              required
            />
            <button
              type="button"
              className="auth-form__password-toggle"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <FaEyeSlash size={15} /> : <FaEye size={15} />}
            </button>
          </div>
        </div>

        <div className="auth-form__field">
          <label htmlFor="signup-confirm-password">Confirm Password</label>
          <div className="auth-form__password">
            <input
              id="signup-confirm-password"
              type={showConfirmPassword ? 'text' : 'password'}
              name="confirmPassword"
              placeholder="Re-enter your password"
              value={form.confirmPassword}
              onChange={handleChange}
              required
            />
            <button
              type="button"
              className="auth-form__password-toggle"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
            >
              {showConfirmPassword ? <FaEyeSlash size={15} /> : <FaEye size={15} />}
            </button>
          </div>
        </div>

        <label className="auth-form__checkbox">
          <input type="checkbox" required />
          I agree to the Terms of Service and Privacy Policy
        </label>

        <button type="submit" className="btn btn--primary auth-form__submit">
          Create Account
        </button>
      </form>
    </AuthLayout>
  )
}

export default SignUp
