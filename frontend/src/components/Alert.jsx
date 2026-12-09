import { useState } from 'react'

/** Bootstrap alert; `dismissible` reproduces the original alert-dismissible fade show markup. */
export default function Alert({ type = 'info', icon, dismissible = false, className = '', children }) {
  const [open, setOpen] = useState(true)
  if (!open) return null
  return (
    <div className={`alert alert-${type} ${dismissible ? 'alert-dismissible fade show' : ''} ${className}`} role="alert">
      {icon && <i className={`bi bi-${icon} me-2`}></i>}
      {children}
      {dismissible && <button type="button" className="btn-close" onClick={() => setOpen(false)}></button>}
    </div>
  )
}
