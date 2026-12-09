import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const PATIENT_LINKS = [
  ['/dashboard', 'house', 'Dashboard'],
  ['/predict', 'activity', 'Predict'],
  ['/book', 'calendar-plus', 'Book'],
  ['/appointments', 'journal-medical', 'Appointments'],
]
const ADMIN_LINKS = [
  ['/admin/dashboard', 'speedometer2', 'Dashboard'],
  ['/admin/doctors', 'people', 'Doctors'],
  ['/admin/appointments', 'journal-medical', 'Appointments'],
  ['/admin/patients', 'person-lines-fill', 'Patients'],
]

/** Top navigation shown on every logged-in page. */
export default function Navbar() {
  const { user, logout } = useAuth()
  const admin = user?.role === 'ADMIN'
  const links = admin ? ADMIN_LINKS : PATIENT_LINKS

  return (
    <nav className={`app-nav ${admin ? 'app-nav-admin' : ''}`}>
      <div className="container d-flex align-items-center flex-wrap gap-2 py-2">
        <span className="app-brand">
          <i className={`bi ${admin ? 'bi-shield-fill-check' : 'bi-hospital'} me-2`}></i>
          {admin ? 'Admin Panel' : 'Clinic Portal'}
        </span>
        <div className="app-links d-flex gap-1 ms-md-4 flex-grow-1">
          {links.map(([to, icon, label]) => (
            <NavLink key={to} to={to} className="app-link">
              <i className={`bi bi-${icon} me-1`}></i>{label}
            </NavLink>
          ))}
        </div>
        <div className="d-flex align-items-center gap-3">
          {admin ? (
            <span className="app-user"><i className="bi bi-person-badge me-1"></i>{user?.username}</span>
          ) : (
            <NavLink to="/profile" className="app-user text-decoration-none">
              <i className="bi bi-person-circle me-1"></i>{user?.username}
            </NavLink>
          )}
          <button className="btn btn-outline-light btn-sm" onClick={() => logout()}>
            <i className="bi bi-box-arrow-right me-1"></i>Logout
          </button>
        </div>
      </div>
    </nav>
  )
}
