import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AppLayout from '../layouts/AppLayout'
import Alert from '../components/Alert'
import Loading from '../components/Loading'
import { predictionService } from '../services/clinicService'
import { errorMessage, symptomLabel } from '../utils/format'

export default function Predict() {
  const navigate = useNavigate()
  const [symptoms, setSymptoms] = useState([])
  const [selected, setSelected] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [noSymptom, setNoSymptom] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    predictionService.symptoms().then(setSymptoms).catch((e) => setError(errorMessage(e))).finally(() => setLoading(false))
  }, [])

  const toggle = (s) => setSelected((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]))

  const onSubmit = async (e) => {
    e.preventDefault()
    if (selected.length === 0) return setNoSymptom(true)
    setNoSymptom(false)
    setSubmitting(true)
    try {
      const result = await predictionService.predict(selected)
      navigate('/predict/result', { state: { result } })
    } catch (err) {
      setError(errorMessage(err))
      setSubmitting(false)
    }
  }

  return (
    <AppLayout pageClass="page-predict">
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="mb-3">
              <Link to="/dashboard" className="btn btn-outline-secondary btn-sm">
                <i className="bi bi-arrow-left me-1"></i>Back to Dashboard
              </Link>
            </div>
            <div className="card">
              <div className="card-header text-white text-center py-4">
                <i className="bi bi-activity fs-1"></i>
                <h3 className="mt-2 mb-0 fw-bold">Disease Prediction</h3>
                <p className="mb-0 opacity-75">Select your symptoms to get a prediction</p>
              </div>
              <div className="card-body p-4">
                {noSymptom && <Alert type="warning" icon="exclamation-triangle" className="mb-4">Please select at least one symptom.</Alert>}
                {error && <Alert type="danger" icon="exclamation-triangle" className="mb-4">{error}</Alert>}
                {loading ? <Loading /> : (
                  <form onSubmit={onSubmit}>
                    <p className="text-muted mb-3 fw-semibold">
                      <i className="bi bi-check2-square me-2 text-purple"></i>
                      Check all symptoms you are experiencing:
                    </p>
                    <div className="row g-2 mb-4">
                      {symptoms.map((s) => (
                        <div className="col-md-4 col-sm-6" key={s}>
                          <div className="symptom-item d-flex align-items-center gap-2">
                            <input type="checkbox" className="form-check-input mt-0" id={s}
                              checked={selected.includes(s)} onChange={() => toggle(s)} />
                            <label htmlFor={s} className="form-check-label w-100 text-capitalize" style={{ cursor: 'pointer' }}>
                              {symptomLabel(s)}
                            </label>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="d-flex gap-3">
                      <button type="submit" className="btn btn-purple btn-lg fw-semibold flex-fill" disabled={submitting}>
                        <i className="bi bi-search me-2"></i>{submitting ? 'Predicting...' : 'Predict Disease'}
                      </button>
                      <button type="button" className="btn btn-outline-secondary btn-lg" onClick={() => setSelected([])}>
                        <i className="bi bi-arrow-counterclockwise"></i> Reset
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
