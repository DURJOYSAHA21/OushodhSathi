# OushodhSathi (ওষুধসাথী)

> **Your Bangla Voice Assistant for Safer Pharmacy Services.**  
> Aethermind 2026 · Medical & Healthcare Track

## Overview

**OushodhSathi (ওষুধসাথী)** is a Bangla voice-first pharmacy staff assistant designed to help rural pharmacy dispensers identify medicines, inspect verified regulatory information, review prescription requirements, and record human-confirmed dispensing checks.

**Safety Boundary:** OushodhSathi does not diagnose customers, prescribe medicines, or recommend antibiotics based on symptoms. The licensed pharmacist remains responsible for all dispensing decisions.

## Round 1 Submission Scope (Compliance Notice)

In accordance with **Section 3.2** and **Section 5.3** of the Aethermind 2026 Official Rulebook:
- This repository contains **only the Round 1 frontend-only UI prototype and documentation**.
- **No backend server, database schema, external API integration, or AI/ML model implementation** is included prior to December 11, 2026 at 12:00 PM.
- All screens operate purely in the browser using static client-side sample records (`src/data/mockMedicines.ts`) and local React state (`src/context/AppContext.tsx`).

## UN SDG Alignment

- **SDG 3 — Good Health and Well-Being (Target 3.8):** *Achieve universal health coverage, including financial risk protection, access to quality essential health-care services and access to safe, effective, quality and affordable essential medicines and vaccines for all.*
- OushodhSathi supports Target 3.8 at the rural pharmacy counter by lowering language and spelling friction during medicine identification and making prescription-requirement verification easier to follow.

## Frontend Routes Implemented

### Public Pages
- `/` — Landing Page
- `/login` — Staff Login Portal
- `/register` — Pharmacy Registration Workflow
- `/forgot-password` — Password Recovery

### Pharmacy Staff Application
- `/app/dashboard` — Pharmacy Staff Dashboard
- `/app/assistant` — Bangla Voice Assistant (editable transcript & speech presets)
- `/app/medicines/search` — Visual Medicine Search & Candidate Cards
- `/app/medicines/:medicineId` — Medicine Details & Regulatory Information
- `/app/prescription/scan` — Prescription Upload & OCR Preview
- `/app/prescription/:prescriptionId/verify` — Prescription Verification
- `/app/dispense/:caseId` — Dispensing Safety Check (Human Confirmation)
- `/app/history` — Medicine Activity History

### Administration & Settings
- `/app/admin/staff` — Pharmacy & Staff Management
- `/app/catalogue` — Trusted Medicine Catalogue
- `/app/settings` — Settings, Language (`EN / বাংলা`) & Voice Preferences

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## AI, Open-Source Libraries & External Asset Disclosures (Section 7.2)

In compliance with **Section 7.2** of the Aethermind 2026 Official Rulebook, all AI tools, open-source libraries, fonts, and external media assets used in this Round 1 frontend repository are listed below:

### AI Tools Used
- **Google Antigravity (Gemini):** Used as an AI coding assistant to help scaffold React/TypeScript components, styling, bilingual (`EN / বাংলা`) UI copy, and static sample data structures.
- **ChatGPT:** Used during early product planning and frontend sitemap design.
- *No AI-generated images or videos are included in this repository.*

### Open-Source Libraries & Frameworks
- [React](https://react.dev/) (MIT License)
- [React Router](https://reactrouter.com/) (MIT License)
- [TypeScript](https://www.typescriptlang.org/) (Apache-2.0 License)
- [Vite](https://vite.dev/) (MIT License)
- [Tailwind CSS](https://tailwindcss.com/) (MIT License)
- [Lucide React](https://lucide.dev/) (ISC License)

### Typography
- [Google Fonts](https://fonts.google.com/): `Inter`, `Noto Sans Bengali`, and `Instrument Serif` (SIL Open Font License 1.1).

### Medicine Photographs (Wikimedia Commons)
All medicine photos stored in `public/medicines/` are real photographs sourced from [Wikimedia Commons](https://commons.wikimedia.org/) under their respective open licenses:
- `public/medicines/napa-500.jpg` — [File:Paracetamol acetaminophen 500 mg pills.jpg](https://commons.wikimedia.org/wiki/File:Paracetamol_acetaminophen_500_mg_pills.jpg)
- `public/medicines/napa-extend.jpg` — [File:Panadol 500 mg.jpg](https://commons.wikimedia.org/wiki/File:Panadol_500_mg.jpg)
- `public/medicines/seclo-20.jpg` — [File:Omeprazole 20mg.jpg](https://commons.wikimedia.org/wiki/File:Omeprazole_20mg.jpg)
- `public/medicines/seclo-40.jpg` — [File:Omeprazol Activis capsules.jpg](https://commons.wikimedia.org/wiki/File:Omeprazol_Activis_capsules.jpg)
- `public/medicines/azithro-500.jpg` — [File:Azitromycin.jpg](https://commons.wikimedia.org/wiki/File:Azitromycin.jpg)
- `public/medicines/moxacil-250.jpg` — [File:Amoxicillin 500mg capsules on a plate (Sandoz).jpg](https://commons.wikimedia.org/wiki/File:Amoxicillin_500mg_capsules_on_a_plate_(Sandoz).jpg)

## License

This project is open-source and licensed under the **MIT License** — see the [LICENSE](./LICENSE) file for details.
