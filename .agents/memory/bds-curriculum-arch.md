---
name: BDS Curriculum Architecture
description: How subject files are built, imported into subjects.ts, and surfaced in Sidebar.tsx for DentalGurukul
---

## Structure
Each subject lives in `artifacts/dentalgurukul/src/data/<slug>.ts`, exports a named const `<name>Subject: Subject`, and is imported into `subjects.ts` then spread into `subjectsData[]`.

## Current subjects in subjectsData (subjects.ts)
Inline: dental-anatomy (do NOT import dental-anatomy.ts — duplicate slug)
Imported: dental-materials, conservative-dentistry, endodontics, oral-surgery, public-health-dentistry, pharmacology, anatomy, biochemistry, physiology, general-surgery, orthodontics, prosthodontics, pedodontics, pathology, oral-radiology, oral-diagnosis, periodontology

## dental-anatomy.ts is dead code
File exists at 244KB but is NOT imported — the `dental-anatomy` subject is inline in subjects.ts (lines 54–2233 approx). Importing dental-anatomy.ts would create a duplicate slug and break the app.

## Sidebar nav entries
`artifacts/dentalgurukul/src/components/layout/Sidebar.tsx` — `navItems[]` array. Each new subject needs an entry with `badge: "New"`.

## Subject interface (subjects.ts)
`slug`, `title`, `units[]` → each unit: `id`, `title`, `topics[]` → each topic: full set of fields including `yearTag` (BDS1/BDS2/BDS3/FinalBDS), `highYield`, `notes` (HTML string), `vivaQuestions`, `preTestQuestions`, `postTestQuestions`, `flashcards`, `mnemonics`, `keyPoints`.

## dahMCQBank enrichment
After subjectsData array, a forEach loop enriches topic.postTestQuestions from `dahMCQBank` keyed by topic slug. New topics not in the bank are unaffected.

**Why:** This design allows adding subjects without touching the main array logic; just import + spread.

**How to apply:** When adding a new subject, always: (1) create the .ts file, (2) add import at top of subjects.ts, (3) spread into subjectsData, (4) add Sidebar nav entry, (5) run `pnpm tsc --noEmit` to verify.
