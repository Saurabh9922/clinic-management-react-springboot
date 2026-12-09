import { Navigate, Route, Routes } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import ProtectedRoute from './routes/ProtectedRoute'
import Loading from './components/Loading'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Predict from './pages/Predict'
import PredictResult from './pages/PredictResult'
import SelectDoctor from './pages/SelectDoctor'
import SelectSlot from './pages/SelectSlot'
import Appointments from './pages/Appointments'
import Profile from './pages/Profile'
import AdminDashboard from './pages/admin/AdminDashboard'
import DoctorForm from './pages/admin/DoctorForm'
import ViewDoctors from './pages/admin/ViewDoctors'
import DoctorSlots from './pages/admin/DoctorSlots'
import AdminAppointments from './pages/admin/AdminAppointments'
import AdminPatients from './pages/admin/AdminPatients'

const home = (user) => (user ? (user.role === 'ADMIN' ? '/admin/dashboard' : '/dashboard') : '/login')

function Root() {
  const { user, loading } = useAuth()
  return loading ? <Loading /> : <Navigate to={home(user)} replace />
}

const patient = (el) => <ProtectedRoute role="PATIENT">{el}</ProtectedRoute>
const admin = (el) => <ProtectedRoute role="ADMIN">{el}</ProtectedRoute>

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Root />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/dashboard" element={patient(<Dashboard />)} />
      <Route path="/predict" element={patient(<Predict />)} />
      <Route path="/predict/result" element={patient(<PredictResult />)} />
      <Route path="/book" element={patient(<SelectDoctor />)} />
      <Route path="/slots/:doctorId" element={patient(<SelectSlot />)} />
      <Route path="/appointments" element={patient(<Appointments />)} />
      <Route path="/profile" element={patient(<Profile />)} />

      <Route path="/admin/dashboard" element={admin(<AdminDashboard />)} />
      <Route path="/admin/add-doctor" element={admin(<DoctorForm />)} />
      <Route path="/admin/doctors" element={admin(<ViewDoctors />)} />
      <Route path="/admin/doctors/:id/edit" element={admin(<DoctorForm />)} />
      <Route path="/admin/doctors/:id/slots" element={admin(<DoctorSlots />)} />
      <Route path="/admin/appointments" element={admin(<AdminAppointments />)} />
      <Route path="/admin/patients" element={admin(<AdminPatients />)} />

      <Route path="*" element={<Root />} />
    </Routes>
  )
}
