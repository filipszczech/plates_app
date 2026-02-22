<template>
  <div class="px-4 py-6 sm:px-6">
    <NuxtLink to="/" class="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-700">
      <svg class="mr-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
      </svg>
      Back
    </NuxtLink>

    <div class="mt-4 sm:flex sm:items-start sm:space-x-6">
      <div class="sm:flex-1">
        <h1 class="text-2xl font-bold text-gray-900">Personal bests</h1>
        <p class="mt-2 text-gray-600">Track and view progress for common lifts and bodyweight moves.</p>

        <div class="mt-6">
          <PersonalBestsForm @save="handleSave" />
        </div>
      </div>

      <aside class="mt-6 sm:mt-0 sm:w-96">
        <div class="bg-gray-50 p-4 rounded-lg">
          <h3 class="text-sm font-medium text-gray-700">Your bests</h3>
          <PersonalBestsList :entries="entries" @remove="remove" />
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup>
import PersonalBestsForm from '~/components/PersonalBestsForm.vue'
import PersonalBestsList from '~/components/PersonalBestsList.vue'
import { usePersonalBests } from '~/composables/usePersonalBests'

const { entries, addEntry, removeEntry } = usePersonalBests()

function handleSave(payload) {
  console.log(payload)
  addEntry(payload)
}

function remove(id) {
  removeEntry(id)
}
</script>
