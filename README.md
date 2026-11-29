# Timetable Planner

Personal timetable planner with clash detection for students.

Elective and lab changes create clashes that students notice only after the
term starts. This app lets students pick sections from a course catalogue and
see a weekly timetable grid built instantly — with clashes flagged, free gaps
listed, alternative sections suggested, and multiple plans saved and compared.

## Features

- **Course catalogue** — 10 courses, 22 sections with slots, venues and
  instructors; search by code or title
- **Weekly timetable grid** — Mon–Sat, 8:00 AM–6:00 PM; one section per
  course, switch or remove anytime
- **Clash detection** — overlapping classes are highlighted red on the grid
  and listed with the exact overlapping window
- **Alternative sections** — for any clashed course, one-click switch to a
  section that fits the rest of your timetable
- **Free gaps** — gaps of an hour or more between classes, plus fully free days
- **Saved plans** — save the current timetable under a name, load or delete
  plans (stored in localStorage)
- **Compare plans** — pick any two saved plans and compare courses, credits,
  hours/week, clashes and free days side by side

## Run it

```bash
npm install
npm run dev     # dev server, hot reload
npm run build   # production build in dist/
npm run preview # serve the production build
```

## Customise the catalogue

Edit `src/data/catalogue.js` — add courses and sections in the same shape:

```js
{
  id: 'cs201', code: 'CS201', title: 'Data Structures', credits: 4, color: '#2563eb',
  sections: [
    {
      id: 'cs201-a', label: 'Section A', instructor: 'Dr. A. Sharma',
      slots: [
        { day: 'Mon', start: '09:00', end: '10:00', type: 'Lecture', venue: 'LH-3' },
      ],
    },
  ],
}
```

No other code changes needed — the grid, clash detection, gaps and
alternatives all work off that data.

## Tech

React 18 + Vite + Material UI (MUI v9). No backend, no database — everything runs in the browser.
