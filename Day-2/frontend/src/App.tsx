import { Navigate, Route, Routes } from 'react-router-dom'
import Login from './pages/patient/Login'
import Registration from './pages/patient/Registration'
import Dashboard from './pages/patient/Dashboard'
import Welcome from './pages/patient/Welcome'
import Identification from './pages/patient/Identification'
import Confirmation from './pages/patient/Confirmation'
import Consent from './pages/patient/Consent'
import DeviceChecklist from './pages/patient/DeviceChecklist'
import TestSelection from './pages/patient/TestSelection'
import BloodPressure from './pages/patient/BloodPressure'
import PulseOximeter from './pages/patient/PulseOximeter'
export default function App() { return <Routes>
 <Route path="/" element={<Navigate to="/patient/welcome" replace/>}/>
 <Route path="/patient/welcome" element={<Welcome/>}/>
 <Route path="/patient/identification" element={<Identification/>}/>
 <Route path="/patient/login" element={<Login/>}/>
 <Route path="/patient/register" element={<Registration/>}/>
 <Route path="/patient/confirmation" element={<Confirmation/>}/>
 <Route path="/patient/consent" element={<Consent/>}/>
 <Route path="/patient/device-checklist" element={<DeviceChecklist/>}/>
 <Route path="/patient/test-selection" element={<TestSelection/>}/>
 <Route path="/patient/blood-pressure" element={<BloodPressure/>}/>
 <Route path="/patient/pulse-oximeter" element={<PulseOximeter/>}/>
 <Route path="/patient/dashboard" element={<Dashboard/>}/>
 <Route path="*" element={<Navigate to="/patient/welcome" replace/>}/>
 </Routes> }
