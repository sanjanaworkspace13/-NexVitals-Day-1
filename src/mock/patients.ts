import type { Patient, VitalsReading } from '../types/patient'

export const demoPatients: Patient[] = [{
  id: 'NV-1001', firstName: 'Aarav', surname: 'Demo', dateOfBirth: '2000-01-15',
  phone: '9000000001', email: 'aarav.demo@example.test',
}]

export const demoVitals: VitalsReading = {
  patientId: 'NV-1001', recordedAt: '2026-12-10T10:00:00Z', simulated: true,
  bloodPressure: { systolic: 118, diastolic: 76 }, pulseRate: 72, spo2: 98,
  temperatureC: 36.7, heightCm: 170, weightKg: 66, bmi: 22.8,
  glucoseMgDl: 94, hemoglobinGdl: 13.8,
}
