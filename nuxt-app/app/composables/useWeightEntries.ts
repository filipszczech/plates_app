export interface WeightEntry {
  id: string
  weight: number
  dateTime: string
}

const STORAGE_KEY = 'plates-weight-entries'

function loadFromStorage(): WeightEntry[] {
  if (import.meta.server) return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as WeightEntry[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveToStorage(entries: WeightEntry[]) {
  if (import.meta.server) return
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
  } catch {
    // ignore
  }
}

export function useWeightEntries() {
  const entries = useState<WeightEntry[]>(STORAGE_KEY, () => [])
  if (import.meta.client) {
    const stored = loadFromStorage()
    if (stored.length > 0 && entries.value.length === 0) {
      entries.value = stored
    }
  }

  function addEntry(weight: number, dateTime: string) {
    const entry: WeightEntry = {
      id: crypto.randomUUID(),
      weight: Number(weight),
      dateTime
    }
    const next = [...entries.value, entry].sort(
      (a, b) => new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime()
    )
    entries.value = next
    saveToStorage(next)
  }

  function removeEntry(id: string) {
    const next = entries.value.filter((e) => e.id !== id)
    entries.value = next
    saveToStorage(next)
  }

  return { entries, addEntry, removeEntry }
}
