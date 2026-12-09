import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import AppLayout from '../../layouts/AppLayout'
import Alert from '../../components/Alert'
import { adminService } from '../../services/clinicService'
import { errorMessage } from '../../utils/format'

const actions = [
  { to: '/admin/add-doctor', icon: 'person-plus', color: 'success', title: 'Add New Doctor',
    text: 'Register a new doctor and generate their time slots automatically.' },
  { to: '/admin/doctors', icon: 'people', color: 'primary', title: 'View All Doctors',
    text: 'See all registered doctors and manage or remove them.' },
  { to: '/admin/appointments', icon: 'journal-medical', color: 'info', title: 'All Appointments',
    text: 'View every booked appointment and cancel when needed.' },
  { to: '/admin/patients', icon: 'person-lines-fill', color: 'warning', title: 'Patient Records',
    text: 'View registered patients and manage their records.' },
]

export default function AdminDashboard() {
  const [stats, setStats] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    adminService.stats().then(setStats).catch((e) => setError(errorMessage(e)))
  }, [])

  return (
    <AppLayout pageClass="page-admin-dashboard">
      <div className="container py-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold text-dark">Admin Dashboard</h2>
          <p className="text-muted">Manage doctors and clinic settings</p>
        </div>
        {error && <Alert type="danger" icon="exclamation-triangle">{error}</Alert>}

        <div className="row g-3 mb-3 justify-content-center">
          <div className="col-md-5">
            <div className="stat-card card p-4 text-center">
              <i className="bi bi-person-badge fs-1 text-danger mb-2"></i>
              <h2 className="fw-bold text-danger">{stats ? stats.totalDoctors : '…'}</h2>
              <p className="text-muted mb-0">Total Doctors</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="stat-card card p-4 text-center">
              <i className="bi bi-clock-history fs-1 text-success mb-2"></i>
              <h2 className="fw-bold text-success">24/7</h2>
              <p className="text-muted mb-0">Portal Uptime</p>
            </div>
          </div>
        </div>
        <div className="row g-3 mb-5 justify-content-center">
          {[['people', 'primary', 'totalPatients', 'Patients'],
            ['journal-medical', 'info', 'totalAppointments', 'Appointments'],
            ['calendar-check', 'warning', 'availableSlots', 'Free Slots']].map(([icon, color, key, label]) => (
            <div className="col-md-3" key={key}>
              <div className="stat-card card p-4 text-center">
                <i className={`bi bi-${icon} fs-1 text-${color} mb-2`}></i>
                <h2 className={`fw-bold text-${color}`}>{stats ? stats[key] : '…'}</h2>
                <p className="text-muted mb-0">{label}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="row g-4 justify-content-center">
          {actions.map((a) => (
            <div className="col-md-5" key={a.to}>
              <Link to={a.to} className="action-card card p-4 text-center d-block">
                <div className={`icon-circle bg-${a.color} bg-opacity-10`}>
                  <i className={`bi bi-${a.icon} text-${a.color}`}></i>
                </div>
                <h5 className="fw-bold">{a.title}</h5>
                <p className="text-muted small mb-0">{a.text}</p>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  )
}
