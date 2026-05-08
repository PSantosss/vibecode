# RxFlow

RxFlow is a React web application for generating print-ready prescriptions through:
- manual prescription entry
- bulk CSV imports
- grouped multi-formulary routing per patient
- local draft saving and restore

## Requirements

- Node.js 18+
- npm 9+

## Run Locally

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000).

## CSV Format

Use a header row with these columns:

`PatientName,Age,MedicineName,Dosage,Frequency,Duration,Formulary`

Example:

```csv
PatientName,Age,MedicineName,Dosage,Frequency,Duration,Formulary
Jane Doe,42,Amoxicillin,500mg,TID,7 days,Standard
```

Notes:
- `Formulary` is optional and defaults to `Standard`.
- Quoted CSV values are supported (for example: `"Doe, Jane"`).
- Rows with invalid required fields are skipped and reported.

## Scripts

- `npm start` - run development server
- `npm test` - run tests
- `npm run build` - create production build

## Current Architecture

- `src/PrescriptionApp.js` - top-level orchestration and state
- `src/components/` - presentational/interactive UI modules
- `src/utils/` - CSV parsing, validation, grouping, and local draft services
