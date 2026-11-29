import { useEffect, useState } from 'react'
import Catalogue from './components/Catalogue.jsx'
import TimetableGrid from './components/TimetableGrid.jsx'
import ClashPanel from './components/ClashPanel.jsx'
import PlanManager, { loadPlans } from './components/PlanManager.jsx'
import { planStats } from './lib/schedule.js'

export default function App() {
  const [selection, setSelection] = useState({})
  const [plans, setPlans] = useState(() => loadPlans())

  useEffect(() => {
    document.title = 'Timetable Planner — Personal Timetable & Clash Detection'
  }, [])

  const select = (courseId, sectionId) =>
    setSelection((prev) => ({ ...prev, [courseId]: sectionId }))

  const remove = (courseId) =>
    setSelection((prev) => {
      const next = { ...prev }
      delete next[courseId]
      return next
    })

  const clearAll = () => setSelection({})

  const stats = planStats(selection)

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1>Timetable Planner</h1>
          <p>Pick sections, see your week, catch clashes before the term starts.</p>
        </div>
        <div className="stats">
          <div className="stat"><strong>{stats.courses}</strong><span>courses</span></div>
          <div className="stat"><strong>{stats.credits}</strong><span>credits</span></div>
          <div className="stat"><strong>{stats.hours.toFixed(0)}h</strong><span>per week</span></div>
          <div className={`stat${stats.clashes > 0 ? ' stat-bad' : ' stat-good'}`}>
            <strong>{stats.clashes}</strong><span>clashes</span>
          </div>
          <div className="stat"><strong>{stats.freeDays}</strong><span>free days</span></div>
          {Object.keys(selection).length > 0 && (
            <button className="btn btn-ghost" onClick={clearAll}>Clear all</button>
          )}
        </div>
      </header>

      <main className="layout">
        <Catalogue selection={selection} onSelect={select} onRemove={remove} />
        <div className="main-col">
          <TimetableGrid selection={selection} onRemove={remove} />
          <div className="side-panels">
            <ClashPanel selection={selection} onSelect={select} />
            <PlanManager
              selection={selection}
              onLoad={setSelection}
              plans={plans}
              setPlans={setPlans}
            />
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <p>
          Sample catalogue: 10 courses, 22 sections. Swap in your own college’s data by
          editing <code>src/data/catalogue.js</code> — same shape, no code changes needed.
          Plans are saved in your browser (localStorage).
        </p>
      </footer>
    </div>
  )
}
