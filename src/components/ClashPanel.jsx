import {
  Box, Typography, Paper, Alert, List, ListItem, ListItemText,
  Button, Divider,
} from '@mui/material'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import { findClashes, suggestAlternatives, findGaps, fmtRange, toLabel } from '../lib/schedule.js'

export default function ClashPanel({ selection, onSelect }) {
  const clashes = findClashes(selection)
  const gaps = findGaps(selection)
  const clashedCourses = [...new Set(clashes.flatMap((c) => [c.a.courseId, c.b.courseId]))]

  return (
    <Paper variant="outlined" sx={{ p: 2 }}>
      <Typography variant="h6" gutterBottom>Clashes &amp; gaps</Typography>

      {clashes.length === 0 ? (
        <Alert severity="success" icon={<CheckCircleIcon />} sx={{ mb: 2 }}>
          No clashes — every selected section fits.
        </Alert>
      ) : (
        <>
          <Alert severity="warning" sx={{ mb: 1 }}>
            {clashes.length} clash{clashes.length > 1 ? 'es' : ''} — two classes at the same time
          </Alert>
          <List dense>
            {clashes.map((c, i) => (
              <ListItem key={i} sx={{ bgcolor: '#fef2f2', borderRadius: 2, mb: 1 }}>
                <ListItemText
                  primary={`${c.a.courseCode} ${c.a.sectionLabel} vs ${c.b.courseCode} ${c.b.sectionLabel}`}
                  secondary={`${c.a.day} ${fmtRange(
                    c.a.startMin < c.b.startMin ? c.a.start : c.b.start,
                    c.a.endMin > c.b.endMin ? c.a.end : c.b.end,
                  )} · ${c.a.venue} / ${c.b.venue}`}
                />
              </ListItem>
            ))}
          </List>

          {clashedCourses.map((courseId) => {
            const alts = suggestAlternatives(selection, courseId)
            const course = clashes
              .flatMap((c) => [c.a, c.b])
              .find((s) => s.courseId === courseId)
            return (
              <Box key={courseId} sx={{ bgcolor: 'primary.50', borderRadius: 2, p: 1.5, mb: 1.5 }}>
                <Typography variant="subtitle2" gutterBottom>
                  Alternatives for {course.courseCode}
                </Typography>
                {alts.length === 0 ? (
                  <Typography variant="body2" color="text.secondary">
                    No other section of {course.courseCode} avoids the clash — try moving a
                    different course instead.
                  </Typography>
                ) : (
                  <List dense disablePadding>
                    {alts.map((section) => (
                      <ListItem
                        key={section.id}
                        disableGutters
                        secondaryAction={
                          <Button size="small" variant="contained" onClick={() => onSelect(courseId, section.id)}>
                            Switch
                          </Button>
                        }
                      >
                        <ListItemText
                          primary={`${section.label} — ${section.instructor}`}
                          secondary={section.slots
                            .map((s) => `${s.day} ${fmtRange(s.start, s.end)} · ${s.venue}`)
                            .join(' · ')}
                        />
                      </ListItem>
                    ))}
                  </List>
                )}
              </Box>
            )
          })}
        </>
      )}

      <Divider sx={{ my: 2 }} />
      <Typography variant="subtitle1" sx={{ fontWeight: 700 }} gutterBottom>Free gaps</Typography>
      {gaps.length === 0 ? (
        <Typography variant="body2" color="text.secondary">No gaps of an hour or more.</Typography>
      ) : (
        <List dense disablePadding>
          {gaps.map((g, i) => (
            <ListItem key={i} disableGutters disablePadding>
              <ListItemText
                primary={g.wholeDay
                  ? `${g.day} — whole day free`
                  : `${g.day} ${toLabel(g.startMin)}–${toLabel(g.endMin)} · ${((g.endMin - g.startMin) / 60).toFixed(0)}h free`}
                primaryTypographyProps={{ variant: 'body2' }}
              />
            </ListItem>
          ))}
        </List>
      )}
    </Paper>
  )
}
