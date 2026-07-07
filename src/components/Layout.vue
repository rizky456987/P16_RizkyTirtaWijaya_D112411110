<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

const menuOpen = ref(false)

const navLinks = [
  { name: 'Daftar User', path: '/' },
  { name: 'Tambah User', path: '/add' },
]
</script>

<template>
  <div class="min-h-screen bg-slate-50 flex flex-col">
    <!-- Navbar -->
    <header class="bg-white border-b border-slate-200 sticky top-0 z-20 shadow-sm">
      <nav class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          <RouterLink to="/" class="flex items-center gap-2 font-bold text-slate-800 text-lg">
            <span class="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-indigo-600 text-white">
              UM
            </span>
            <span class="hidden sm:inline">User Manager</span>
          </RouterLink>

          <!-- Desktop menu -->
          <div class="hidden md:flex items-center gap-1">
            <RouterLink
              v-for="link in navLinks"
              :key="link.path"
              :to="link.path"
              class="px-4 py-2 rounded-md text-sm font-medium text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
              active-class="text-indigo-600 bg-indigo-50"
            >
              {{ link.name }}
            </RouterLink>
          </div>

          <!-- Mobile menu button -->
          <button
            class="md:hidden inline-flex items-center justify-center p-2 rounded-md text-slate-600 hover:bg-slate-100"
            @click="menuOpen = !menuOpen"
            aria-label="Toggle menu"
          >
            <svg v-if="!menuOpen" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Mobile menu -->
        <div v-if="menuOpen" class="md:hidden pb-4 flex flex-col gap-1">
          <RouterLink
            v-for="link in navLinks"
            :key="link.path"
            :to="link.path"
            class="px-4 py-2 rounded-md text-sm font-medium text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
            active-class="text-indigo-600 bg-indigo-50"
            @click="menuOpen = false"
          >
            {{ link.name }}
          </RouterLink>
        </div>
      </nav>
    </header>

    <!-- Page content -->
    <main class="flex-1 w-full">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <RouterView />
      </div>
    </main>

    <footer class="text-center text-xs text-slate-400 py-6">
      User Manager App &middot; Vue 3 + Tailwind + MockAPI
    </footer>
  </div>
</template>
