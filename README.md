<div align="center">

# Seqxio

**Monitor and manage waste collection operations in real time.**

A responsive dashboard for tracking projects, waste volumes, collection areas, and daily operations, all in one clean interface.

[**Live Demo**](https://seqxio-db.vercel.app) · [**Repository**](https://github.com/aksharpoonia9999-dev/seqxio-db)

![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![MapLibre](https://img.shields.io/badge/MapLibre_GL-396CB2?style=flat-square&logo=maplibre&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

</div>


## Features

- **Stats overview:** total and ended projects with month-over-month change
- **Waste summary:** bar chart with daily/weekly and lbs/tons toggles
- **Project progress:** animated ring chart for completed, in-progress, and pending work
- **Interactive map:** satellite view with clustered collection points, click a cluster to zoom in
- **Calendar:** month/year picker with notes on any day
- **Photo gallery:** upload and remove recent photos
- **Roads:** status list (red, amber, green) with the option to add new roads
- **Time tracker:** start, pause, and reset timer
- **Responsive and accessible:** mobile drawer navigation, keyboard support, ARIA labels

## Tech Stack

| Area | Tools |
|---|---|
| Framework | Next.js (App Router), React |
| Styling | Tailwind CSS v4 |
| Maps | MapLibre GL JS, MapTiler |
| Font | Inter (`next/font`) |
| Hosting | Vercel |

## Getting Started

```bash
git clone https://github.com/aksharpoonia9999-dev/seqxio-db.git
cd seqxio-db
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Map Setup

The map uses [MapTiler](https://cloud.maptiler.com/) tiles. Create a free API key and set `MAPTILER_KEY` in `src/components/dashboard/InteractiveMap.jsx`.