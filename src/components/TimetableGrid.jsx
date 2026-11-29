import { useState } from 'react'
import {
  Box, Typography, Paper, Chip, IconButton, Tabs, Tab,
  List, ListItem, ListItemText, useMediaQuery,
} from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import { DAYS, GRID_START, GRID_END } from '../data/catalogue.js'
import { selectedSlots, clashSlotKeys, layoutDaySlots, toLabel } from '../lib/schedule.js'

const PX_PER_MIN = 1

export default function TimetableGrid({ selection, onRemove }) {
  const isMobile = useMediaQuery('(max-width:900px)')
  const slots = selectedSlots(selection)
  const clashKeys = clashSlotKeys(selection)
  const [day, setDay] = useState('Mon')

  if (isMobile) {
    return <MobileDayView slots={slots} clashKeys={clashKeys} day={day} setDay={setDay} onRemove={onRemove} />
  }

  const totalMin = GRID_END - GRID_START
  const hours = []
  for (let m = GRID_START; m < GRID_END; m += 60) hours.push(m)

  return (
    <Paper variant="outlined" sx={{ p: 2 }}>
      <Typography variant="h6" gutterBottom>Your week</Typography>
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
          {DAYS.map((d) => (
            <div
              key={d}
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
              {layoutDaySlots(slots.filter((s) => s.day === d)).map((s) => {
                const key = `${s.courseId}/${s.sectionId}/${s.day}/${s.start}`
                const clashing = clashKeys.has(key)
                return (
                  <Paper
                    key={key}
                    elevation={1}
                    className="grid-block"
                    sx={{
                      top: (s.startMin - GRID_START) * PX_PER_MIN,
                      height: (s.endMin - s.startMin) * PX_PER_MIN - 2,
                      left: `calc(${(s.col / s.cols) * 100}% + 2px)`,
                      width: `calc(${100 / s.cols}% - 4px)`,
                      right: 'auto',
                      bgcolor: clashing ? '#fee2e2' : `${s.color}1f`,
                      borderLeft: `4px solid ${clashing ? '#dc2626' : s.color}`,
                    }}
                    title={`${s.courseCode} ${s.sectionLabel} — ${s.instructor}, ${s.venue}`}
                  >
                    {s.cols > 1 ? (
                      <>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, flexWrap: 'wrap' }}>
                          <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.8rem', lineHeight: 1.2 }}>
                            {s.courseCode}
                          </Typography>
                          {clashing && (
                            <Chip label="CLASH" color="error" size="small" sx={{ height: 16, fontSize: '0.6rem', fontWeight: 800 }} />
                          )}
                        </Box>
                        <Typography variant="caption" sx={{ lineHeight: 1.2 }}>
                          {toLabel(s.startMin)}–{toLabel(s.endMin)}
                        </Typography>
                      </>
                    ) : (
                      <>
                        <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.8rem', lineHeight: 1.2 }}>
                          {s.courseCode}
                        </Typography>
                        <Typography variant="caption" sx={{ lineHeight: 1.2 }}>
                          {s.type} · {s.venue}
                        </Typography>
                        <Typography variant="caption" sx={{ lineHeight: 1.2 }}>
                          {toLabel(s.startMin)}–{toLabel(s.endMin)}
                        </Typography>
                        {clashing && (
                          <Chip label="CLASH" color="error" size="small" sx={{ mt: 0.5, height: 18, fontSize: '0.65rem', fontWeight: 800, alignSelf: 'flex-start' }} />
                        )}
                      </>
                    )}
                    <IconButton
                      size="small"
                      className="block-remove"
                      onClick={() => onRemove(s.courseId)}
                      title={`Remove ${s.courseCode}`}
                      sx={{ p: 0 }}
                    >
                      <CloseIcon fontSize="small" />
                    </IconButton>
                  </Paper>
                )
              })}
            </div>
          ))}
        </div>
        {slots.length === 0 && (
          <Typography variant="body2" color="text.secondary" align="center" sx={{ mt: 2 }}>
            No sections selected yet — pick a section from the catalogue to see your week fill in.
          </Typography>
        )}
      </div>
    </Paper>
  )
}

// Small screens: one day at a time as a simple list — no sideways scrolling.
function MobileDayView({ slots, clashKeys, day, setDay, onRemove }) {
  const daySlots = slots.filter((s) => s.day === day).sort((a, b) => a.startMin - b.startMin)

  return (
    <Paper variant="outlined" sx={{ p: 2 }}>
      <Typography variant="h6" gutterBottom>Your week</Typography>
      <Tabs
        value={day}
        onChange={(_, v) => setDay(v)}
        variant="scrollable"
        scrollButtons="auto"
        sx={{ mb: 2 }}
      >
        {DAYS.map((d) => (
          <Tab key={d} value={d} label={d} />
        ))}
      </Tabs>
      {daySlots.length === 0 ? (
        <Typography variant="body2" color="text.secondary" align="center" sx={{ py: 2 }}>
          No classes on {day} — the whole day is free.
        </Typography>
      ) : (
        <List disablePadding>
          {daySlots.map((s) => {
            const key = `${s.courseId}/${s.sectionId}/${s.day}/${s.start}`
            const clashing = clashKeys.has(key)
            return (
              <ListItem
                key={key}
                sx={{
                  border: '1px solid',
                  borderColor: clashing ? 'error.main' : 'divider',
                  borderLeft: `4px solid ${clashing ? '#dc2626' : s.color}`,
                  bgcolor: clashing ? '#fee2e2' : 'background.paper',
                  borderRadius: 2,
                  mb: 1,
                }}
                secondaryAction={
                  <IconButton size="small" edge="end" onClick={() => onRemove(s.courseId)} title={`Remove ${s.courseCode}`}>
                    <CloseIcon fontSize="small" />
                  </IconButton>
                }
              >
                <ListItemText
                  primary={
                    <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', flexWrap: 'wrap' }}>
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>{s.courseCode}</Typography>
                      {clashing && <Chip label="CLASH" color="error" size="small" sx={{ height: 18, fontSize: '0.65rem', fontWeight: 800 }} />}
                    </Box>
                  }
                  secondary={`${toLabel(s.startMin)}–${toLabel(s.endMin)} · ${s.type} · ${s.venue} · ${s.instructor}`}
                />
              </ListItem>
            )
          })}
        </List>
      )}
      {slots.length === 0 && (
        <Typography variant="body2" color="text.secondary" align="center">
          No sections selected yet — pick a section from the catalogue above.
        </Typography>
      )}
    </Paper>
  )
}
