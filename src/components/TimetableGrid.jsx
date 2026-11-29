import { DAYS, GRID_START, GRID_END } from '../data/catalogue.js'
import { selectedSlots, clashSlotKeys, toLabel } from '../lib/schedule.js'

const PX_PER_MIN = 1

export default function TimetableGrid({ selection, onRemove }) {
  const slots = selectedSlots(selection)
  const clashKeys = clashSlotKeys(selection)
  const totalMin = GRID_END - GRID_START
  const hours = []
  for (let m = GRID_START; m < GRID_END; m += 60) hours.push(m)

  return (
    <div className="grid-wrap">
      <div className="grid" style={{ gridTemplateColumns: `52px repeat(${DAYS.length}, 1fr)` }}>
        <div className="grid-corner" />
        {DAYS.map((d) => (
          <div key={d} className="grid-day-head">{d}</div>
        ))}
        <div className="grid-times">
          {hours.map((m) => (
            <div key={m} className="grid-time" style={{ height: 60 * PX_PER_MIN }}>
              {toLabel(m)}
            </div>
          ))}
        </div>
        {DAYS.map((day) => (
          <div
            key={day}
            className="grid-col"
            style={{ height: totalMin * PX_PER_MIN }}
          >
            {hours.map((m) => (
              <div
                key={m}
                className="grid-hour-line"
                style={{ top: (m - GRID_START) * PX_PER_MIN }}
              />
            ))}
            {slots
              .filter((s) => s.day === day)
              .map((s) => {
                const key = `${s.courseId}/${s.sectionId}/${s.day}/${s.start}`
                const clashing = clashKeys.has(key)
                return (
                  <div
                    key={key}
                    className={`grid-block${clashing ? ' clash' : ''}`}
                    style={{
                      top: (s.startMin - GRID_START) * PX_PER_MIN,
                      height: (s.endMin - s.startMin) * PX_PER_MIN - 2,
                      background: clashing ? '#fee2e2' : `${s.color}1f`,
                      borderLeft: `4px solid ${clashing ? '#dc2626' : s.color}`,
                    }}
                    title={`${s.courseCode} ${s.sectionLabel} — ${s.instructor}, ${s.venue}`}
                  >
                    <strong>{s.courseCode}</strong>
                    <span>{s.type} · {s.venue}</span>
                    <span>{toLabel(s.startMin)}–{toLabel(s.endMin)}</span>
                    {clashing && <span className="clash-badge">CLASH</span>}
                    <button
                      className="block-remove"
                      onClick={() => onRemove(s.courseId)}
                      title={`Remove ${s.courseCode}`}
                    >
                      ×
                    </button>
                  </div>
                )
              })}
          </div>
        ))}
      </div>
      {slots.length === 0 && (
        <p className="grid-empty">No sections selected yet — pick a section from the catalogue to see your week fill in.</p>
      )}
    </div>
  )
}
