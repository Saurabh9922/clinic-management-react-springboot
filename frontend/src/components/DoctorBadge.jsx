export default function DoctorBadge({ children, className = '', style }) {
  return (
    <span className={`badge bg-primary bg-opacity-10 text-primary ${className}`} style={style}>{children}</span>
  )
}
