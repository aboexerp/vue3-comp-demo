<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import CategoryNav from '@/components/CategoryNav.vue'
import CompareBar from '@/components/CompareBar.vue'
</script>

<template>
  <div class="min-h-screen bg-slate-50 text-slate-900">
    <header class="border-b border-slate-200 bg-white/90 backdrop-blur">
      <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <RouterLink to="/" class="flex items-center gap-2 text-lg font-semibold">
          <img alt="Vue logo" class="h-8 w-8" src="@/assets/logo.svg" />
          Vue Shop
        </RouterLink>
        <div class="text-sm text-slate-500">Composable-driven catalog</div>
      </div>
      <CategoryNav />
    </header>

    <main>
      <RouterView />
    </main>

    <CompareBar />
  </div>
</template>
