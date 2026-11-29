import { useState } from 'react'
import {
  Dialog, DialogTitle, DialogContent, DialogActions, Button,
  TextField, Typography, Alert, Tabs, Tab, Box,
} from '@mui/material'
import { signUp, logIn } from '../lib/auth.js'

export default function AuthDialog({ open, onClose, onAuthed }) {
  const [mode, setMode] = useState('login') // 'login' | 'signup'
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  function reset() {
    setName('')
    setEmail('')
    setPassword('')
    setError('')
    setBusy(false)
  }

  function close() {
    reset()
    onClose()
  }

  async function submit() {
    setError('')
    if (!email.includes('@')) return setError('Enter a valid email address.')
    if (password.length < 4) return setError('Password needs at least 4 characters.')
    if (mode === 'signup' && name.trim().length < 2) return setError('Tell us your name.')
    setBusy(true)
    const result =
      mode === 'signup'
        ? await signUp(name, email, password)
        : await logIn(email, password)
    setBusy(false)
    if (!result.ok) return setError(result.error)
    reset()
    onAuthed(result.user)
  }

  return (
    <Dialog open={open} onClose={close} maxWidth="xs" fullWidth>
      <DialogTitle>
        <Tabs value={mode} onChange={(_, v) => { setMode(v); setError('') }} variant="fullWidth">
          <Tab value="login" label="Log in" />
          <Tab value="signup" label="Sign up" />
        </Tabs>
      </DialogTitle>
      <DialogContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
          {mode === 'signup' && (
            <TextField
              label="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoFocus
              fullWidth
            />
          )}
          <TextField
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoFocus={mode === 'login'}
            fullWidth
          />
          <TextField
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && submit()}
            fullWidth
          />
          {error && <Alert severity="error">{error}</Alert>}
          <Typography variant="caption" color="text.secondary">
            Demo login — your account lives only in this browser, and your saved
            plans follow your account. No data leaves your device.
          </Typography>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={close}>Cancel</Button>
        <Button variant="contained" onClick={submit} disabled={busy}>
          {mode === 'signup' ? 'Create account' : 'Log in'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}
