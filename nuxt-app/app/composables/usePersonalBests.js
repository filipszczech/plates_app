function loadFromStorage(key) {
  if (import.meta.server) return []
  try {
    const raw = localStorage.getItem(key)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveToStorage(key, entries) {
  if (import.meta.server) return
  try {
    localStorage.setItem(key, JSON.stringify(entries))
  } catch {}
}

export function usePersonalBests() {
  const storageKey = 'plates-personal-bests'
  const entries = useState(storageKey, () => [])

  if (import.meta.client && entries.value.length === 0) {
    const stored = loadFromStorage(storageKey)
    if (stored.length) entries.value = stored
  }

  function addEntry({ exercise, reps = null, weight = null, timeSeconds = null, dateTime = new Date().toISOString() }) {
    const entry = {
      id: crypto.randomUUID(),
      exercise,
      reps: reps === null ? null : Number(reps),
      weight: weight === null ? null : Number(weight),
      timeSeconds: timeSeconds === null ? null : Number(timeSeconds),
      dateTime,
    }

    const next = [...entries.value, entry].sort((a, b) => new Date(b.dateTime) - new Date(a.dateTime))
    entries.value = next
    saveToStorage(storageKey, next)
  }

  function removeEntry(id) {
    const next = entries.value.filter(e => e.id !== id)
    entries.value = next
    saveToStorage(storageKey, next)
  }

  return { entries, addEntry, removeEntry }
}
