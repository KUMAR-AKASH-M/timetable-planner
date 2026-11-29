import { findClashes, suggestAlternatives, findGaps, fmtRange, toLabel } from '../lib/schedule.js'

export default function ClashPanel({ selection, onSelect }) {
  const clashes = findClashes(selection)
  const gaps = findGaps(selection)
  const clashedCourses = [...new Set(clashes.flatMap((c) => [c.a.courseId, c.b.courseId]))]

  return (
    <section className="panel">
      <h2>Clashes &amp; gaps</h2>

      {clashes.length === 0 ? (
        <p className="ok">✓ No clashes — every selected section fits.</p>
      ) : (
        <>
          <p className="warn">
            ⚠ {clashes.length} clash{clashes.length > 1 ? 'es' : ''} — two classes at the same time:
          </p>
          <ul className="clash-list">
            {clashes.map((c, i) => (
              <li key={i}>
                <strong>{c.a.courseCode}</strong> {c.a.sectionLabel} vs{' '}
                <strong>{c.b.courseCode}</strong> {c.b.sectionLabel}
                <br />
                <span className="muted">
                  {c.a.day} {fmtRange(
                    c.a.startMin < c.b.startMin ? c.a.start : c.b.start,
                    c.a.endMin > c.b.endMin ? c.a.end : c.b.end,
                  )}{' '}
                  · {c.a.venue} / {c.b.venue}
                </span>
              </li>
            ))}
          </ul>

          {clashedCourses.map((courseId) => {
            const alts = suggestAlternatives(selection, courseId)
            const course = clashes
              .flatMap((c) => [c.a, c.b])
              .find((s) => s.courseId === courseId)
            return (
              <div key={courseId} className="alt-box">
                <h3>Alternatives for {course.courseCode}</h3>
                {alts.length === 0 ? (
                  <p className="muted">
                    No other section of {course.courseCode} avoids the clash — try moving a
                    different course instead.
                  </p>
                ) : (
                  <ul className="alt-list">
                    {alts.map((section) => (
                      <li key={section.id}>
                        <div>
                          <strong>{section.label}</strong> — {section.instructor}
                          <br />
                          <span className="muted">
                            {section.slots
                              .map((s) => `${s.day} ${fmtRange(s.start, s.end)} · ${s.venue}`)
                              .join(' · ')}
                          </span>
                        </div>
                        <button
                          className="btn btn-primary"
                          onClick={() => onSelect(courseId, section.id)}
                        >
                          Switch
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )
          })}
        </>
      )}

      <h3>Free gaps</h3>
      {gaps.length === 0 ? (
        <p className="muted">No gaps of an hour or more.</p>
      ) : (
        <ul className="gap-list">
          {gaps.map((g, i) => (
            <li key={i}>
              {g.wholeDay ? (
                <><strong>{g.day}</strong> — whole day free</>
              ) : (
                <><strong>{g.day}</strong> {toLabel(g.startMin)}–{toLabel(g.endMin)} · {((g.endMin - g.startMin) / 60).toFixed(0)}h free</>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
