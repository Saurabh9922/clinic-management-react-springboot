import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import AppLayout from '../../layouts/AppLayout'
import Alert from '../../components/Alert'
import Loading from '../../components/Loading'
import DoctorBadge from '../../components/DoctorBadge'
import { adminService } from '../../services/clinicService'
import { errorMessage } from '../../utils/format'

export default function AdminAppointments() {
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = useCallback(
    () => adminService.appointments().then(setAppointments).catch((e) => setError(errorMessage(e))).finally(() => setLoading(false)),
    [],
  )
  useEffect(() => { load() }, [load])

  const cancel = async (id) => {
    if (!window.confirm('Cancel this appointment?')) return
    try { await adminService.cancelAppointment(id); setError(''); await load() } catch (e) { setError(errorMessage(e)) }
  }

  return (
    <AppLayout pageClass="page-admin-appointments page-table">
      <div className="container py-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <Link to="/admin/dashboard" className="btn btn-outline-secondary btn-sm">
            <i className="bi bi-arrow-left me-1"></i>Dashboard
          </Link>
          <h4 className="fw-bold mb-0">All Appointments</h4>
        </div>
        {error && <Alert type="danger" icon="exclamation-triangle" dismissible>{error}</Alert>}
        <div className="card">
          <div className="card-body p-0">
            {loading ? <Loading /> : (
              <div className="table-responsive">
                <table className="table table-hover mb-0">
                  <thead>
                    <tr><th className="ps-4">#</th><th>Patient</th><th>Doctor</th><th>Specialization</th><th>Date</th><th>Time Slot</th><th className="text-center">Action</th></tr>
                  </thead>
                  <tbody>
                    {appointments.map((a, i) => (
                      <tr key={a.id} className="appt-row">
                        <td className="ps-4 text-muted">{i + 1}</td>
                        <td><i className="bi bi-person text-muted me-1"></i>{a.patientUsername}</td>
                        <td className="fw-semibold"><i className="bi bi-person-circle text-primary me-2"></i>{a.doctor.name}</td>
                        <td><DoctorBadge className="badge-spec">{a.doctor.specialization}</DoctorBadge></td>
                        <td><i className="bi bi-calendar3 text-muted me-1"></i>{a.date}</td>
                        <td><i className="bi bi-clock text-muted me-1"></i>{a.timeSlot.startTime} – {a.timeSlot.endTime}</td>
                        <td className="text-center">
                          <button className="btn btn-outline-danger btn-sm" onClick={() => cancel(a.id)}>
                            <i className="bi bi-x-circle me-1"></i>Cancel
                          </button>
                        </td>
                      </tr>
                    ))}
                    {appointments.length === 0 && (
                      <tr><td colSpan="7" className="text-center text-muted py-5">
                        <i className="bi bi-calendar-x fs-1 d-block mb-2"></i>No appointments yet.
                      </td></tr>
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
