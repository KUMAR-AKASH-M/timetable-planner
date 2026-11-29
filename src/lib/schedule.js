import { COURSES, DAYS, GRID_START, GRID_END } from '../data/catalogue.js'

export function toMinutes(hhmm) {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

export function toLabel(minutes) {
  const h24 = Math.floor(minutes / 60)
  const m = minutes % 60
  const suffix = h24 >= 12 ? 'PM' : 'AM'
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12
  return `${h12}:${String(m).padStart(2, '0')} ${suffix}`
}

export function fmtRange(start, end) {
  return `${toLabel(toMinutes(start))} – ${toLabel(toMinutes(end))}`
}

export function getCourse(courseId) {
  return COURSES.find((c) => c.id === courseId)
}

export function getSection(courseId, sectionId) {
  const course = getCourse(courseId)
  return course?.sections.find((s) => s.id === sectionId)
}

// Flatten the current selection into dated slot entries.
export function selectedSlots(selection) {
  const out = []
  for (const [courseId, sectionId] of Object.entries(selection)) {
    const course = getCourse(courseId)
    const section = getSection(courseId, sectionId)
    if (!course || !section) continue
    for (const slot of section.slots) {
      out.push({
        courseId,
        courseCode: course.code,
        courseTitle: course.title,
        color: course.color,
        sectionId,
        sectionLabel: section.label,
        instructor: section.instructor,
        ...slot,
        startMin: toMinutes(slot.start),
        endMin: toMinutes(slot.end),
      })
    }
  }
  return out
}

function overlaps(a, b) {
  return a.day === b.day && a.startMin < b.endMin && b.startMin < a.endMin
}

// Every pair of slots from different courses that overlap.
export function findClashes(selection) {
  const slots = selectedSlots(selection)
  const clashes = []
  for (let i = 0; i < slots.length; i++) {
    for (let j = i + 1; j < slots.length; j++) {
      if (slots[i].courseId === slots[j].courseId) continue
      if (overlaps(slots[i], slots[j])) {
        clashes.push({ a: slots[i], b: slots[j] })
      }
    }
  }
  return clashes
}

export function clashSlotKeys(selection) {
  const keys = new Set()
  for (const { a, b } of findClashes(selection)) {
    keys.add(`${a.courseId}/${a.sectionId}/${a.day}/${a.start}`)
    keys.add(`${b.courseId}/${b.sectionId}/${b.day}/${b.start}`)
  }
  return keys
}

// For a course whose selected section clashes, suggest other sections of the
// same course whose slots do not overlap any other selected course's slots.
export function suggestAlternatives(selection, courseId) {
  const course = getCourse(courseId)
  if (!course) return []
  const others = selectedSlots(selection).filter((s) => s.courseId !== courseId)
  return course.sections
    .filter((s) => s.id !== selection[courseId])
    .map((section) => {
      const bad = section.slots.some((slot) =>
        others.some((o) =>
          overlaps(
            { ...slot, startMin: toMinutes(slot.start), endMin: toMinutes(slot.end) },
            o,
          ),
        ),
      )
      return { section, clashes: bad }
    })
    .filter((x) => !x.clashes)
    .map((x) => x.section)
}

// Free gaps of 60+ minutes between the first and last class of each day,
// plus fully free days.
export function findGaps(selection) {
  const slots = selectedSlots(selection)
  const gaps = []
  for (const day of DAYS) {
    const daySlots = slots
      .filter((s) => s.day === day)
      .sort((a, b) => a.startMin - b.startMin)
    if (daySlots.length === 0) {
      gaps.push({ day, startMin: GRID_START, endMin: GRID_END, wholeDay: true })
      continue
    }
    let cursor = daySlots[0].endMin
    for (let i = 1; i < daySlots.length; i++) {
      const next = daySlots[i]
      if (next.startMin - cursor >= 60) {
        gaps.push({ day, startMin: cursor, endMin: next.startMin, wholeDay: false })
      }
      cursor = Math.max(cursor, next.endMin)
    }
  }
  return gaps
}

// Would picking this section clash with the other selected courses?
// Switching sections within the same course replaces it, so only other
// courses count. The currently selected section always "fits" itself.
export function sectionFits(selection, courseId, sectionId) {
  if (selection[courseId] === sectionId) return true
  const candidate = { ...selection, [courseId]: sectionId }
  return !findClashes(candidate).some(
    (c) => c.a.courseId === courseId || c.b.courseId === courseId,
  )
}

// Lay out one day's blocks side by side where they overlap (calendar style).
// Returns each slot with `col` (0-based) and `cols` (columns in its overlap
// group). Non-overlapping slots get col 0, cols 1 — full width.
export function layoutDaySlots(daySlots) {
  const sorted = [...daySlots].sort(
    (a, b) => a.startMin - b.startMin || b.endMin - a.endMin,
  )
  const placed = []
  let cluster = []
  let clusterEnd = -1
  const flushCluster = () => {
    if (cluster.length === 0) return
    const colEnds = []
    const done = []
    for (const s of cluster) {
      let ci = colEnds.findIndex((end) => end <= s.startMin)
      if (ci === -1) {
        colEnds.push(s.endMin)
        ci = colEnds.length - 1
      } else {
        colEnds[ci] = s.endMin
      }
      done.push({ ...s, col: ci })
    }
    for (const d of done) placed.push({ ...d, cols: colEnds.length })
    cluster = []
    clusterEnd = -1
  }
  for (const s of sorted) {
    if (cluster.length > 0 && s.startMin >= clusterEnd) flushCluster()
    cluster.push(s)
    clusterEnd = Math.max(clusterEnd, s.endMin)
  }
  flushCluster()
  return placed
}

export function planStats(selection) {
  const slots = selectedSlots(selection)
  const courses = Object.keys(selection).length
  const credits = Object.keys(selection).reduce(
    (sum, id) => sum + (getCourse(id)?.credits ?? 0),
    0,
  )
  const hours = slots.reduce((sum, s) => sum + (s.endMin - s.startMin) / 60, 0)
  const clashes = findClashes(selection).length
  const freeDays = DAYS.filter((d) => !slots.some((s) => s.day === d)).length
  return { courses, credits, hours, clashes, freeDays }
}
