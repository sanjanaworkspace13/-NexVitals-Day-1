import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import Brand from './Brand'
import { ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react'

type Props = { step: string; title: string; description: string; children?: ReactNode; next?: string; nextLabel?: string; back?: string; backLabel?: string }
export default function WorkflowPage({ step, title, description, children, next, nextLabel = 'Continue', back, backLabel = 'Back' }: Props) {
 return <main className="workflow-shell"><header className="workflow-header"><Brand/><div className="secure"><ShieldCheck size={15}/> Secure patient experience</div></header><section className="workflow-content"><div className="workflow-kicker">NEXVITALS PATIENT WORKFLOW <span>{step}</span></div><div className="workflow-card"><div className="workflow-heading"><div className="eyebrow">SMART HEALTH SCREENING</div><h1>{title}</h1><p>{description}</p></div>{children}<div className="workflow-actions">{back ? <Link className="secondary-action" to={back}><ArrowLeft size={16}/>{backLabel}</Link> : <span/>}{next && <Link className="primary workflow-next" to={next}>{nextLabel}<ArrowRight size={17}/></Link>}</div></div><p className="workflow-disclaimer">Demo interface only · Sample data is fictional · Not for diagnosis or emergency use</p></section><footer>© 2026 CognivSoft Technologies Pvt. Ltd. <span>NexVitals · Patient experience</span></footer></main>
}
