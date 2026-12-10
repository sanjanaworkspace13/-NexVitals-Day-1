import { Link } from 'react-router-dom'
import { HeartPulse, ShieldCheck, ScanLine } from 'lucide-react'
import WorkflowPage from '../../components/WorkflowPage'
export default function Welcome() { return <WorkflowPage step="01 / 10" title="Welcome to NexVitals" description="A guided, simple and comfortable health screening experience." next="/patient/identification" nextLabel="Start screening"><div className="feature-tiles"><article><HeartPulse/><b>Health screening</b><small>Guided patient-side checks</small></article><article><ShieldCheck/><b>Privacy aware</b><small>Designed for a secure workflow</small></article><article><ScanLine/><b>Simple process</b><small>Follow each step on screen</small></article></div><p className="workflow-note">Please use only the fictional demo information in this development environment.</p><div className="workflow-inline-link">Already registered? <Link to="/patient/login">Patient login</Link></div></WorkflowPage> }

