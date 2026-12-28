<script setup lang="ts">
import { computed, ref } from 'vue'
import { services } from '@/components/service/ServiceData.ts'

const selected = ref(0)
const current = computed(() => services[selected.value]!)
const options = ref<HTMLButtonElement[]>([])

// Comme dans un IDE : les flèches parcourent les suggestions.
function move(step: number) {
  selected.value = (selected.value + step + services.length) % services.length
  options.value[selected.value]?.focus()
}
</script>

<template>
  <section id="hero" class="zone-dark bg-editor text-body">
    <div class="container-page pt-[clamp(1.9rem,4.4vw,3.9rem)] pb-[clamp(3.5rem,6.4vw,5.75rem)]">
      <h1 class="max-w-[44ch] text-[clamp(1.25rem,1.9vw,1.56rem)] leading-[1.45] font-medium">
        Boris Axel, ingénieur logiciel fullstack à Libreville. Voici ce que je sais faire pour vous.
      </h1>

      <div
        aria-hidden="true"
        class="flex items-center font-mono text-[clamp(4.5rem,14.5vw,11.9rem)] leading-[1.12] font-extrabold tracking-[-0.06em] whitespace-nowrap text-strong"
      >
        boris<span class="text-amber">.</span
        ><span class="caret ml-[0.08em] inline-block h-[0.86em] w-[0.05em] bg-amber"></span>
      </div>

      <div
        class="grid max-w-[940px] overflow-hidden rounded-[10px] border border-gutter bg-panel md:grid-cols-2"
      >
        <div
          role="group"
          aria-label="Services"
          class="py-1.5"
          @keydown.down.prevent="move(1)"
          @keydown.up.prevent="move(-1)"
        >
          <button
            v-for="(s, i) in services"
            :key="s.method"
            ref="options"
            type="button"
            :aria-pressed="i === selected"
            :class="[
              'flex min-h-[46px] w-full items-center gap-3 px-4 text-left font-mono text-[15px] -outline-offset-2 md:text-[17px]',
              i === selected ? 'bg-selected' : 'hover:bg-hover',
            ]"
            @click="selected = i"
          >
            <span
              aria-hidden="true"
              class="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#7a4bb3] text-[13px] font-bold text-white"
              >m</span
            >
            {{ s.method }}()
          </button>
        </div>
        <div
          aria-live="polite"
          class="flex min-h-[200px] flex-col gap-3 border-line bg-editor p-6 max-md:border-t md:border-l"
        >
          <strong class="font-mono text-[17px] text-strong">{{ current.method }}()</strong>
          <p class="text-[17px] leading-[1.55]">{{ current.description }}</p>
          <p class="font-mono text-sm leading-relaxed text-muted">{{ current.stack.join(', ') }}</p>
        </div>
      </div>

      <p class="mt-6 flex items-center gap-2.5 text-[17px] font-semibold text-ok">
        <span aria-hidden="true" class="size-2 rounded-full bg-current"></span>
        Disponible en freelance, remote OK
      </p>
    </div>
  </section>
</template>
