<template>
  <div class="bg-white p-4 rounded-lg shadow-sm">
    <div class="mb-4">
      <h2 class="text-lg font-semibold text-gray-900">Add personal best</h2>
    </div>

    <div class="space-y-4">
      <div>
        <label class="mb-1 block text-sm text-gray-500">Exercise</label>
        <select
          v-model="exercise"
          class="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
        >
          <option v-for="ex in exercises" :key="ex" :value="ex">{{ ex }}</option>
        </select>
      </div>

      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div v-if="showReps">
          <label class="mb-1 block text-sm text-gray-500">Reps</label>
          <input
            v-model.number="reps"
            type="number"
            min="0"
            step="1"
            class="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        <div v-if="showWeight">
          <label class="mb-1 block text-sm text-gray-500">Weight (kg)</label>
          <input
            v-model.number="weight"
            type="number"
            min="0"
            step="0.1"
            class="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        <div v-if="showTime" class="sm:col-span-2">
          <label class="mb-1 block text-sm text-gray-500">Time (mm:ss)</label>
          <input
            v-model="timeString"
            type="text"
            placeholder="0:00"
            class="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        <div class="sm:col-span-2">
          <label class="mb-1 block text-sm text-gray-500">Date & time</label>
          <input
            v-model="dateLocal"
            type="datetime-local"
            class="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
          />
        </div>
      </div>
    </div>

    <div class="mt-4 flex items-center gap-2">
      <button
        type="button"
        class="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
        @click="onSubmit"
      >
        Save PB
      </button>
      <button
        type="button"
        class="text-sm text-indigo-600 hover:text-indigo-700"
        @click="onClear"
      >
        Clear
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

const exercises = ['Bench Press', 'Pull Ups', 'Deadlift', 'Squat', 'Plank']

const exercise = ref('Bench Press')
const reps = ref(null)
const weight = ref(null)
const timeString = ref('')
const dateLocal = ref(new Date().toISOString().slice(0, 16))

const mapping = {
  'Bench Press': 'weightReps',
  'Deadlift': 'weightReps',
  'Squat': 'weightReps',
  'Pull Ups': 'reps',
  'Plank': 'time',
}

const type = computed(() => mapping[exercise.value] || 'reps')
const showReps = computed(() => type.value === 'reps' || type.value === 'weightReps')
const showWeight = computed(() => type.value === 'weightReps')
const showTime = computed(() => type.value === 'time')

function parseTimeToSeconds(s) {
  if (!s) return null
  const parts = String(s).trim().split(':').map(p => Number(p))
  if (parts.length === 1) return Number(parts[0]) || null
  return (parts[0] * 60) + (parts[1] || 0)
}

const emit = defineEmits(['save'])

function onSave(payload) {
  emit('save', payload)
}

function onSubmit() {
  const payload = { exercise: exercise.value }
  if (showReps.value) payload.reps = reps.value ?? null
  if (showWeight.value) payload.weight = weight.value ?? null
  if (showTime.value) payload.timeSeconds = parseTimeToSeconds(timeString.value)
  payload.dateTime = new Date(dateLocal.value).toISOString()

  onSave(payload)

  // clear sensible fields after save
  reps.value = null
  weight.value = null
  timeString.value = ''
}

function onClear() {
  reps.value = null
  weight.value = null
  timeString.value = ''
}

// When exercise changes, clear the fields for clarity
watch(exercise, () => onClear())
</script>
