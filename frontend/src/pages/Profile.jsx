import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import AppLayout from '../layouts/AppLayout'
import Alert from '../components/Alert'
import Loading from '../components/Loading'
import { appointmentService } from '../services/clinicService'
import { errorMessage } from '../utils/format'

export default function Profile() {
  const [profile, setProfile] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    appointmentService.profile().then(setProfile).catch((e) => setError(errorMessage(e)))
  }, [])

  return (
    <AppLayout pageClass="page-profile">
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="mb-3">
              <Link to="/dashboard" className="btn btn-outline-secondary btn-sm">
                <i className="bi bi-arrow-left me-1"></i>Back to Dashboard
              </Link>
            </div>
            {error && <Alert type="danger" icon="exclamation-triangle">{error}</Alert>}
            {!profile && !error && <Loading />}
            {profile && (
              <div className="card p-4 text-center">
                <div style={{ width: 70, height: 70, borderRadius: '50%', background: '#e8f0fe', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                  <i className="bi bi-person-fill text-primary" style={{ fontSize: '2rem' }}></i>
                </div>
                <h4 className="fw-bold">{profile.username}</h4>
                <span className="badge bg-primary bg-opacity-10 text-primary mx-auto" style={{ fontSize: '.82rem', padding: '6px 14px', borderRadius: 20 }}>{profile.role}</span>
                <hr />
                <p className="mb-1 text-muted small">Total appointments</p>
                <h3 className="fw-bold text-primary mb-3">{profile.appointmentCount}</h3>
                <Link to="/appointments" className="btn btn-primary btn-sm fw-semibold">
                  <i className="bi bi-journal-medical me-1"></i>My Appointments
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
