import { Link, Navigate } from 'react-router-dom'
import { demoVitals } from '../../mock/patients'
import { Activity, HeartPulse, Thermometer, Droplets } from 'lucide-react'

export default function Dashboard() {
  const patientId = sessionStorage.getItem('nexvitals-demo-patient')
  if (!patientId) return <Navigate to="/patient/login" replace />
  const v = demoVitals
  return <main className="dashboard"><header className="dash-head"><div className="brand"><div className="brand-mark"><Activity/></div><div><strong>NexVitals</strong><span>PATIENT DASHBOARD</span></div></div><Link to="/patient/login" onClick={() => sessionStorage.clear()}>Sign out</Link></header>
    <div className="dash-content"><div className="eyebrow">PATIENT OVERVIEW · DEMO DATA</div><h1>Your health snapshot</h1><p className="muted">Sample screening values for patient {patientId}. These are simulated and are not medical advice.</p>
    <div className="demo-banner">SIMULATED READINGS — FICTIONAL DATA ONLY</div><div className="vitals-grid">
      <article><HeartPulse/><span>Blood pressure</span><strong>{v.bloodPressure.systolic}/{v.bloodPressure.diastolic}</strong><small>mmHg</small></article>
      <article><Activity/><span>Pulse rate</span><strong>{v.pulseRate}</strong><small>bpm</small></article>
      <article><Droplets/><span>SpO₂</span><strong>{v.spo2}%</strong><small>oxygen saturation</small></article>
      <article><Thermometer/><span>Temperature</span><strong>{v.temperatureC}°</strong><small>Celsius</small></article>
    </div><div className="info-card"><h3>Screening information</h3><p>Height: {v.heightCm} cm · Weight: {v.weightKg} kg · BMI: {v.bmi}</p><p>Glucose: {v.glucoseMgDl} mg/dL · Hemoglobin: {v.hemoglobinGdl} g/dL</p></div>
    <Link className="back-link" to="/patient/login">Return to patient sign in</Link></div></main>
}
