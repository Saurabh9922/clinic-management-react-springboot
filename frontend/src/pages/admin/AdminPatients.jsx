import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import AppLayout from '../../layouts/AppLayout'
import Alert from '../../components/Alert'
import Loading from '../../components/Loading'
import { adminService } from '../../services/clinicService'
import { errorMessage } from '../../utils/format'

export default function AdminPatients() {
  const [patients, setPatients] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = useCallback(
    () => adminService.patients().then(setPatients).catch((e) => setError(errorMessage(e))).finally(() => setLoading(false)),
    [],
  )
  useEffect(() => { load() }, [load])

  const remove = async (p) => {
    if (!window.confirm(`Remove patient "${p.username}" and cancel their ${p.appointmentCount} appointment(s)?`)) return
    try { await adminService.deletePatient(p.id); setError(''); await load() } catch (e) { setError(errorMessage(e)) }
  }

  return (
    <AppLayout pageClass="page-admin-patients page-table">
      <div className="container py-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <Link to="/admin/dashboard" className="btn btn-outline-secondary btn-sm">
            <i className="bi bi-arrow-left me-1"></i>Dashboard
          </Link>
          <h4 className="fw-bold mb-0">Patient Records</h4>
        </div>
        {error && <Alert type="danger" icon="exclamation-triangle" dismissible>{error}</Alert>}
        <div className="card">
          <div className="card-body p-0">
            {loading ? <Loading /> : (
              <div className="table-responsive">
                <table className="table table-hover mb-0">
                  <thead><tr><th className="ps-4">#</th><th>Username</th><th>Appointments</th><th className="text-center">Action</th></tr></thead>
                  <tbody>
                    {patients.map((p) => (
                      <tr key={p.id}>
                        <td className="ps-4 text-muted">{p.id}</td>
                        <td className="fw-semibold"><i className="bi bi-person-circle text-primary me-2"></i>{p.username}</td>
                        <td>{p.appointmentCount}</td>
                        <td className="text-center">
                          <button className="btn btn-outline-danger btn-sm" onClick={() => remove(p)}>
                            <i className="bi bi-trash me-1"></i>Remove
                          </button>
                        </td>
                      </tr>
                    ))}
                    {patients.length === 0 && (
                      <tr><td colSpan="4" className="text-center text-muted py-5">
                        <i className="bi bi-person-slash fs-1 d-block mb-2"></i>No patients registered yet.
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
