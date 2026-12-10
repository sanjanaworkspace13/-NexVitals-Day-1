import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight, UserRound, Mail, Phone, CalendarDays } from 'lucide-react'
import AuthShell from '../../components/AuthShell'

const schema = z.object({
  firstName: z.string().trim().min(2, 'Enter your first name'),
  middleName: z.string().optional(),
  surname: z.string().trim().min(2, 'Enter your surname'),
  dateOfBirth: z.string().min(1, 'Select your date of birth'),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number'),
  email: z.string().email('Enter a valid email address'),
})
type Values = z.infer<typeof schema>

export default function Registration() {
  const [success, setSuccess] = useState('')
  const { register, handleSubmit, formState: { errors } } = useForm<Values>({ resolver: zodResolver(schema) })
  const submit = (values: Values) => {
    const localId = `DEMO-${Date.now().toString().slice(-6)}`
    sessionStorage.setItem('nexvitals-registration-preview', JSON.stringify({ ...values, demoId: localId }))
    setSuccess(`Demo profile validated. Temporary reference: ${localId}. No data was sent to a server.`)
  }
  return <AuthShell title="Create your profile" subtitle="Enter your details to start your screening journey.">
    <form className="form registration-form" onSubmit={handleSubmit(submit)} noValidate>
      <div className="two-col"><label>First name<div className="input-wrap"><UserRound/><input placeholder="First name" {...register('firstName')}/></div>{errors.firstName && <small className="error">{errors.firstName.message}</small>}</label>
      <label>Middle name <span className="optional">Optional</span><div className="input-wrap"><input placeholder="Middle name" {...register('middleName')}/></div></label></div>
      <label>Surname<div className="input-wrap"><input placeholder="Surname" {...register('surname')}/></div>{errors.surname && <small className="error">{errors.surname.message}</small>}</label>
      <div className="two-col"><label>Date of birth<div className="input-wrap"><CalendarDays/><input type="date" {...register('dateOfBirth')}/></div>{errors.dateOfBirth && <small className="error">{errors.dateOfBirth.message}</small>}</label>
      <label>Mobile number<div className="input-wrap"><Phone/><input inputMode="numeric" placeholder="10-digit number" {...register('phone')}/></div>{errors.phone && <small className="error">{errors.phone.message}</small>}</label></div>
      <label>Email address<div className="input-wrap"><Mail/><input type="email" placeholder="name@example.com" {...register('email')}/></div>{errors.email && <small className="error">{errors.email.message}</small>}</label>
      {success && <div className="success">{success}</div>}
      <button className="primary">Validate demo profile <ArrowRight size={18}/></button>
    </form>
    <div className="switch">Already registered? <Link to="/patient/login">Back to sign in</Link></div>
  </AuthShell>
}
