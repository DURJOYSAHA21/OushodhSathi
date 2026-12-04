# OushodhSathi (ওষুধসাথী) — Frontend Prototype

> **Your Bangla Voice Assistant for Safer Pharmacy Services.**

Frontend-only React + TypeScript + Vite application implementing the complete OushodhSathi UI/UX plan (interactive frontend application with illustrative sample datasets and no backend).

## Routes Implemented
- `/` — Landing Page
- `/login` — Staff Login Portal
- `/register` — Pharmacy Registration (Sample Flow)
- `/forgot-password` — Password Recovery
- `/app/dashboard` — Pharmacy Staff Dashboard
- `/app/assistant` — Bangla Voice Assistant (with editable transcript & presets)
- `/app/medicines/search` — Medicine Search Candidate Matches
- `/app/medicines/:medicineId` — Medicine Details & Regulatory Information
- `/app/prescription/scan` — Prescription Upload & OCR Extraction Preview
- `/app/prescription/:prescriptionId/verify` — Prescription Verification
- `/app/dispense/:caseId` — Dispensing Safety Check (Human Confirmation)
- `/app/history` — Medicine Activity History
- `/app/admin/staff` — Pharmacy & Staff Management
- `/app/catalogue` — Trusted Medicine Catalogue
- `/app/settings` — Settings & Language/Voice Preferences

## Run Locally
```bash
npm install
npm run dev
```
