# NexVitals – Smart Portable Healthcare Screening System

Professional React + TypeScript frontend starter for the NexVitals patient workflow.

## Included
- Vite + React + TypeScript project configuration
- Responsive navy / cyan healthcare UI foundation
- Ten patient-side page screens: Welcome, Identification, Login, Registration, Confirmation, Consent, Device Checklist, Test Selection, Blood Pressure, and Pulse Oximeter
- React Router navigation
- React Hook Form + Zod validation
- Fictional mock patient data and simulated login / registration
- Reusable form controls, theme tokens, and API service boundary
- VS Code workspace recommendations and Git ignore rules

## Run locally
Prerequisites: Node.js LTS, npm, and Google Chrome.

```bash
cd frontend
npm install
npm run dev
```

Production build:
```bash
npm run build
npm run preview
```

## Demo credentials
- Patient ID: `NV-1001`
- Date of birth: `2000-01-15`

All patient data and readings in this project are fictional/demo data. Do not enter real patient information.

## Project structure
- `frontend/src/pages/patient`: Patient login and registration
- `frontend/src/components`: Shared UI and form components
- `frontend/src/mock`: Fictional demo records
- `frontend/src/services`: API boundary for future backend integration
- `frontend/src/types`: Shared TypeScript models
- `frontend/src/styles`: Global design tokens and styles

## Important integration notes
- Authentication, patient ID generation, and persistence are simulated in the browser.
- No real medical readings, backend, database, Raspberry Pi, BLE, or device SDK integration is included.
- Configure a private repository and access-restricted preview only after company approval.
- The supplied Figma prototype could not be opened by the generation environment. This implementation follows the documented NexVitals brief and the previously described navy/blue/cyan landscape touchscreen direction. Compare against the live Figma before sign-off.


## Day 2 patient-side pages
Routes are available individually for review:
- `/patient/welcome`
- `/patient/identification`
- `/patient/login`
- `/patient/register`
- `/patient/confirmation`
- `/patient/consent`
- `/patient/device-checklist`
- `/patient/test-selection`
- `/patient/blood-pressure`
- `/patient/pulse-oximeter`

The new screens use shared workflow layout components and fictional sample values. Device readings are simulated; no Raspberry Pi, sensor, backend, or production consent integration is connected. The workflow pages are individually routable for review; end-to-end workflow/data integration remains outside this Day 2 scope.
