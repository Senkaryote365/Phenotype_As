# Asia Fitzpatrick Phototype Atlas (2026 Estimates)

Interactive web dashboard visualizing sub-national 2026 population estimates across **Fitzpatrick Skin Types I–VI** for **8 Asian countries** and **242 administrative divisions**, built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, and **Chart.js**.

## Coverage

| Country | Divisions Included | Regions |
| --- | --- | --- |
| India | 36 (28 States & 8 Union Territories) | North, West, Central, East, South, Northeast, Islands |
| Pakistan | 7 (4 Provinces & 3 Territories) | North, Central, South, West |
| Afghanistan | 34 Provinces | Central, North, Northeast, East, South, West |
| Bangladesh | 8 Divisions | Central, North, Northeast, West, Southwest, South, Southeast |
| China | 33 Provincial-Level Divisions | North, Northeast, East, Central, South, Southwest, Northwest |
| Indonesia | 38 Provinces | Java, Sumatra, Kalimantan, Sulawesi, Bali & Nusa Tenggara, Maluku & Papua |
| Thailand | 77 (Bangkok & 76 Provinces) | Central, North, Northeast, East, West, South |
| Sri Lanka | 9 Provinces | West, Central, South, North, East |

## Features

- **Country Switcher & National Overview**: Animated 2026 population counter, dominant national phototypes summary, interactive Fitzpatrick spectrum bar, and 6 clickable Type I–VI KPI tiles.
- **Regional Analytics**: Stacked bar chart via Chart.js with toggleable **Percentage (%)** and **Population (Millions)** modes, paired with a Fitzpatrick Scale clinical reference guide.
- **Search, Filter & Views**: Instant search by division/region/type, region pills, division-type filter, multi-criteria sorting (population, alphabetical, or highest share of any Fitzpatrick Type I–VI), and **Tiles** vs. **Table** views.
- **Division Inspector Modal**: Click any division to view its doughnut chart breakdown, regional phototype notes, country share, and percentage-point variance vs. the national average.
- **Cross-Region Comparison Modal**: Side-by-side grouped bar chart and numerical diff table comparing any two divisions within or across countries.
- **CSV Export**: Export the active country's complete dataset (percentages and reconciled population counts) as a `.csv` file.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **UI**: React 19, Tailwind CSS v4 (`@tailwindcss/postcss`)
- **Language**: TypeScript (strict mode)
- **Charts**: Chart.js 4

## Project Structure

```text
src/
├── app/
│   ├── globals.css          # Tailwind v4 @theme tokens & keyframes
│   ├── layout.tsx           # Root layout & Inter font links
│   └── page.tsx             # Home page entry
├── components/
│   ├── CompareModal.tsx     # Cross-region comparison modal + bar chart
│   ├── DetailModal.tsx      # Division inspector modal + doughnut chart
│   ├── FitzpatrickAtlas.tsx # Main interactive dashboard client component
│   ├── MethodologyModal.tsx # Methodology & disclaimer modal
│   └── RegionalChart.tsx    # Regional stacked bar chart
├── data/
│   └── fitzpatrick.ts       # Country definitions, division datasets & precomputation
├── types/
│   └── fitzpatrick.ts       # Strict TypeScript interfaces & union types
└── utils/
    └── format.ts            # Number and compact population formatters
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

- `npm run dev` — Start the Next.js development server
- `npm run typecheck` — Run `tsc --noEmit`
- `npm run build` — Build the production bundle
- `npm run start` — Serve the production build

## Data Disclaimer

Official national censuses in the listed countries do not collect skin tone or Fitzpatrick phototype counts. All Fitzpatrick percentages and derived population counts in this application are **statistical estimates** constructed for educational, dermatological planning, and data visualization purposes only.
