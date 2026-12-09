import { useCallback, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import AppLayout from '../../layouts/AppLayout'
import Alert from '../../components/Alert'
import Loading from '../../components/Loading'
import { adminService, doctorService } from '../../services/clinicService'
import { errorMessage } from '../../utils/format'

/** Admin time-slot management for one doctor. */
export default function DoctorSlots() {
  const { id } = useParams()
  const [doctor, setDoctor] = useState(null)
  const [slots, setSlots] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [form, setForm] = useState({ startTime: '', endTime: '' })

  const load = useCallback(
    () => adminService.slots(id).then(setSlots),
    [id],
  )
  useEffect(() => {
    Promise.all([doctorService.get(id), load()])
      .then(([d]) => setDoctor(d))
      .catch((e) => setError(errorMessage(e)))
      .finally(() => setLoading(false))
  }, [id, load])

  const add = async (e) => {
    e.preventDefault()
    if (!form.startTime || !form.endTime) return setError('Start and end time are required.')
    try {
      await adminService.addSlot(id, form.startTime, form.endTime)
      setError('')
      setForm({ startTime: '', endTime: '' })
      await load()
    } catch (err) { setError(errorMessage(err)) }
  }

  const remove = async (slotId) => {
    if (!window.confirm('Delete this slot?')) return
    try { await adminService.deleteSlot(slotId); setError(''); await load() } catch (err) { setError(errorMessage(err)) }
  }

  return (
    <AppLayout pageClass="page-slots page-table">
      <div className="container py-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <Link to="/admin/doctors" className="btn btn-outline-secondary btn-sm">
            <i className="bi bi-arrow-left me-1"></i>Doctors
          </Link>
          <h4 className="fw-bold mb-0">Time Slots{doctor ? ` – ${doctor.name}` : ''}</h4>
        </div>
        {error && <Alert type="danger" icon="exclamation-triangle" dismissible>{error}</Alert>}

        <div className="card mb-4 p-3">
          <form className="row g-2 align-items-end" onSubmit={add}>
            <div className="col-sm-4">
              <label className="form-label fw-semibold">Start</label>
              <input type="time" className="form-control" required value={form.startTime}
                onChange={(e) => setForm({ ...form, startTime: e.target.value })} />
            </div>
            <div className="col-sm-4">
              <label className="form-label fw-semibold">End</label>
              <input type="time" className="form-control" required value={form.endTime}
                onChange={(e) => setForm({ ...form, endTime: e.target.value })} />
            </div>
            <div className="col-sm-4 d-grid">
              <button type="submit" className="btn btn-danger fw-semibold"><i className="bi bi-plus-circle me-1"></i>Add Slot</button>
            </div>
          </form>
        </div>

        <div className="card">
          <div className="card-body p-0">
            {loading ? <Loading /> : (
              <div className="table-responsive">
                <table className="table table-hover mb-0">
                  <thead><tr><th className="ps-4">#</th><th>Time Slot</th><th>Status</th><th className="text-center">Action</th></tr></thead>
                  <tbody>
                    {slots.map((s, i) => (
                      <tr key={s.id}>
                        <td className="ps-4 text-muted">{i + 1}</td>
                        <td><i className="bi bi-clock text-muted me-1"></i>{s.startTime} – {s.endTime}</td>
                        <td>
                          {s.booked
                            ? <span className="badge bg-danger bg-opacity-10 text-danger badge-spec">Booked</span>
                            : <span className="badge bg-success bg-opacity-10 text-success badge-spec">Free</span>}
                        </td>
                        <td className="text-center">
                          <button className="btn btn-outline-danger btn-sm" disabled={s.booked} onClick={() => remove(s.id)}>
                            <i className="bi bi-trash me-1"></i>Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                    {slots.length === 0 && (
                      <tr><td colSpan="4" className="text-center text-muted py-5">No slots yet.</td></tr>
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
