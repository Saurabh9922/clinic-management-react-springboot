import { Link, Navigate, useLocation } from 'react-router-dom'
import AppLayout from '../layouts/AppLayout'
import Alert from '../components/Alert'
import DoctorBadge from '../components/DoctorBadge'
import { symptomLabel } from '../utils/format'

export default function PredictResult() {
  const { state } = useLocation()
  const result = state?.result
  if (!result) return <Navigate to="/predict" replace />
  const { disease, specialization, doctors, selectedSymptoms } = result

  return (
    <AppLayout pageClass="page-result">
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="mb-3">
              <Link to="/predict" className="btn btn-outline-secondary btn-sm">
                <i className="bi bi-arrow-left me-1"></i>Try Again
              </Link>
              <Link to="/dashboard" className="btn btn-outline-primary btn-sm ms-2">
                <i className="bi bi-house me-1"></i>Dashboard
              </Link>
            </div>

            <div className="disease-banner text-white text-center p-4 mb-4">
              <i className="bi bi-activity fs-1 mb-2 d-block"></i>
              <h2 className="fw-bold mb-1">Predicted Disease</h2>
              <h1 className="display-5 fw-bold">{disease}</h1>
              <p className="opacity-75 mb-0">Recommended Specialist: <strong>{specialization}</strong></p>
            </div>

            <div className="card mb-4 p-3">
              <p className="fw-semibold mb-2 text-muted"><i className="bi bi-check2-all me-2"></i>Symptoms you selected:</p>
              <div className="d-flex flex-wrap gap-2">
                {selectedSymptoms.map((s) => (
                  <span key={s} className="badge bg-opacity-10 text-dark border"
                    style={{ fontSize: '.82rem', padding: '6px 12px', borderRadius: 20 }}>{symptomLabel(s)}</span>
                ))}
              </div>
            </div>

            <h5 className="fw-bold mb-3"><i className="bi bi-person-badge text-success me-2"></i>Recommended Doctors</h5>

            {doctors.length === 0 ? (
              <Alert type="warning" icon="exclamation-triangle">
                No doctors found for <strong>{specialization}</strong> specialization. Please ask the admin to add one.
              </Alert>
            ) : (
              <div className="row g-3">
                {doctors.map((doc) => (
                  <div className="col-md-6" key={doc.id}>
                    <div className="doctor-card p-3 d-flex align-items-center justify-content-between">
                      <div>
                        <h6 className="fw-bold mb-1">
                          <i className="bi bi-person-circle text-primary me-2"></i><span>{doc.name}</span>
                        </h6>
                        <DoctorBadge className="badge-spec">{doc.specialization}</DoctorBadge>
                      </div>
                      <Link to={`/slots/${doc.id}`} className="btn btn-success btn-sm fw-semibold">
                        <i className="bi bi-calendar-check me-1"></i>Book
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
