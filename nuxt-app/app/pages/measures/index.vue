<template>
  <div class="px-4 py-6 pb-10 sm:px-6">
    <NuxtLink
      to="/"
      class="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-700"
    >
      <svg class="mr-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
      </svg>
      Back
    </NuxtLink>
    <h1 class="mt-4 text-2xl font-bold text-gray-900">
      Body & weight
    </h1>
    <p class="mt-1 text-gray-600">
      Log weight and see how it changes over time.
    </p>

    <!-- Form -->
    <v-card class="mt-6 rounded-2xl shadow-sm" elevation="0">
      <v-card-text class="pt-5 pb-4">
        <p class="mb-4 text-sm font-medium text-gray-700">
          New entry
        </p>
        <form class="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-4" @submit.prevent="submit">
          <v-text-field
            v-model.number="form.weight"
            type="number"
            label="Weight (kg)"
            placeholder="0"
            variant="outlined"
            density="comfortable"
            hide-details
            min="0"
            step="0.1"
            class="flex-1 sm:max-w-[140px]"
          />
          <v-text-field
            v-model="form.dateTime"
            type="datetime-local"
            label="Date & time"
            variant="outlined"
            density="comfortable"
            hide-details
            class="flex-1 sm:max-w-[220px]"
          />
          <v-btn
            type="submit"
            color="emerald"
            variant="flat"
            class="sm:shrink-0"
            :disabled="!canSubmit"
          >
            Add
          </v-btn>
        </form>
        <p v-if="submitError" class="mt-2 text-sm text-red-600">
          {{ submitError }}
        </p>
      </v-card-text>
    </v-card>

    <!-- Chart -->
    <section class="mt-6">
      <h2 class="text-lg font-semibold text-gray-900">
        Weight over time
      </h2>
      <ClientOnly>
        <div class="mt-3 min-h-[260px] rounded-2xl bg-white p-4 shadow-sm ring-1 ring-gray-200/80">
          <div v-if="entries.length === 0" class="flex min-h-[220px] items-center justify-center text-gray-500">
            Add at least one entry to see the chart.
          </div>
          <div v-else ref="chartWrap" class="h-[260px] w-full">
            <canvas ref="chartCanvas" />
          </div>
        </div>
        <template #fallback>
          <div class="mt-3 min-h-[260px] rounded-2xl bg-white p-4 shadow-sm ring-1 ring-gray-200/80 flex items-center justify-center text-gray-500">
            Loading chart…
          </div>
        </template>
      </ClientOnly>
    </section>

    <!-- Recent entries list -->
    <section v-if="entries.length > 0" class="mt-6">
      <h2 class="text-lg font-semibold text-gray-900">
        Recent entries
      </h2>
      <ul class="mt-3 space-y-2">
        <li
          v-for="entry in sortedEntries.slice(-10).reverse()"
          :key="entry.id"
          class="flex items-center justify-between rounded-xl bg-white px-4 py-3 shadow-sm ring-1 ring-gray-200/80"
        >
          <span class="font-medium text-gray-900">{{ formatWeight(entry.weight) }}</span>
          <span class="text-sm text-gray-500">{{ formatDate(entry.dateTime) }}</span>
          <button
            type="button"
            class="rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-red-600"
            aria-label="Remove entry"
            @click="removeEntry(entry.id)"
          >
            <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </li>
      </ul>
    </section>
  </div>
</template>

<script setup lang="ts">
import type { WeightEntry } from '~/composables/useWeightEntries'
import { useWeightEntries } from '~/composables/useWeightEntries'
import Chart from 'chart.js/auto'

const { entries, addEntry, removeEntry } = useWeightEntries()

const weightUnit = 'kg'

const form = reactive({
  weight: null as number | null,
  dateTime: ''
})
const submitError = ref('')
const chartCanvas = ref<HTMLCanvasElement | null>(null)
const chartWrap = ref<HTMLElement | null>(null)
let chartInstance: Chart | null = null

const sortedEntries = computed(() =>
  [...entries.value].sort(
    (a, b) => new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime()
  )
)

const canSubmit = computed(() => {
  const w = form.weight
  return typeof w === 'number' && !Number.isNaN(w) && w > 0 && form.dateTime.trim() !== ''
})

function formatWeight(kg: number) {
  return `${Number(kg.toFixed(1))} ${weightUnit}`
}

function formatDate(iso: string) {
  const d = new Date(iso)
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'short',
    timeStyle: 'short'
  }).format(d)
}

function defaultDateTimeLocal() {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  const h = String(now.getHours()).padStart(2, '0')
  const min = String(now.getMinutes()).padStart(2, '0')
  return `${y}-${m}-${d}T${h}:${min}`
}

function submit() {
  submitError.value = ''
  const w = form.weight
  if (typeof w !== 'number' || Number.isNaN(w) || w <= 0 || !form.dateTime.trim()) {
    submitError.value = 'Please enter a valid weight and date/time.'
    return
  }
  addEntry(w, new Date(form.dateTime).toISOString())
  form.weight = null
  form.dateTime = defaultDateTimeLocal()
}

function buildChart() {
  if (entries.value.length === 0) {
    chartInstance?.destroy()
    chartInstance = null
    return
  }
  if (!chartCanvas.value) return
  const labels = sortedEntries.value.map((e) => formatDate(e.dateTime))
  const data = sortedEntries.value.map((e) => e.weight)
  if (chartInstance) {
    chartInstance.data.labels = labels
    chartInstance.data.datasets[0].data = data
    chartInstance.update()
    return
  }
  chartInstance = new Chart(chartCanvas.value, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: 'Weight (kg)',
          data,
          borderColor: 'rgb(5 150 105)',
          backgroundColor: 'rgba(5, 150, 105, 0.1)',
          fill: true,
          tension: 0.3
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        x: {
          ticks: { maxTicksLimit: 6, maxRotation: 45 }
        },
        y: {
          beginAtZero: false,
          grace: '5%'
        }
      }
    }
  })
}

onMounted(() => {
  form.dateTime = defaultDateTimeLocal()
  nextTick(() => buildChart())
})

watch(entries, () => nextTick(() => buildChart()), { deep: true })

onUnmounted(() => {
  chartInstance?.destroy()
  chartInstance = null
})
</script>
