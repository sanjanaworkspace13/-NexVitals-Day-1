import { useState } from 'react'
import { Cable, Activity, HeartPulse, Sparkles } from 'lucide-react'
import WorkflowPage from '../../components/WorkflowPage'
import { deviceChecklist } from '../../mock/workflow'
const icons=[Sparkles,Activity,HeartPulse,Cable]
export default function DeviceChecklist() { const [done,setDone]=useState<string[]>([]); return <WorkflowPage step="07 / 10" title="Device readiness checklist" description="Confirm each item before beginning a screening test." back="/patient/consent" next="/patient/test-selection" nextLabel="Continue to tests"><div className="checklist">{deviceChecklist.map((item,i)=>{const Icon=icons[i];return <label className="checklist-row" key={item.id}><span className="check-icon"><Icon/></span><span><b>{item.label}</b><small>{item.detail}</small></span><input type="checkbox" checked={done.includes(item.id)} onChange={e=>setDone(old=>e.target.checked?[...old,item.id]:old.filter(x=>x!==item.id))}/></label>})}</div><p className="workflow-note">{done.length} of {deviceChecklist.length} checklist items confirmed.</p></WorkflowPage> }

