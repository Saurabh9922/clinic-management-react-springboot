import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import AuthLayout from '../layouts/AuthLayout'
import Alert from '../components/Alert'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const { state } = useLocation()
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  if (user) return <Navigate to={user.role === 'ADMIN' ? '/admin/dashboard' : '/dashboard'} replace />

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!form.username.trim() || !form.password) return setError(true)
    setSubmitting(true)
    setError(false)
    try {
      const u = await login(form.username.trim(), form.password)
      navigate(u.role === 'ADMIN' ? '/admin/dashboard' : '/dashboard', { replace: true })
    } catch {
      setError(true)
      setSubmitting(false)
    }
  }

  return (
    <AuthLayout>
      <div className="card">
        <div className="card-header text-white text-center py-4">
          <i className="bi bi-hospital fs-1"></i>
          <h3 className="mt-2 mb-0 fw-bold">Clinic Portal</h3>
          <p className="mb-0 opacity-75">Sign in to your account</p>
        </div>
        <div className="card-body p-4">
          {state?.registered && <Alert type="success" icon="check-circle" dismissible>Registration successful! Please login.</Alert>}
          {error && <Alert type="danger" icon="exclamation-triangle" dismissible>Invalid username or password.</Alert>}
          {state?.loggedOut && <Alert type="info" icon="box-arrow-left" dismissible>You have been logged out successfully.</Alert>}

          <form onSubmit={onSubmit}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Username</label>
              <div className="input-group">
                <span className="input-group-text"><i className="bi bi-person"></i></span>
                <input type="text" className="form-control" placeholder="Enter username" required autoFocus
                  value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />
              </div>
            </div>
            <div className="mb-4">
              <label className="form-label fw-semibold">Password</label>
              <div className="input-group">
                <span className="input-group-text"><i className="bi bi-lock"></i></span>
                <input type="password" className="form-control" placeholder="Enter password" required
                  value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
              </div>
            </div>
            <div className="d-grid">
              <button type="submit" className="btn btn-primary btn-lg fw-semibold" disabled={submitting}>
                <i className="bi bi-box-arrow-in-right me-2"></i>{submitting ? 'Signing in...' : 'Login'}
              </button>
            </div>
          </form>

          <hr className="my-4" />
          <p className="text-center mb-0">
            Don't have an account? <Link to="/register" className="text-primary fw-semibold">Register here</Link>
          </p>
        </div>
      </div>
    </AuthLayout>
  )
}
