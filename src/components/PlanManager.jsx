import { useState } from 'react'
import {
  Box, Typography, Paper, TextField, Button, List, ListItem, ListItemText,
  IconButton, FormControl, InputLabel, Select, MenuItem,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Divider,
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import UploadIcon from '@mui/icons-material/Upload'
import { planStats } from '../lib/schedule.js'
import { plansKey } from '../lib/auth.js'

export function loadPlans(key = 'timetable-planner-plans') {
  try {
    return JSON.parse(localStorage.getItem(key) ?? '[]')
  } catch {
    return []
  }
}

export default function PlanManager({ selection, onLoad, plans, setPlans, user }) {
  const [name, setName] = useState('')
  const [compareA, setCompareA] = useState('')
  const [compareB, setCompareB] = useState('')
  const key = plansKey(user)

  function savePlan() {
    const label = name.trim() || `Plan ${plans.length + 1}`
    const next = [...plans, { id: Date.now().toString(), name: label, selection }]
    localStorage.setItem(key, JSON.stringify(next))
    setPlans(next)
    setName('')
  }

  function deletePlan(id) {
    const next = plans.filter((p) => p.id !== id)
    localStorage.setItem(key, JSON.stringify(next))
    setPlans(next)
    if (compareA === id) setCompareA('')
    if (compareB === id) setCompareB('')
  }

  const planA = plans.find((p) => p.id === compareA)
  const planB = plans.find((p) => p.id === compareB)
  const statsA = planA ? planStats(planA.selection) : null
  const statsB = planB ? planStats(planB.selection) : null

  return (
    <Paper variant="outlined" sx={{ p: 2 }}>
      <Typography variant="h6" gutterBottom>Saved plans</Typography>
      <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
        <TextField
          size="small"
          fullWidth
          placeholder="Plan name — e.g. Morning heavy"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && savePlan()}
        />
        <Button variant="contained" onClick={savePlan} disabled={Object.keys(selection).length === 0}>
          Save current
        </Button>
      </Box>

      {plans.length === 0 ? (
        <Typography variant="body2" color="text.secondary">
          No saved plans yet. Build a timetable above, then save it here to compare options later.
        </Typography>
      ) : (
        <List dense disablePadding>
          {plans.map((plan) => {
            const stats = planStats(plan.selection)
            return (
              <ListItem
                key={plan.id}
                disableGutters
                sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2, mb: 1, px: 1.5 }}
                secondaryAction={
                  <Box sx={{ display: 'flex', gap: 0.5 }}>
                    <IconButton size="small" title="Load plan" onClick={() => onLoad(plan.selection)}>
                      <UploadIcon fontSize="small" />
                    </IconButton>
                    <IconButton size="small" title="Delete plan" color="error" onClick={() => deletePlan(plan.id)}>
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Box>
                }
              >
                <ListItemText
                  primary={plan.name}
                  secondary={`${stats.courses} courses · ${stats.credits} credits · ${stats.hours.toFixed(0)}h/week · ${stats.clashes === 0 ? 'no clashes' : `${stats.clashes} clash${stats.clashes > 1 ? 'es' : ''}`}`}
                />
              </ListItem>
            )
          })}
        </List>
      )}

      {plans.length >= 2 && (
        <Box sx={{ mt: 2 }}>
          <Divider sx={{ mb: 2 }} />
          <Typography variant="subtitle1" sx={{ fontWeight: 700 }} gutterBottom>Compare two plans</Typography>
          <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
            <FormControl fullWidth size="small">
              <InputLabel>Plan A</InputLabel>
              <Select value={compareA} label="Plan A" onChange={(e) => setCompareA(e.target.value)}>
                <MenuItem value=""><em>Pick plan A…</em></MenuItem>
                {plans.map((p) => <MenuItem key={p.id} value={p.id}>{p.name}</MenuItem>)}
              </Select>
            </FormControl>
            <FormControl fullWidth size="small">
              <InputLabel>Plan B</InputLabel>
              <Select value={compareB} label="Plan B" onChange={(e) => setCompareB(e.target.value)}>
                <MenuItem value=""><em>Pick plan B…</em></MenuItem>
                {plans.map((p) => <MenuItem key={p.id} value={p.id}>{p.name}</MenuItem>)}
              </Select>
            </FormControl>
          </Box>
          {planA && planB && (
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell></TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>{planA.name}</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>{planB.name}</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {[
                    ['Courses', statsA.courses, statsB.courses],
                    ['Credits', statsA.credits, statsB.credits],
                    ['Hours / week', statsA.hours.toFixed(1), statsB.hours.toFixed(1)],
                    ['Clashes', statsA.clashes, statsB.clashes],
                    ['Free days', statsA.freeDays, statsB.freeDays],
                  ].map(([label, a, b]) => (
                    <TableRow key={label}>
                      <TableCell>{label}</TableCell>
                      <TableCell sx={label === 'Clashes' && a < b ? { bgcolor: '#dcfce7', fontWeight: 700 } : {}}>{a}</TableCell>
                      <TableCell sx={label === 'Clashes' && b < a ? { bgcolor: '#dcfce7', fontWeight: 700 } : {}}>{b}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Box>
      )}
    </Paper>
  )
}
