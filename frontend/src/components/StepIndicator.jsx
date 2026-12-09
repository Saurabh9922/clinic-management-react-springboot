/** "1. Select Doctor → 2. Pick Slot → 3. Confirm" from select-doctor / select-slot. */
export default function StepIndicator({ current }) {
  const steps = [['1', 'Select Doctor'], ['2', 'Pick Slot'], ['3', 'Confirm']]
  return (
    <div className="d-flex align-items-center gap-2 mb-4">
      {steps.map(([n, label], i) => (
        <span key={n} className="d-flex align-items-center gap-2">
          {i > 0 && <span className="text-muted mx-1">→</span>}
          {Number(n) === current ? (
            <>
              <span className="step-badge">{n}</span>
              <span className="fw-semibold text-primary">{label}</span>
            </>
          ) : (
            <span className="text-muted">{n}. {label}</span>
          )}
        </span>
      ))}
    </div>
  )
}
