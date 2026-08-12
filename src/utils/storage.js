// Todos los datos viven únicamente en este dispositivo (localStorage).
// Nada se envía a ningún servidor.

const ENTRIES_KEY = 'bienestar:entries'
const ACTIVITIES_KEY = 'bienestar:activities'
const PIN_KEY = 'bienestar:pin'

const DEFAULT_ACTIVITIES = [
  'Caminata',
  'Ejercicio',
  'Meditación',
  'Leer un libro',
  'Ver serie',
]

function safeParse(raw, fallback) {
  if (!raw) return fallback
  try {
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function getAllEntries() {
  return safeParse(localStorage.getItem(ENTRIES_KEY), {})
}

export function getEntry(dateKey) {
  const entries = getAllEntries()
  return entries[dateKey] || null
}

export function saveEntry(dateKey, entry) {
  const entries = getAllEntries()
  entries[dateKey] = { ...entry, updatedAt: new Date().toISOString() }
  localStorage.setItem(ENTRIES_KEY, JSON.stringify(entries))
  return entries[dateKey]
}

export function getEntriesForMonth(year, month) {
  // month: 0-11
  const entries = getAllEntries()
  const result = {}
  Object.entries(entries).forEach(([key, value]) => {
    const d = new Date(key)
    if (d.getFullYear() === year && d.getMonth() === month) {
      result[key] = value
    }
  })
  return result
}

export function getActivities() {
  const stored = safeParse(localStorage.getItem(ACTIVITIES_KEY), null)
  return stored || DEFAULT_ACTIVITIES
}

export function addActivity(name) {
  const activities = getActivities()
  if (!activities.includes(name)) {
    const updated = [...activities, name]
    localStorage.setItem(ACTIVITIES_KEY, JSON.stringify(updated))
    return updated
  }
  return activities
}

export function dateKey(date) {
  // YYYY-MM-DD, en horario local (evita corrimientos de un día por UTC)
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

// --- PIN de acceso (opcional, guardado solo en el dispositivo) ---

export function hasPin() {
  return !!localStorage.getItem(PIN_KEY)
}

export function setPin(pin) {
  localStorage.setItem(PIN_KEY, pin)
}

export function checkPin(pin) {
  return localStorage.getItem(PIN_KEY) === pin
}

export function clearPin() {
  localStorage.removeItem(PIN_KEY)
}
