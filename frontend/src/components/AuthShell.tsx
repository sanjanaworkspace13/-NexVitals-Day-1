import type { ReactNode } from 'react'
import { HeartPulse, ScanLine, Stethoscope } from 'lucide-react'
import Brand from './Brand'

export default function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  return <main className="shell"><header><Brand/></header><section className="auth-grid">
    <aside className="intro"><div className="eyebrow">YOUR HEALTH, IN ONE PLACE</div>
      <h1>Better insights.<br/><em>Healthier tomorrows.</em></h1>
      <p>Access your screening journey and keep your health information organized in one secure place.</p>
      <div className="feature-list"><div><HeartPulse/><span><b>Health overview</b><small>Understand your screening summary</small></span></div>
      <div><ScanLine/><span><b>Smart screening</b><small>Designed for a seamless check-in</small></span></div>
      <div><Stethoscope/><span><b>Care connected</b><small>Built for your healthcare team</small></span></div></div>
      <div className="orb orb-one"/><div className="orb orb-two"/></aside>
    <section className="form-panel"><div className="form-heading"><div className="eyebrow">PATIENT PORTAL</div><h2>{title}</h2><p>{subtitle}</p></div>{children}
      <div className="privacy-note">Demo environment · Do not enter real patient information</div></section>
  </section><footer>© 2026 CognivSoft Technologies Pvt. Ltd. <span>NexVitals · Patient experience</span></footer></main>
}
