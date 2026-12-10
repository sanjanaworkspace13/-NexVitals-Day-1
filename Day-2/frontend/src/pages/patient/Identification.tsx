import { useState } from 'react'
import { IdCard } from 'lucide-react'
import WorkflowPage from '../../components/WorkflowPage'
export default function Identification() { const [id,setId]=useState(''); return <WorkflowPage step="02 / 10" title="Patient identification" description="Enter the demo patient identifier provided for this test session." back="/patient/welcome" next="/patient/login" nextLabel="Continue"><label className="workflow-label">Patient ID<div className="workflow-input"><IdCard/><input value={id} onChange={e=>setId(e.target.value)} placeholder="e.g. NV-1001" /></div></label><p className="workflow-note">Demo patient ID: NV-1001. No real patient records are accessed.</p></WorkflowPage> }
