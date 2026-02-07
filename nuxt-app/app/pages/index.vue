<template>
  <div class="pb-8">
    <!-- Welcome section - mobile first -->
    <section class="px-4 pt-6 pb-8 sm:px-6 sm:pt-8">
      <p class="text-sm font-medium text-gray-500 uppercase tracking-wider">
        Your fitness hub
      </p>
      <h1 class="mt-1 text-2xl font-bold text-gray-900 sm:text-3xl">
        Track progress.<br />Build habits.
      </h1>
      <p class="mt-2 text-gray-600 sm:text-base">
        Weight, measures, personal bests and training plans in one place.
      </p>
    </section>

    <!-- Shortcuts grid -->
    <section class="px-4 pb-8 sm:px-6">
      <div class="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:max-w-4xl">
        <NuxtLink
          to="/measures"
          class="group block rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-200/80 transition hover:ring-2 hover:ring-emerald-400/50 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
        >
          <span
            class="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 transition group-hover:bg-emerald-200"
            aria-hidden
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
            </svg>
          </span>
          <h2 class="mt-4 text-lg font-semibold text-gray-900">
            Body & weight
          </h2>
          <p class="mt-1 text-sm text-gray-500">
            Log and visualize weight and body measurements over time.
          </p>
          <span class="mt-3 inline-flex items-center text-sm font-medium text-emerald-600">
            Open
            <svg class="ml-1 h-4 w-4 transition group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </NuxtLink>

        <NuxtLink
          to="/exercises"
          class="group block rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-200/80 transition hover:ring-2 hover:ring-emerald-400/50 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
        >
          <span
            class="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-violet-600 transition group-hover:bg-violet-200"
            aria-hidden
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </span>
          <h2 class="mt-4 text-lg font-semibold text-gray-900">
            Personal bests
          </h2>
          <p class="mt-1 text-sm text-gray-500">
            See progress and records for your exercises.
          </p>
          <span class="mt-3 inline-flex items-center text-sm font-medium text-emerald-600">
            Open
            <svg class="ml-1 h-4 w-4 transition group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </NuxtLink>

        <NuxtLink
          to="/plans"
          class="group block rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-200/80 transition hover:ring-2 hover:ring-emerald-400/50 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-500 sm:col-span-2 lg:col-span-1"
        >
          <span
            class="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-600 transition group-hover:bg-amber-200"
            aria-hidden
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </span>
          <h2 class="mt-4 text-lg font-semibold text-gray-900">
            Training plans
          </h2>
          <p class="mt-1 text-sm text-gray-500">
            Create and follow workout plans.
          </p>
          <span class="mt-3 inline-flex items-center text-sm font-medium text-emerald-600">
            Open
            <svg class="ml-1 h-4 w-4 transition group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
</script>
