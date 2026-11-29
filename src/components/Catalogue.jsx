import { useState } from 'react'
import { COURSES } from '../data/catalogue.js'
import { fmtRange } from '../lib/schedule.js'

export default function Catalogue({ selection, onSelect, onRemove }) {
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const visible = COURSES.filter(
    (c) =>
      !q ||
      c.code.toLowerCase().includes(q) ||
      c.title.toLowerCase().includes(q),
  )

  return (
    <section className="catalogue">
      <h2>Course catalogue</h2>
      <input
        className="search"
        type="search"
        placeholder="Search courses — e.g. database, CS203…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <p className="muted">{visible.length} of {COURSES.length} courses</p>
      <div className="course-list">
        {visible.map((course) => {
          const selectedSection = selection[course.id]
          return (
            <article key={course.id} className="course-card">
              <header>
                <span className="course-code" style={{ background: course.color }}>
                  {course.code}
                </span>
                <div>
                  <h3>{course.title}</h3>
                  <p className="muted">{course.credits} credits</p>
                </div>
              </header>
              <ul className="section-list">
                {course.sections.map((section) => {
                  const isSelected = selectedSection === section.id
                  return (
                    <li key={section.id} className={isSelected ? 'selected' : ''}>
                      <div className="section-head">
                        <strong>{section.label}</strong>
                        <span className="muted">{section.instructor}</span>
                      </div>
                      <ul className="slot-list">
                        {section.slots.map((slot, i) => (
                          <li key={i}>
                            {slot.day} {fmtRange(slot.start, slot.end)} · {slot.type} · {slot.venue}
                          </li>
                        ))}
                      </ul>
                      {isSelected ? (
                        <button className="btn btn-ghost" onClick={() => onRemove(course.id)}>
                          Remove
                        </button>
                      ) : (
                        <button className="btn btn-primary" onClick={() => onSelect(course.id, section.id)}>
                          {selectedSection ? `Switch to ${section.label}` : `Add ${section.label}`}
                        </button>
                      )}
                    </li>
                  )
                })}
              </ul>
            </article>
          )
        })}
        {visible.length === 0 && <p className="muted">No courses match “{query}”.</p>}
      </div>
    </section>
  )
}
