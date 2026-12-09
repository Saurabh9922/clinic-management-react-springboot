import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import AppLayout from '../layouts/AppLayout'
import Alert from '../components/Alert'
import Loading from '../components/Loading'
import DoctorBadge from '../components/DoctorBadge'
import StepIndicator from '../components/StepIndicator'
import { doctorService } from '../services/clinicService'
import { errorMessage } from '../utils/format'

export default function SelectDoctor() {
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    doctorService.list().then(setDoctors).catch((e) => setError(errorMessage(e))).finally(() => setLoading(false))
  }, [])

  return (
    <AppLayout pageClass="page-select-doctor">
      <div className="container py-5">
        <div className="mb-3">
          <Link to="/dashboard" className="btn btn-outline-secondary btn-sm">
            <i className="bi bi-arrow-left me-1"></i>Back to Dashboard
          </Link>
        </div>
        <StepIndicator current={1} />
        <h4 className="fw-bold mb-4"><i className="bi bi-people text-primary me-2"></i>Choose a Doctor</h4>

        {error && <Alert type="danger" icon="exclamation-triangle">{error}</Alert>}
        {loading ? <Loading /> : (
          <>
            {doctors.length === 0 && !error && (
              <Alert type="info" icon="info-circle">No doctors available. Please contact the admin.</Alert>
            )}
            <div className="row g-3">
              {doctors.map((doc) => (
                <div className="col-md-4 col-sm-6" key={doc.id}>
                  <div className="doctor-card p-3">
                    <div className="d-flex align-items-center gap-3 mb-3">
                      <div style={{ width: 50, height: 50, borderRadius: '50%', background: '#e8f0fe', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <i className="bi bi-person-fill text-primary fs-4"></i>
                      </div>
                      <div>
                        <h6 className="fw-bold mb-0">{doc.name}</h6>
                        <DoctorBadge className="badge-spec">{doc.specialization}</DoctorBadge>
                      </div>
                    </div>
                    <Link to={`/slots/${doc.id}`} className="btn btn-primary btn-sm w-100 fw-semibold">
                      <i className="bi bi-calendar2-check me-1"></i>View Slots
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </AppLayout>
  )
}
