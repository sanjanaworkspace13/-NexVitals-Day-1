import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight, CalendarDays, IdCard } from 'lucide-react'
import AuthShell from '../../components/AuthShell'
import { demoPatients } from '../../mock/patients'

const schema = z.object({ patientId: z.string().min(4, 'Enter your patient ID'), dateOfBirth: z.string().min(1, 'Select your date of birth') })
type Values = z.infer<typeof schema>

export default function Login() {
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Values>({ resolver: zodResolver(schema) })
  const submit = (values: Values) => {
    const match = demoPatients.find(p => p.id.toLowerCase() === values.patientId.trim().toLowerCase() && p.dateOfBirth === values.dateOfBirth)
    if (!match) { setError('Demo sign-in unsuccessful. Check the sample credentials in README.'); return }
    sessionStorage.setItem('nexvitals-demo-patient', match.id)
    navigate('/patient/dashboard')
  }
  return <AuthShell title="Welcome back" subtitle="Sign in to continue to your patient dashboard.">
    <form className="form" onSubmit={handleSubmit(submit)} noValidate>
      <label>Patient ID<div className="input-wrap"><IdCard/><input placeholder="e.g. NV-1001" {...register('patientId')}/></div>{errors.patientId && <small className="error">{errors.patientId.message}</small>}</label>
      <label>Date of birth<div className="input-wrap"><CalendarDays/><input type="date" {...register('dateOfBirth')}/></div>{errors.dateOfBirth && <small className="error">{errors.dateOfBirth.message}</small>}</label>
      {error && <div className="alert">{error}</div>}
      <button className="primary" disabled={isSubmitting}>Sign in <ArrowRight size={18}/></button>
    </form>
    <div className="switch">New to NexVitals? <Link to="/patient/register">Create patient profile</Link></div>
  </AuthShell>
}
