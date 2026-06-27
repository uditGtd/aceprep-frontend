import { useState } from 'react'
import { FaEye, FaEyeSlash } from 'react-icons/fa'
import AuthLayout from '../components/AuthLayout/AuthLayout.jsx'

function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)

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
      quote="LearnUp helped me pass my certification exam on the first try."
      author="Riley James, Pro Member"
      topLinkLabel="Don't have an account?"
      topLinkText="Sign Up"
      topLinkTo="/signup"
    >
      <div className="auth-form__heading" style={{display: 'flex', justifyContent: 'center', flexDirection: 'column', alignItems: 'center'}}>
        <h1>Welcome Back</h1>
        <p>Log in to continue your learning journey.</p>
      </div>

      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="auth-form__field">
          <label htmlFor="login-email">Email Address</label>
          <input
            id="login-email"
            type="email"
            name="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="auth-form__field">
          <label htmlFor="login-password">Password</label>
          <div className="auth-form__password">
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              name="password"
              placeholder="Enter your password"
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

        <div className="auth-form__row">
          <label className="auth-form__checkbox">
            <input type="checkbox" />
            Remember me
          </label>
          <a href="#">Forgot Password?</a>
        </div>

        <button type="submit" className="btn btn--primary auth-form__submit">
          Log In
        </button>
      </form>
    </AuthLayout>
  )
}

export default Login
