import { Navigate, Route, Routes } from 'react-router-dom'
import Login from './pages/patient/Login'
import Registration from './pages/patient/Registration'
import Dashboard from './pages/patient/Dashboard'

export default function App() {
  return <Routes>
    <Route path="/" element={<Navigate to="/patient/login" replace />} />
    <Route path="/patient/login" element={<Login />} />
    <Route path="/patient/register" element={<Registration />} />
    <Route path="/patient/dashboard" element={<Dashboard />} />
    <Route path="*" element={<Navigate to="/patient/login" replace />} />
  </Routes>
}
