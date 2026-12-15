<script setup>
import AppNavbar from './components/AppNavbar.vue'
</script>

<template>
  <AppNavbar />
  <main class="container py-4 py-md-5">
    <RouterView />
  </main>
</template>
