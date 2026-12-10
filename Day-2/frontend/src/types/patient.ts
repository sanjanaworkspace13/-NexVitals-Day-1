export type Patient = {
  id: string; firstName: string; middleName?: string; surname: string
  dateOfBirth: string; phone: string; email: string
}
export type VitalsReading = {
  patientId: string; recordedAt: string; simulated: true
  bloodPressure: { systolic: number; diastolic: number }
  pulseRate: number; spo2: number; temperatureC: number
  heightCm: number; weightKg: number; bmi: number
  glucoseMgDl: number; hemoglobinGdl: number
}
