import { Link, useLocation } from 'react-router-dom'
import AppLayout from '../layouts/AppLayout'
import Alert from '../components/Alert'
import { useAuth } from '../context/AuthContext'

const cards = [
  { to: '/predict', icon: 'activity', color: 'primary', title: 'Predict Disease',
    text: 'Select your symptoms and get an AI-based disease prediction with doctor recommendations.' },
  { to: '/book', icon: 'calendar-plus', color: 'success', title: 'Book Appointment',
    text: 'Browse available doctors and book a time slot that suits you.' },
  { to: '/appointments', icon: 'journal-medical', color: 'info', title: 'My Appointments',
    text: 'View all your upcoming and past appointments.' },
]

export default function Dashboard() {
  const { user } = useAuth()
  const { state } = useLocation()
  return (
    <AppLayout pageClass="page-dashboard">
      <div className="container py-5">
        {state?.accessDenied && (
          <Alert type="warning" icon="shield-exclamation" dismissible className="mb-4">
            You do not have permission to access that page.
          </Alert>
        )}
        <div className="text-center mb-5">
          <h2 className="fw-bold text-dark">Welcome back, <span className="text-primary">{user.username}</span>!</h2>
          <p className="text-muted">What would you like to do today?</p>
        </div>
        <div className="row g-4 justify-content-center">
          {cards.map((c) => (
            <div className="col-md-4 col-sm-6" key={c.to}>
              <Link to={c.to} className="feature-card card p-4 text-center d-block">
                <div className={`icon-circle bg-${c.color} bg-opacity-10`}>
                  <i className={`bi bi-${c.icon} text-${c.color}`}></i>
                </div>
                <h5 className="fw-bold">{c.title}</h5>
                <p className="text-muted small mb-0">{c.text}</p>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  )
}
