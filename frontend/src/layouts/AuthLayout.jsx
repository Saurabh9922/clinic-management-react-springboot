/** Blue gradient + centred card used by login and register. */
export default function AuthLayout({ children }) {
  return (
    <div className="page-auth">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-5 col-sm-8">{children}</div>
        </div>
      </div>
    </div>
  )
}
