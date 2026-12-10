import { Activity, ShieldCheck } from 'lucide-react'
export default function Brand() {
  return <div className="brand"><div className="brand-mark"><Activity size={25}/></div>
    <div><strong>NexVitals</strong><span>SMART HEALTH SCREENING</span></div>
    <div className="secure"><ShieldCheck size={15}/> Secure patient access</div>
  </div>
}
