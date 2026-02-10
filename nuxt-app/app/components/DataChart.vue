<template>
    <ClientOnly>
        <div class="mt-3 min-h-[260px] rounded-2xl bg-white p-4 shadow-sm ring-1 ring-gray-200/80">
            <div
            v-if="entries.length === 0"
            class="flex min-h-[220px] items-center justify-center text-gray-500"
            >
            {{ emptyText }}
            </div>
    
            <div v-else class="h-[260px] w-full">
            <canvas ref="canvas" />
            </div>
        </div>
    
        <template #fallback>
            <div
            class="mt-3 min-h-[260px] rounded-2xl bg-white p-4 shadow-sm ring-1 ring-gray-200/80 flex items-center justify-center text-gray-500"
            >
            Loading chart…
            </div>
        </template>
    </ClientOnly>
</template>
  
<script setup>
    import { ref, watch, onMounted, onUnmounted, computed, nextTick } from 'vue'
    import Chart from 'chart.js/auto'
    
    const props = defineProps({
        entries: { type: Array, required: true },
        valueKey: { type: String, required: true }, // np. "weight"
        label: { type: String, required: true },
        color: { type: String, default: 'rgb(5 150 105)' },
        emptyText: { type: String, default: 'No data yet.' },
    })
    
    const canvas = ref(null)
    let chart = null
    
    const sorted = computed(() =>
        [...props.entries].sort(
        (a, b) => new Date(a.dateTime) - new Date(b.dateTime)
        )
    )
    
    function formatDate(iso) {
        return new Intl.DateTimeFormat(undefined, {
        dateStyle: 'short',
        timeStyle: 'short',
        }).format(new Date(iso))
    }
    
    function buildChart() {
        if (!canvas.value || sorted.value.length === 0) {
        chart?.destroy()
        chart = null
        return
        }
    
        const labels = sorted.value.map(e => formatDate(e.dateTime))
        const data = sorted.value.map(e => e[props.valueKey])
    
        if (chart) {
        chart.data.labels = labels
        chart.data.datasets[0].data = data
        chart.update()
        return
        }
    
        chart = new Chart(canvas.value, {
        type: 'line',
        data: {
            labels,
            datasets: [
            {
                label: props.label,
                data,
                borderColor: props.color,
                backgroundColor: props.color.replace(')', ' / 0.12)'),
                fill: true,
                tension: 0.3,
            },
            ],
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
            legend: { display: false },
            },
            scales: {
            x: {
                ticks: { maxTicksLimit: 6, maxRotation: 45 },
            },
            y: {
                beginAtZero: false,
                grace: '5%',
            },
            },
        },
        })
    }
    
    onMounted(() => nextTick(buildChart))
    watch(() => props.entries, () => nextTick(buildChart), { deep: true })
    onUnmounted(() => chart?.destroy())
  </script>  