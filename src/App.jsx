import { useEffect, useState } from 'react'
import {
  AppBar, Toolbar, Typography, Container, Box, Paper, Button,
  Chip, Stack, Avatar, Menu, MenuItem, IconButton, useMediaQuery,
} from '@mui/material'
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth'
import SchoolIcon from '@mui/icons-material/School'
import AccessTimeIcon from '@mui/icons-material/AccessTime'
import WarningAmberIcon from '@mui/icons-material/WarningAmber'
import EventAvailableIcon from '@mui/icons-material/EventAvailable'
import DeleteSweepIcon from '@mui/icons-material/DeleteSweep'
import LoginIcon from '@mui/icons-material/Login'
import LogoutIcon from '@mui/icons-material/Logout'
import Catalogue from './components/Catalogue.jsx'
import TimetableGrid from './components/TimetableGrid.jsx'
import ClashPanel from './components/ClashPanel.jsx'
import PlanManager, { loadPlans } from './components/PlanManager.jsx'
import AuthDialog from './components/AuthDialog.jsx'
import { planStats } from './lib/schedule.js'
import { getSessionUser, logOut, plansKey } from './lib/auth.js'

export default function App() {
  const [selection, setSelection] = useState({})
  const [user, setUser] = useState(() => getSessionUser())
  const [plans, setPlans] = useState(() => loadPlans(plansKey(getSessionUser())))
  const [authOpen, setAuthOpen] = useState(false)
  const [menuAnchor, setMenuAnchor] = useState(null)
  const isSmall = useMediaQuery('(max-width:600px)')
  // Wide screens get a wider catalogue pane so the course cards can sit
  // two-across instead of one long single column (that column was what
  // made the page so tall). Below this width the layout is unchanged.
  const wideCatalogue = useMediaQuery('(min-width:1360px)')

  useEffect(() => {
    document.title = 'Timetable Planner — Personal Timetable & Clash Detection'
  }, [])

  // Saved plans belong to the logged-in account — reload them on login/logout.
  useEffect(() => {
    setPlans(loadPlans(plansKey(user)))
  }, [user])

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

  const statCards = [
    { icon: <SchoolIcon color="primary" />, value: stats.courses, label: 'courses' },
    { icon: <CalendarMonthIcon color="primary" />, value: stats.credits, label: 'credits' },
    { icon: <AccessTimeIcon color="primary" />, value: `${stats.hours.toFixed(0)}h`, label: 'per week' },
    { icon: <EventAvailableIcon color="primary" />, value: stats.freeDays, label: 'free days' },
  ]

  return (
    <Box sx={{ minHeight: '100vh', pb: 4 }}>
      <AppBar position="sticky" elevation={1}>
        <Toolbar sx={{ gap: { xs: 1, sm: 2 }, px: { xs: 1.5, sm: 3 } }}>
          <CalendarMonthIcon />
          <Box sx={{ flexGrow: 1, minWidth: 0 }}>
            <Typography variant="h6" component="h1" sx={{ lineHeight: 1.2 }}>
              Timetable Planner
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.85, lineHeight: 1.2, display: { xs: 'none', sm: 'block' } }}>
              Pick sections, see your week, catch clashes before the term starts.
            </Typography>
          </Box>
          <Chip
            label={stats.clashes === 0 ? 'No clashes' : `${stats.clashes} clash${stats.clashes > 1 ? 'es' : ''}`}
            color={stats.clashes === 0 ? 'success' : 'error'}
            icon={stats.clashes === 0 ? <EventAvailableIcon /> : <WarningAmberIcon />}
            sx={{ fontWeight: 700, bgcolor: 'white', color: stats.clashes === 0 ? 'success.main' : 'error.main' }}
          />
          {Object.keys(selection).length > 0 && (
            isSmall ? (
              <IconButton color="inherit" size="small" onClick={clearAll} title="Clear all">
                <DeleteSweepIcon />
              </IconButton>
            ) : (
              <Button
                color="inherit"
                variant="outlined"
                size="small"
                startIcon={<DeleteSweepIcon />}
                onClick={clearAll}
                sx={{ borderColor: 'rgba(255,255,255,0.5)' }}
              >
                Clear all
              </Button>
            )
          )}
          {user ? (
            <>
              <Button
                color="inherit"
                size="small"
                startIcon={<Avatar sx={{ width: 24, height: 24, bgcolor: 'secondary.main', fontSize: '0.8rem' }}>{user.name[0]?.toUpperCase()}</Avatar>}
                onClick={(e) => setMenuAnchor(e.currentTarget)}
                sx={{ textTransform: 'none' }}
              >
                <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>{user.name}</Box>
              </Button>
              <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={() => setMenuAnchor(null)}>
                <MenuItem disabled>{user.email}</MenuItem>
                <MenuItem
                  onClick={() => {
                    setMenuAnchor(null)
                    logOut()
                    setUser(null)
                  }}
                >
                  <LogoutIcon fontSize="small" sx={{ mr: 1 }} /> Log out
                </MenuItem>
              </Menu>
            </>
          ) : isSmall ? (
            <IconButton color="inherit" size="small" onClick={() => setAuthOpen(true)} title="Log in / Sign up">
              <LoginIcon />
            </IconButton>
          ) : (
            <Button
              color="inherit"
              variant="outlined"
              size="small"
              startIcon={<LoginIcon />}
              onClick={() => setAuthOpen(true)}
              sx={{ borderColor: 'rgba(255,255,255,0.5)' }}
            >
              Log in / Sign up
            </Button>
          )}
        </Toolbar>
      </AppBar>

      <AuthDialog
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        onAuthed={(u) => {
          setUser(u)
          setAuthOpen(false)
        }}
      />

      <Container maxWidth="xl" sx={{ mt: 3 }}>
        <Stack direction="row" spacing={2} sx={{ mb: 3, flexWrap: 'wrap' }}>
          {statCards.map((s) => (
            <Paper key={s.label} elevation={0} sx={{ px: 2.5, py: 1.5, display: 'flex', alignItems: 'center', gap: 1.5, border: '1px solid', borderColor: 'divider' }}>
              {s.icon}
              <Box>
                <Typography variant="h6" sx={{ lineHeight: 1 }}>{s.value}</Typography>
                <Typography variant="caption" color="text.secondary">{s.label}</Typography>
              </Box>
            </Paper>
          ))}
        </Stack>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: wideCatalogue ? '540px 1fr' : '360px 1fr' }, gap: 3, alignItems: 'start' }}>
          <Catalogue selection={selection} onSelect={select} onRemove={remove} twoCol={wideCatalogue} />
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0 }}>
            <TimetableGrid selection={selection} onRemove={remove} />
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3, alignItems: 'start' }}>
              <ClashPanel selection={selection} onSelect={select} />
              <PlanManager
                selection={selection}
                onLoad={setSelection}
                plans={plans}
                setPlans={setPlans}
                user={user}
              />
            </Box>
          </Box>
        </Box>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 3 }}>
          Sample catalogue: 10 courses, 23 sections. Swap in your own college’s data by
          editing <code>src/data/catalogue.js</code> — same shape, no code changes needed.
          {user
            ? ` Signed in as ${user.name} — your saved plans belong to your account.`
            : ' Log in to keep your saved plans under your own account.'}
        </Typography>
      </Container>
    </Box>
  )
}
