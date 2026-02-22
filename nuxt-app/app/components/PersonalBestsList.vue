<template>
  <div class="mt-4 space-y-3">
    <div v-if="grouped.length === 0" class="text-gray-600">No personal bests yet — add one.</div>

    <div v-for="g in grouped" :key="g.exercise" class="bg-white p-4 rounded-lg shadow-sm">
      <div class="flex justify-between items-start">
        <div>
          <div class="text-sm text-gray-500">{{ g.exercise }}</div>
          <div class="mt-1 text-xl font-semibold text-gray-900">{{ g.bestLabel }}</div>
          <div class="text-xs text-gray-400">{{ g.bestDate }}</div>
        </div>
        <div class="text-right">
          <button @click="toggleExpand(g.exercise)" class="text-sm text-indigo-600">{{ expanded[g.exercise] ? 'Hide' : 'Show' }}</button>
        </div>
      </div>

      <div v-if="expanded[g.exercise]" class="mt-3 border-t pt-3">
        <div v-for="entry in g.entries" :key="entry.id" class="flex items-center justify-between py-2">
          <div>
            <div class="text-sm text-gray-800">{{ entryLabel(entry) }}</div>
            <div class="text-xs text-gray-400">{{ new Date(entry.dateTime).toLocaleString() }}</div>
          </div>
          <div>
            <button @click="remove(entry.id)" class="text-sm text-red-600">Remove</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, reactive } from 'vue'
const props = defineProps({
  entries: {
    type: Array,
    default: () => [],
  }
})

const expanded = reactive({})

function toggleExpand(ex) {
  expanded[ex] = !expanded[ex]
}

function entryLabel(e) {
  if (e.weight !== null && e.reps !== null) return `${e.weight} kg x ${e.reps} reps`
  if (e.reps !== null) return `${e.reps} reps`
  if (e.timeSeconds !== null) return formatSeconds(e.timeSeconds)
  return '—'
}

    function formatSeconds(s) {
        if (s == null) return ''
        const mm = Math.floor(s / 60).toString().padStart(2,'0')
        const ss = (s % 60).toString().padStart(2,'0')
        return `${mm}:${ss}`
    }

    const grouped = computed(() => {
        console.log(props.entries)
        const entriesSource = Array.isArray(props.entries)
          ? props.entries
          : (props.entries && Array.isArray(props.entries.value) ? props.entries.value : [])

        let map = {}
        entriesSource.forEach(e => {
          if (!map[e.exercise]) {
            map[e.exercise] = []
          }
          map[e.exercise].push(e)
        })

  return Object.keys(map).map(ex => {
    const list = map[ex].slice().sort((a,b) => new Date(b.dateTime) - new Date(a.dateTime))

    // determine best
    let best = null
    // weightReps best: max weight, then max reps
    const hasWeight = list.some(i => i.weight !== null)
    const hasReps = list.some(i => i.reps !== null)
    const hasTime = list.some(i => i.timeSeconds !== null)

    if (hasWeight) {
      best = list.slice().sort((a,b) => (b.weight - a.weight) || (b.reps - a.reps))[0]
    } else if (hasReps) {
      best = list.slice().sort((a,b) => (b.reps - a.reps))[0]
    } else if (hasTime) {
      best = list.slice().sort((a,b) => (b.timeSeconds - a.timeSeconds))[0]
    } else {
      best = list[0]
    }

    const bestLabel = best ? (best.weight !== null && best.reps !== null ? `${best.weight} kg × ${best.reps} reps` : (best.reps !== null ? `${best.reps} reps` : (best.timeSeconds !== null ? formatSeconds(best.timeSeconds) : '—'))) : '—'
    const bestDate = best ? new Date(best.dateTime).toLocaleDateString() : ''

    if (!(ex in expanded)) expanded[ex] = false

    return { exercise: ex, entries: list, bestLabel, bestDate }
  }).sort((a,b) => a.exercise.localeCompare(b.exercise))
})

const emit = defineEmits(['remove'])

function remove(id) {
  emit('remove', id)
}

defineExpose({ grouped })
</script>

<style scoped></style>
