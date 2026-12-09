import { useCallback, useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import AppLayout from '../layouts/AppLayout'
import Alert from '../components/Alert'
import Loading from '../components/Loading'
import DoctorBadge from '../components/DoctorBadge'
import { appointmentService } from '../services/clinicService'
import { errorMessage } from '../utils/format'

export default function Appointments() {
  const { state } = useLocation()
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [cancelled, setCancelled] = useState(false)

  const load = useCallback(
    () => appointmentService.mine().then(setAppointments).catch((e) => setError(errorMessage(e))).finally(() => setLoading(false)),
    [],
  )
  useEffect(() => { load() }, [load])

  const cancel = async (id) => {
    if (!window.confirm('Cancel this appointment?')) return
    try {
      await appointmentService.cancel(id)
      setError('')
      setCancelled(true)
      await load()
    } catch (e) {
      setError(errorMessage(e))
    }
  }

  return (
    <AppLayout pageClass="page-appointments page-table">
      <div className="container py-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <Link to="/dashboard" className="btn btn-outline-secondary btn-sm me-2">
              <i className="bi bi-arrow-left me-1"></i>Dashboard
            </Link>
            <Link to="/book" className="btn btn-primary btn-sm">
              <i className="bi bi-plus-circle me-1"></i>Book New
            </Link>
          </div>
          <h4 className="fw-bold mb-0"><i className="bi bi-journal-medical text-info me-2"></i>My Appointments</h4>
        </div>

        {state?.success && <Alert type="success" icon="check-circle" dismissible className="mb-4">Appointment booked successfully!</Alert>}
        {cancelled && <Alert type="warning" icon="trash" dismissible className="mb-4">Appointment cancelled.</Alert>}
        {error && <Alert type="danger" icon="exclamation-triangle" className="mb-4">{error}</Alert>}

        <div className="card">
          <div className="card-body p-0">
            {loading ? <Loading /> : (
              <div className="table-responsive">
                <table className="table table-hover mb-0">
                  <thead>
                    <tr>
                      <th className="ps-4">#</th><th>Doctor</th><th>Specialization</th><th>Date</th><th>Time Slot</th><th>Status</th>
                      <th className="text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {appointments.map((a, i) => (
                      <tr key={a.id} className="appt-row">
                        <td className="ps-4 text-muted">{i + 1}</td>
                        <td className="fw-semibold"><i className="bi bi-person-circle text-primary me-2"></i><span>{a.doctor.name}</span></td>
                        <td><DoctorBadge style={{ fontSize: '.78rem', padding: '5px 12px', borderRadius: 20 }}>{a.doctor.specialization}</DoctorBadge></td>
                        <td><i className="bi bi-calendar3 text-muted me-1"></i><span>{a.date}</span></td>
                        <td><i className="bi bi-clock text-muted me-1"></i><span>{a.timeSlot.startTime} – {a.timeSlot.endTime}</span></td>
                        <td>
                          <span className="badge bg-success bg-opacity-10 text-success" style={{ fontSize: '.78rem', padding: '5px 12px', borderRadius: 20 }}>
                            <i className="bi bi-check-circle me-1"></i>Confirmed
                          </span>
                        </td>
                        <td className="text-center">
                          <button className="btn btn-outline-danger btn-sm" onClick={() => cancel(a.id)}>
                            <i className="bi bi-x-circle me-1"></i>Cancel
                          </button>
                        </td>
                      </tr>
                    ))}
                    {appointments.length === 0 && (
                      <tr>
                        <td colSpan="7" className="text-center text-muted py-5">
                          <i className="bi bi-calendar-x fs-1 d-block mb-2"></i>
                          No appointments yet.
                          <Link to="/book" className="text-primary ms-1">Book one now →</Link>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
