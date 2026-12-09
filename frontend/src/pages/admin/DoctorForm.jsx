import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import AppLayout from '../../layouts/AppLayout'
import Alert from '../../components/Alert'
import Loading from '../../components/Loading'
import { adminService } from '../../services/clinicService'
import { doctorService } from '../../services/clinicService'
import { errorMessage } from '../../utils/format'

const SPECIALIZATIONS = ['General', 'Neurologist', 'Endocrinologist', 'Cardiologist', 'Pulmonologist',
  'Gastroenterologist', 'Dermatologist', 'Orthopedist', 'Pediatrician', 'Psychiatrist']

/** add-doctor.html — also used (with an id in the URL) to update a doctor. */
export default function DoctorForm() {
  const { id } = useParams()
  const editing = Boolean(id)
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', specialization: 'General' })
  const [loading, setLoading] = useState(editing)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!editing) return
    doctorService.get(id)
      .then((d) => setForm({ name: d.name, specialization: d.specialization }))
      .catch((e) => setError(errorMessage(e)))
      .finally(() => setLoading(false))
  }, [id, editing])

  const onSubmit = async (e) => {
    e.preventDefault()
    if (form.name.trim().length < 2) return setError('Doctor name must be at least 2 characters.')
    setSubmitting(true)
    setError('')
    try {
      if (editing) await adminService.updateDoctor(id, form.name.trim(), form.specialization)
      else await adminService.addDoctor(form.name.trim(), form.specialization)
      navigate('/admin/doctors', { state: editing ? { updated: true } : { added: true } })
    } catch (err) {
      setError(`Failed to ${editing ? 'update' : 'add'} doctor: ${errorMessage(err)}`)
      setSubmitting(false)
    }
  }

  // keep a legacy specialization (not in the dropdown) selectable when editing
  const options = SPECIALIZATIONS.includes(form.specialization) ? SPECIALIZATIONS : [form.specialization, ...SPECIALIZATIONS]

  return (
    <AppLayout pageClass="page-add-doctor">
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="mb-3">
              <Link to={editing ? '/admin/doctors' : '/admin/dashboard'} className="btn btn-outline-secondary btn-sm">
                <i className="bi bi-arrow-left me-1"></i>Back to {editing ? 'Doctors' : 'Dashboard'}
              </Link>
            </div>
            <div className="card">
              <div className="card-header text-white text-center py-4">
                <i className={`bi ${editing ? 'bi-pencil-square' : 'bi-person-plus'} fs-1`}></i>
                <h3 className="mt-2 mb-0 fw-bold">{editing ? 'Update Doctor' : 'Add New Doctor'}</h3>
                <p className="mb-0 opacity-75">{editing ? 'Change the doctor’s details' : '16 time slots (9AM–5PM) are auto-generated'}</p>
              </div>
              <div className="card-body p-4">
                {error && <Alert type="danger" icon="exclamation-triangle" className="mb-3">{error}</Alert>}
                {loading ? <Loading /> : (
                  <form onSubmit={onSubmit}>
                    <div className="mb-3">
                      <label className="form-label fw-semibold">Doctor Name</label>
                      <div className="input-group">
                        <span className="input-group-text"><i className="bi bi-person"></i></span>
                        <input type="text" className="form-control" placeholder="e.g. Dr. Patel" required autoFocus minLength={2}
                          value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                      </div>
                    </div>
                    <div className="mb-4">
                      <label className="form-label fw-semibold">Specialization</label>
                      <div className="input-group">
                        <span className="input-group-text"><i className="bi bi-briefcase-fill"></i></span>
                        <select className="form-select" value={form.specialization}
                          onChange={(e) => setForm({ ...form, specialization: e.target.value })}>
                          {options.map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </div>
                    </div>
                    <div className="d-grid">
                      <button type="submit" className="btn btn-danger btn-lg fw-semibold" disabled={submitting}>
                        <i className="bi bi-save me-2"></i>{submitting ? 'Saving...' : editing ? 'Update Doctor' : 'Save Doctor'}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
