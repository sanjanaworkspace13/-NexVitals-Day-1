export const deviceChecklist = [
  { id: 'power', label: 'Screening unit is powered on', detail: 'Confirm the main unit display is active.' },
  { id: 'bp', label: 'Blood pressure cuff is connected', detail: 'Check the tube and cuff connection.' },
  { id: 'spo2', label: 'Pulse oximeter is connected', detail: 'Keep the sensor clean and ready.' },
  { id: 'clean', label: 'Sensors are clean and ready', detail: 'Follow the facility cleaning protocol.' },
]
export const healthTests = [
  { id: 'bp', title: 'Blood Pressure', detail: 'Blood pressure screening', icon: 'Activity', duration: 'About 2–3 minutes' },
  { id: 'spo2', title: 'Pulse Oximeter', detail: 'Pulse rate and oxygen saturation', icon: 'HeartPulse', duration: 'About 1 minute' },
]
export const simulatedReadings = { bloodPressure: { systolic: 118, diastolic: 76 }, pulseOximeter: { spo2: 98, pulseRate: 72 }, simulated: true as const }
