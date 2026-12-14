# name of non-profit

Constraint-based volunteer matching and adaptive scheduling platform for SLCEF.

## Table of Contents

- [Overview](#overview)
  - [Purpose](#purpose)
  - [Team](#team)
- [Getting Started And Contributing](#getting-started-and-contributing)
- [Supabase Setup](#supabase-setup)

## Overview

A volunteer management platform for San Luis Coastal Education Foundation (SLCEF) that automates volunteer matching for Cal Poly’s College Corps students across 15 school programs based on availability, location, transportation, and preferences. Features constraint-based scheduling, minimal-disruption rescheduling, and an admin dashboard for managing placements, volunteer information, and program coverage.

### Purpose

San Luis Coastal Education Foundation supports educational opportunities and enrichment programs across schools in San Luis Obispo County. Coordinating volunteers across multiple school sites currently requires extensive manual scheduling, making it difficult to accommodate changing availability, transportation constraints, and program needs without disrupting existing assignments.

This project aims to streamline volunteer coordination by reducing administrative workload, improving scheduling flexibility, and ensuring consistent volunteer coverage so that more students can benefit from the foundation's educational programs.

### Team

The San Luis Coastal Education Foundation team consists of 15 Cal Poly students. Over the course of about 9 months, we worked as a team to deploy this web application. The team members are listed below:

- [Zoey Lim](https://www.linkedin.com/in/zoey-s-lim) - Project Manager
- [First Last](https://www.linkedin.com/) - Designer
- [Vincent Le](https://www.linkedin.com/in/vincentrle) - Tech Lead
- [Chloe Low](https://www.linkedin.com/in/chloe-is-low/) - Tech Lead
- [Bisman Kaur](www.linkedin.com/in/bisman-kaur-82443a437) - Software Developer
- [Edgar Olozagaste-Olea](https://www.linkedin.com/in/eolozagaste/) - Software Developer
- [Kayla Tran](https://www.linkedin.com/in/kayla-tran-040401284) - Software Developer
- [Ethan Ikenaga](https://www.linkedin.com/in/ethanikenaga) - Software Developer
- [First Last](https://www.linkedin.com/) - Software Developer
- [Tharini Senthil](https://www.linkedin.com/in/tharinisenthil/) - Software Developer
- [Preston Silva](https://www.linkedin.com/in/preston-silva) - Software Developer
- [Dorsey Campbell](https://www.linkedin.com/dorseycampbell) - Software Developer
- [Dane Stilinovich](https://www.linkedin.com/in/dane-stilinovich-081248317) - Software Developer

## Getting Started And Contributing

Visit [getting-started.md](docs/getting-started.md) on info for how to set up this repo.

Visit [contributing.md](docs/contributing.md) on info for how to contribute to this repo.

## Supabase Setup

1. Copy `.env.example` to `.env.local` and fill in the values from the Supabase dashboard (Project Settings → API Keys and Data API).
2. Link the CLI to the project:
   ```bash
   npx supabase link --project-ref <project-ref>
   ```
3. Apply the migrations in `supabase/migrations`:
   ```bash
   npx supabase db push
   ```
4. Regenerate the database types (writes `src/types/database.ts`):
   ```bash
   npm run db:types
   ```

> **Never import `src/lib/supabase/admin.ts` in client code.** It uses `SUPABASE_SECRET_KEY`, which bypasses Row Level Security. Use `src/lib/supabase/client.ts` in Client Components and `src/lib/supabase/server.ts` on the server.
