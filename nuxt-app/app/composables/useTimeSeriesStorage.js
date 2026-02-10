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

export function useTimeSeriesStorage(storageKey, valueKey) {
  const entries = useState(storageKey, () => [])

  if (import.meta.client && entries.value.length === 0) {
    const stored = loadFromStorage(storageKey)
    if (stored.length) entries.value = stored
  }

  function addEntry(value, dateTime = new Date().toISOString()) {
    const entry = {
      id: crypto.randomUUID(),
      [valueKey]: Number(value),
      dateTime,
    }

    const next = [...entries.value, entry].sort(
      (a, b) => new Date(a.dateTime) - new Date(b.dateTime)
    )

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

export function useWeightEntries() {
  return useTimeSeriesStorage('plates-weight-entries', 'weight')
}

export function useWaistEntries() {
  return useTimeSeriesStorage('plates-waist-entries', 'waist')
}