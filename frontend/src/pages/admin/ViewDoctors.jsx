import { useCallback, useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import AppLayout from '../../layouts/AppLayout'
import Alert from '../../components/Alert'
import Loading from '../../components/Loading'
import DoctorBadge from '../../components/DoctorBadge'
import { adminService, doctorService } from '../../services/clinicService'
import { errorMessage } from '../../utils/format'

export default function ViewDoctors() {
  const { state } = useLocation()
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [deleted, setDeleted] = useState(false)

  const load = useCallback(
    () => doctorService.list().then(setDoctors).catch((e) => setError(errorMessage(e))).finally(() => setLoading(false)),
    [],
  )
  useEffect(() => { load() }, [load])

  const remove = async (id) => {
    if (!window.confirm('Delete this doctor and all their slots?')) return
    try {
      await adminService.deleteDoctor(id)
      setError('')
      setDeleted(true)
      await load()
    } catch (e) {
      setDeleted(false)
      setError(errorMessage(e))
    }
  }

  return (
    <AppLayout pageClass="page-view-doctors page-table">
      <div className="container py-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <Link to="/admin/dashboard" className="btn btn-outline-secondary btn-sm me-2">
              <i className="bi bi-arrow-left me-1"></i>Dashboard
            </Link>
            <Link to="/admin/add-doctor" className="btn btn-danger btn-sm">
              <i className="bi bi-plus-circle me-1"></i>Add Doctor
            </Link>
          </div>
          <h4 className="fw-bold mb-0">All Doctors</h4>
        </div>

        {state?.added && <Alert type="success" icon="check-circle" dismissible>Doctor added successfully!</Alert>}
        {state?.updated && <Alert type="success" icon="check-circle" dismissible>Doctor updated successfully!</Alert>}
        {deleted && <Alert type="warning" icon="trash" dismissible>Doctor deleted successfully.</Alert>}
        {error && <Alert type="danger" icon="exclamation-triangle" dismissible>{error}</Alert>}

        <div className="card">
          <div className="card-body p-0">
            {loading ? <Loading /> : (
              <div className="table-responsive">
                <table className="table table-hover mb-0">
                  <thead>
                    <tr><th className="ps-4">#</th><th>Name</th><th>Specialization</th><th className="text-center">Action</th></tr>
                  </thead>
                  <tbody>
                    {doctors.map((doc) => (
                      <tr key={doc.id}>
                        <td className="ps-4 text-muted">{doc.id}</td>
                        <td className="fw-semibold"><i className="bi bi-person-circle text-primary me-2"></i><span>{doc.name}</span></td>
                        <td><DoctorBadge className="badge-spec">{doc.specialization}</DoctorBadge></td>
                        <td className="text-center">
                          <Link to={`/admin/doctors/${doc.id}/slots`} className="btn btn-outline-primary btn-sm me-1">
                            <i className="bi bi-clock me-1"></i>Slots
                          </Link>
                          <Link to={`/admin/doctors/${doc.id}/edit`} className="btn btn-outline-secondary btn-sm me-1">
                            <i className="bi bi-pencil me-1"></i>Edit
                          </Link>
                          <button className="btn btn-outline-danger btn-sm" onClick={() => remove(doc.id)}>
                            <i className="bi bi-trash me-1"></i>Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                    {doctors.length === 0 && (
                      <tr>
                        <td colSpan="4" className="text-center text-muted py-5">
                          <i className="bi bi-person-slash fs-1 d-block mb-2"></i>No doctors registered yet.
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
