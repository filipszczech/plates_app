<template>
    <v-app>
        <TopBar />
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
