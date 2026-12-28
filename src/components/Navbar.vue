<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
const links = [
  { href: '#projects', label: 'Projets' },
  { href: '#experience', label: 'Parcours' },
  { href: '#skills', label: 'Stack' },
]
</script>

<template>
  <header class="zone-dark sticky top-0 z-50 bg-editor text-body" @keydown.esc="open = false">
    <div class="container-page flex items-center justify-between gap-4 py-3">
      <a href="#hero" class="flex items-center gap-2.5 text-[17px] font-semibold text-strong">
        <span
          aria-hidden="true"
          class="flex size-8 items-center justify-center rounded-lg bg-[#8a4e00] font-mono text-xs font-bold text-white"
          >BA</span
        >
        Boris Axel
      </a>

      <nav class="hidden gap-7 md:flex" aria-label="Navigation principale">
        <a v-for="l in links" :key="l.href" :href="l.href" class="py-3 hover:text-accent">
          {{ l.label }}
        </a>
      </nav>

      <div class="flex items-center gap-2">
        <a href="#contact" class="btn btn-primary">Me contacter</a>
        <button
          type="button"
          class="flex size-11 items-center justify-center rounded-md hover:bg-hover md:hidden"
          :aria-label="open ? 'Fermer le menu' : 'Ouvrir le menu'"
          :aria-expanded="open"
          aria-controls="mobile-menu"
          @click="open = !open"
        >
          <svg
            aria-hidden="true"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          >
            <path :d="open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'" />
          </svg>
        </button>
      </div>
    </div>

    <nav
      v-if="open"
      id="mobile-menu"
      class="absolute inset-x-0 top-full flex flex-col border-y border-line bg-panel py-2 md:hidden"
      aria-label="Navigation mobile"
    >
      <a
        v-for="l in links"
        :key="l.href"
        :href="l.href"
        class="container-page py-3 text-lg hover:bg-hover"
        @click="open = false"
      >
        {{ l.label }}
      </a>
    </nav>
  </header>
</template>
