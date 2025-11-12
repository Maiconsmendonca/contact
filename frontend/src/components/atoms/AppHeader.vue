<template>
  <header class="bg-gradient-to-r from-blue-700 to-blue-500 shadow-lg">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <div class="flex items-center">
          <router-link to="/" class="flex items-center gap-3 text-white hover:opacity-90 transition-opacity">
            <AppLogo size="md" color="white" :show-text="false" />
            <h1 class="text-2xl font-extrabold tracking-tight">Agenda</h1>
          </router-link>
        </div>

        <MenuComponent />
      </div>
    </div>
  </header>
</template>

<script setup>
import MenuComponent from './MenuComponent.vue'
import AppLogo from './AppLogo.vue'
</script>
