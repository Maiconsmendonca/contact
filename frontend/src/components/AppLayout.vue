<template>
  <div class="flex flex-col min-h-screen bg-gray-50">
    <header class="sticky top-0 z-30 bg-white shadow-sm">
      <AppHeader />
    </header>
    <main class="flex-1 flex flex-col">
      <slot />
    </main>
    <footer class="mt-auto">
      <AppFooter />
    </footer>
  </div>
</template>

<script setup>
import AppHeader from './atoms/AppHeader.vue'
import AppFooter from './atoms/AppFooter.vue'
</script>
