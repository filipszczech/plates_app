<template>
    <v-app-bar
        elevation="0"
        color="surface"
        class="border-b border-gray-200/60"
        density="compact"
    >
      <!-- hamburger -->
        <v-btn icon variant="text" @click="drawer = !drawer">
            <Icon name="mdi:menu" size="24" />
        </v-btn>
    
        <v-app-bar-title class="font-semibold text-lg text-gray-800">
            Plates
        </v-app-bar-title>
    
        <v-spacer />
    
        <!-- dark mode -->
        <v-btn icon variant="text" @click="toggleTheme">
            <Icon
                :name="isDark ? 'mdi:weather-night' : 'mdi:weather-sunny'"
                size="22"
            />
        </v-btn>
    </v-app-bar>
  
    <!-- sidebar -->
    <v-navigation-drawer
      v-model="drawer"
      temporary
    >
      <v-list>
        <v-list-item title="Dashboard" />
        <v-list-item title="Stats" />
        <v-list-item title="Settings" />
      </v-list>
    </v-navigation-drawer>
  </template>
  
  <script setup>
    import { ref, computed } from 'vue'
    import { useTheme } from 'vuetify'
    
    const drawer = ref(false)
    
    const theme = useTheme()
    
    const isDark = computed(() => theme.global.current.value.dark)
    
    const toggleTheme = () => {
        theme.global.name.value = isDark.value ? 'light' : 'dark'
    }
  </script>
  