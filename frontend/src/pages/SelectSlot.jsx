import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import AppLayout from '../layouts/AppLayout'
import Alert from '../components/Alert'
import Loading from '../components/Loading'
import DoctorBadge from '../components/DoctorBadge'
import StepIndicator from '../components/StepIndicator'
import { appointmentService, doctorService } from '../services/clinicService'
import { errorMessage, todayLocal } from '../utils/format'

export default function SelectSlot() {
  const { doctorId } = useParams()
  const navigate = useNavigate()
  const [doctor, setDoctor] = useState(null)
  const [slots, setSlots] = useState([])
  const [slotId, setSlotId] = useState(null)
  const [date, setDate] = useState('')
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [formError, setFormError] = useState('')
  const [slotTaken, setSlotTaken] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const loadSlots = useCallback(() => doctorService.availableSlots(doctorId).then(setSlots), [doctorId])

  useEffect(() => {
    Promise.all([doctorService.get(doctorId), loadSlots()])
      .then(([d]) => setDoctor(d))
      .catch((e) => setLoadError(errorMessage(e)))
      .finally(() => setLoading(false))
  }, [doctorId, loadSlots])

  const onSubmit = async (e) => {
    e.preventDefault()
    setFormError('')
    setSlotTaken(false)
    if (!slotId || !date) return setFormError('Please select a time slot and pick a date.')
    setSubmitting(true)
    try {
      await appointmentService.book(Number(doctorId), slotId, date)
      navigate('/appointments', { state: { success: true } })
    } catch (err) {
      if (err.response?.status === 409) {
        setSlotTaken(true)
        setSlotId(null)
        await loadSlots().catch(() => {})
      } else {
        setFormError(errorMessage(err))
      }
      setSubmitting(false)
    }
  }

  if (loading) return <AppLayout pageClass="page-select-slot"><Loading /></AppLayout>
  if (loadError) {
    return (
      <AppLayout pageClass="page-select-slot">
        <div className="container py-5">
          <Alert type="danger" icon="exclamation-triangle">{loadError}</Alert>
          <Link to="/book" className="btn btn-outline-secondary btn-sm">Back to Doctors</Link>
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout pageClass="page-select-slot">
      <div className="container py-5">
        <div className="mb-3">
          <Link to="/book" className="btn btn-outline-secondary btn-sm">
            <i className="bi bi-arrow-left me-1"></i>Back to Doctors
          </Link>
        </div>
        <StepIndicator current={2} />

        <div className="row g-4">
          <div className="col-md-4">
            <div className="card p-4 text-center">
              <div style={{ width: 70, height: 70, borderRadius: '50%', background: '#e8f0fe', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                <i className="bi bi-person-fill text-primary" style={{ fontSize: '2rem' }}></i>
              </div>
              <h5 className="fw-bold">{doctor.name}</h5>
              <DoctorBadge style={{ fontSize: '.82rem', padding: '6px 14px', borderRadius: 20 }}>{doctor.specialization}</DoctorBadge>
              <hr />
              <p className="text-muted small mb-0"><i className="bi bi-clock me-1"></i>Slots: 9:00 AM – 5:00 PM (30 min each)</p>
            </div>
          </div>

          <div className="col-md-8">
            <div className="card p-4">
              {formError && <Alert type="danger" icon="exclamation-triangle" className="mb-3">{formError}</Alert>}
              {slotTaken && <Alert type="warning" icon="clock-history" className="mb-3">That slot was just booked. Please pick another.</Alert>}

              <form onSubmit={onSubmit}>
                <div className="mb-4">
                  <label className="form-label fw-semibold" htmlFor="dateInput">
                    <i className="bi bi-calendar3 me-2 text-primary"></i>Select Appointment Date
                  </label>
                  <input type="date" id="dateInput" className="form-control" required min={todayLocal()}
                    value={date} onChange={(e) => setDate(e.target.value)} />
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold"><i className="bi bi-clock me-2 text-primary"></i>Select Time Slot</label>
                  {slots.length === 0 ? (
                    <Alert type="warning" icon="calendar-x">No available slots for this doctor. All slots may be booked.</Alert>
                  ) : (
                    <div className="row g-2">
                      {slots.map((slot) => (
                        <div className={`col-md-6 slot-wrapper ${slot.booked ? 'slot-booked' : ''}`} key={slot.id}>
                          <input type="radio" name="slotId" id={`slot_${slot.id}`} className="d-none"
                            disabled={slot.booked} checked={slotId === slot.id} onChange={() => setSlotId(slot.id)} />
                          <label htmlFor={`slot_${slot.id}`} className="slot-label">
                            <i className="bi bi-clock text-primary"></i>
                            <span>{slot.startTime} – {slot.endTime}</span>
                            {slot.booked
                              ? <span className="ms-auto badge bg-danger bg-opacity-10 text-danger" style={{ fontSize: '.75rem' }}>Booked</span>
                              : <span className="ms-auto badge bg-success bg-opacity-10 text-success" style={{ fontSize: '.75rem' }}>Free</span>}
                          </label>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {slots.length > 0 && (
                  <div className="d-grid">
                    <button type="submit" className="btn btn-primary btn-lg fw-semibold" disabled={submitting}>
                      <i className="bi bi-calendar-check me-2"></i>{submitting ? 'Booking...' : 'Confirm Booking'}
                    </button>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
