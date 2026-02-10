<template>
        <v-card class="mt-6 rounded-2xl shadow-sm" elevation="0">
        <v-card-text class="pt-5 pb-4">
            <p class="mb-4 text-sm font-medium text-gray-700">
            Body measurements
            </p>
    
            <form
            class="grid grid-cols-2 gap-4 sm:grid-cols-3"
            @submit.prevent="submit"
            >
            <v-text-field
                v-for="field in fields"
                :key="field.key"
                v-model.number="form[field.key]"
                type="number"
                :label="field.label"
                variant="outlined"
                density="comfortable"
                hide-details
                min="0"
                step="0.1"
            />
    
            <div class="col-span-full flex justify-end">
                <v-btn
                type="submit"
                color="emerald"
                variant="flat"
                :disabled="!canSubmit"
                >
                Save
                </v-btn>
            </div>
            </form>
    
            <p v-if="error" class="mt-2 text-sm text-red-600">
            {{ error }}
            </p>
        </v-card-text>
        </v-card>
  </template>
  
  <script setup>
    import { reactive, computed, ref } from 'vue'
    
    const emit = defineEmits(['submit'])
    
    const fields = [
        { key: 'chest', label: 'Chest (cm)' },
        { key: 'waist', label: 'Waist (cm)' },
        { key: 'hips', label: 'Hips (cm)' },
        { key: 'arm', label: 'Arm (cm)' },
        { key: 'thigh', label: 'Thigh (cm)' },
    ]
    
    const form = reactive({
        chest: null,
        waist: null,
        hips: null,
        arm: null,
        thigh: null,
    })
    
    const error = ref('')
    
    const canSubmit = computed(() =>
        Object.values(form).some(v => typeof v === 'number' && v > 0)
    )
    
    function submit() {
        error.value = ''
    
        if (!canSubmit.value) {
        error.value = 'Enter at least one measurement.'
        return
        }
    
        emit('submit', {
        ...form,
        dateTime: new Date().toISOString(),
        })
    
        Object.keys(form).forEach(k => (form[k] = null))
    }
  </script>  