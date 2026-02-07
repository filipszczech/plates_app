<template>
    <v-app>
        <v-app-bar
            elevation="0"
            color="surface"
            class="border-b border-gray-200/60"
            density="compact"
        >
        <v-app-bar-title class="font-semibold text-lg text-gray-800">
            Plates
        </v-app-bar-title>
        </v-app-bar>
        <v-main class="min-h-screen bg-gray-50/80">
            <NuxtLayout>
                <NuxtPage />
            </NuxtLayout>
        </v-main>
    </v-app>
</template>

<style>
    .page-enter-active,
    .page-leave-active {
        transition: opacity 0.3s ease, transform 0.3s ease;
    }

    .page-enter-from,
    .page-leave-to {
        opacity: 0;
        transform: translateY(10px);
    }
</style>
