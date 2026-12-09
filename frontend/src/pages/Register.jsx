import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../layouts/AuthLayout'
import Alert from '../components/Alert'
import { authService } from '../services/clinicService'
import { errorMessage } from '../utils/format'

export default function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!form.username.trim() || !form.password.trim()) return setError('Username and password are required.')
    setSubmitting(true)
    setError('')
    try {
      await authService.register(form.username.trim(), form.password)
      navigate('/login', { state: { registered: true } })
    } catch (err) {
      setError(err.response?.status === 409 ? 'Username already taken. Please choose another.' : errorMessage(err))
      setSubmitting(false)
    }
  }

  return (
    <AuthLayout>
      <div className="card">
        <div className="card-header text-white text-center py-4">
          <i className="bi bi-person-plus fs-1"></i>
          <h3 className="mt-2 mb-0 fw-bold">Create Account</h3>
          <p className="mb-0 opacity-75">Join the Clinic Portal</p>
        </div>
        <div className="card-body p-4">
          {error && <Alert type="danger" icon="exclamation-triangle" dismissible>{error}</Alert>}

          <form onSubmit={onSubmit}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Username</label>
              <div className="input-group">
                <span className="input-group-text"><i className="bi bi-person"></i></span>
                <input type="text" className="form-control" placeholder="Choose a username" required autoFocus
                  value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />
              </div>
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold">Password</label>
              <div className="input-group">
                <span className="input-group-text"><i className="bi bi-lock"></i></span>
                <input type="password" className="form-control" placeholder="Choose a password" required
                  value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
              </div>
            </div>
            <div className="mb-4">
              <label className="form-label fw-semibold">Register As</label>
              <div className="input-group">
                <span className="input-group-text"><i className="bi bi-shield-check"></i></span>
                <select className="form-select" defaultValue="PATIENT">
                  <option value="PATIENT">Patient</option>
                </select>
              </div>
            </div>
            <div className="d-grid">
              <button type="submit" className="btn btn-success btn-lg fw-semibold" disabled={submitting}>
                <i className="bi bi-person-check me-2"></i>{submitting ? 'Registering...' : 'Register'}
              </button>
            </div>
          </form>

          <hr className="my-4" />
          <p className="text-center mb-0">
            Already have an account? <Link to="/login" className="text-primary fw-semibold">Login here</Link>
          </p>
        </div>
      </div>
    </AuthLayout>
  )
}
