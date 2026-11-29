import { useState } from 'react'
import { planStats } from '../lib/schedule.js'

const STORAGE_KEY = 'timetable-planner-plans'

export function loadPlans() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
  } catch {
    return []
  }
}

export default function PlanManager({ selection, onLoad, plans, setPlans }) {
  const [name, setName] = useState('')
  const [compareA, setCompareA] = useState('')
  const [compareB, setCompareB] = useState('')

  function savePlan() {
    const label = name.trim() || `Plan ${plans.length + 1}`
    const next = [...plans, { id: Date.now().toString(), name: label, selection }]
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    setPlans(next)
    setName('')
  }

  function deletePlan(id) {
    const next = plans.filter((p) => p.id !== id)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    setPlans(next)
    if (compareA === id) setCompareA('')
    if (compareB === id) setCompareB('')
  }

  const planA = plans.find((p) => p.id === compareA)
  const planB = plans.find((p) => p.id === compareB)

  return (
    <section className="panel">
      <h2>Saved plans</h2>
      <div className="save-row">
        <input
          type="text"
          placeholder="Plan name — e.g. Morning heavy"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && savePlan()}
        />
        <button className="btn btn-primary" onClick={savePlan} disabled={Object.keys(selection).length === 0}>
          Save current
        </button>
      </div>

      {plans.length === 0 ? (
        <p className="muted">No saved plans yet. Build a timetable above, then save it here to compare options later.</p>
      ) : (
        <ul className="plan-list">
          {plans.map((plan) => {
            const stats = planStats(plan.selection)
            return (
              <li key={plan.id}>
                <div>
                  <strong>{plan.name}</strong>
                  <br />
                  <span className="muted">
                    {stats.courses} courses · {stats.credits} credits · {stats.hours.toFixed(0)}h/week ·{' '}
                    {stats.clashes === 0 ? 'no clashes' : `${stats.clashes} clash${stats.clashes > 1 ? 'es' : ''}`}
                  </span>
                </div>
                <div className="plan-actions">
                  <button className="btn btn-ghost" onClick={() => onLoad(plan.selection)}>Load</button>
                  <button className="btn btn-danger" onClick={() => deletePlan(plan.id)}>Delete</button>
                </div>
              </li>
            )
          })}
        </ul>
      )}

      {plans.length >= 2 && (
        <div className="compare-box">
          <h3>Compare two plans</h3>
          <div className="compare-selects">
            <select value={compareA} onChange={(e) => setCompareA(e.target.value)}>
              <option value="">Pick plan A…</option>
              {plans.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
            <select value={compareB} onChange={(e) => setCompareB(e.target.value)}>
              <option value="">Pick plan B…</option>
              {plans.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </div>
          {planA && planB && (
            <table className="compare-table">
              <thead>
                <tr><th></th><th>{planA.name}</th><th>{planB.name}</th></tr>
              </thead>
              <tbody>
                {[
                  ['Courses', planStats(planA.selection).courses, planStats(planB.selection).courses],
                  ['Credits', planStats(planA.selection).credits, planStats(planB.selection).credits],
                  ['Hours / week', planStats(planA.selection).hours.toFixed(1), planStats(planB.selection).hours.toFixed(1)],
                  ['Clashes', planStats(planA.selection).clashes, planStats(planB.selection).clashes],
                  ['Free days', planStats(planA.selection).freeDays, planStats(planB.selection).freeDays],
                ].map(([label, a, b]) => (
                  <tr key={label}>
                    <td>{label}</td>
                    <td className={label === 'Clashes' && a < b ? 'better' : ''}>{a}</td>
                    <td className={label === 'Clashes' && b < a ? 'better' : ''}>{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </section>
  )
}
