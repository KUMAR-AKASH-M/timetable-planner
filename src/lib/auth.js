// Simple local accounts for the demo: no server, no backend.
// Accounts live in this browser's localStorage, passwords stored as a
// SHA-256 hash (never plain text). Each account keeps its own saved plans.

const ACCOUNTS_KEY = 'timetable-planner-accounts'
const SESSION_KEY = 'timetable-planner-session'

async function hashPassword(password) {
  try {
    const buf = await crypto.subtle.digest(
      'SHA-256',
      new TextEncoder().encode(password),
    )
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
  } catch {
    // Fallback for non-secure contexts: a simple (non-cryptographic) hash.
    let h = 0
    for (let i = 0; i < password.length; i++) {
      h = ((h << 5) - h + password.charCodeAt(i)) | 0
    }
    return `fallback:${h}`
  }
}

export function loadAccounts() {
  try {
    return JSON.parse(localStorage.getItem(ACCOUNTS_KEY) ?? '[]')
  } catch {
    return []
  }
}

function saveAccounts(accounts) {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts))
}

export function getSessionUser() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) ?? 'null')
  } catch {
    return null
  }
}

function setSession(user) {
  if (user) localStorage.setItem(SESSION_KEY, JSON.stringify(user))
  else localStorage.removeItem(SESSION_KEY)
}

export async function signUp(name, email, password) {
  const cleanEmail = email.trim().toLowerCase()
  const accounts = loadAccounts()
  if (accounts.some((a) => a.email === cleanEmail)) {
    return { ok: false, error: 'An account with this email already exists — try logging in.' }
  }
  const user = { name: name.trim(), email: cleanEmail }
  accounts.push({ ...user, passwordHash: await hashPassword(password) })
  saveAccounts(accounts)
  setSession(user)
  return { ok: true, user }
}

export async function logIn(email, password) {
  const cleanEmail = email.trim().toLowerCase()
  const account = loadAccounts().find((a) => a.email === cleanEmail)
  if (!account) {
    return { ok: false, error: 'No account with this email — sign up first.' }
  }
  if (account.passwordHash !== (await hashPassword(password))) {
    return { ok: false, error: 'Wrong password — try again.' }
  }
  const user = { name: account.name, email: account.email }
  setSession(user)
  return { ok: true, user }
}

export function logOut() {
  setSession(null)
}

// Saved plans are stored per account so each user sees their own plans.
export function plansKey(user) {
  return user
    ? `timetable-planner-plans-${user.email}`
    : 'timetable-planner-plans'
}
