import { useState } from 'react'
import {
  Box, Typography, TextField, Card, CardContent, Chip, Button,
  List, ListItem, ListItemText, Divider, InputAdornment,
} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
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
    <Box>
      <Typography variant="h6" gutterBottom>Course catalogue</Typography>
      <TextField
        fullWidth
        size="small"
        placeholder="Search courses — e.g. database, CS203…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start"><SearchIcon color="action" /></InputAdornment>
          ),
        }}
        sx={{ mb: 1 }}
      />
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        {visible.length} of {COURSES.length} courses
      </Typography>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {visible.map((course) => {
          const selectedSection = selection[course.id]
          return (
            <Card key={course.id} variant="outlined">
              <CardContent sx={{ '&:last-child': { pb: 2 } }}>
                <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start', mb: 1 }}>
                  <Chip label={course.code} sx={{ bgcolor: course.color, color: '#fff', fontWeight: 700 }} />
                  <Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
                      {course.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {course.credits} credits
                    </Typography>
                  </Box>
                </Box>
                <List dense disablePadding>
                  {course.sections.map((section, idx) => {
                    const isSelected = selectedSection === section.id
                    return (
                      <Box key={section.id}>
                        {idx > 0 && <Divider sx={{ my: 1 }} />}
                        <ListItem
                          disableGutters
                          sx={{
                            flexDirection: 'column',
                            alignItems: 'stretch',
                            bgcolor: isSelected ? 'primary.50' : 'transparent',
                            borderRadius: 2,
                            px: isSelected ? 1 : 0,
                          }}
                        >
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1 }}>
                            <Typography variant="body2" sx={{ fontWeight: 700 }}>{section.label}</Typography>
                            <Typography variant="body2" color="text.secondary">{section.instructor}</Typography>
                          </Box>
                          <List dense disablePadding sx={{ my: 0.5 }}>
                            {section.slots.map((slot, i) => (
                              <ListItem key={i} disableGutters disablePadding>
                                <ListItemText
                                  primary={`${slot.day} ${fmtRange(slot.start, slot.end)} · ${slot.type} · ${slot.venue}`}
                                  primaryTypographyProps={{ variant: 'body2' }}
                                />
                              </ListItem>
                            ))}
                          </List>
                          {isSelected ? (
                            <Button size="small" variant="outlined" color="inherit" onClick={() => onRemove(course.id)} sx={{ alignSelf: 'flex-start' }}>
                              Remove
                            </Button>
                          ) : (
                            <Button size="small" variant="contained" onClick={() => onSelect(course.id, section.id)} sx={{ alignSelf: 'flex-start' }}>
                              {selectedSection ? `Switch to ${section.label}` : `Add ${section.label}`}
                            </Button>
                          )}
                        </ListItem>
                      </Box>
                    )
                  })}
                </List>
              </CardContent>
            </Card>
          )
        })}
        {visible.length === 0 && (
          <Typography variant="body2" color="text.secondary">No courses match “{query}”.</Typography>
        )}
      </Box>
    </Box>
  )
}
