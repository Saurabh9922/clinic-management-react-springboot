import Navbar from '../components/Navbar'

/** Page shell for every logged-in screen: navbar + grey background. `pageClass` scopes page CSS. */
export default function AppLayout({ pageClass, children }) {
  return (
    <div className={`page-app ${pageClass}`}>
      <Navbar />
      {children}
    </div>
  )
}
