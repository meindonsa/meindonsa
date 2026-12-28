<script setup lang="ts">
import SectionHeading from '@/components/shared/SectionHeading.vue'
import { type Level, skillGroups } from '@/components/skill/skills.ts'

const levelClass: Record<Level, string> = {
  Expert: 'border-amber bg-amber text-slate',
  Avancé: 'border-selected bg-selected text-strong',
  Intermédiaire: 'border-gutter text-muted',
}
</script>

<template>
  <section id="skills" class="zone-dark bg-editor py-[clamp(3.25rem,6.4vw,5.5rem)] text-body">
    <div class="container-page flex flex-col gap-8">
      <SectionHeading title="Ma stack">
        Ce que j'utilise, avec mon niveau affiché à côté.
      </SectionHeading>

      <div class="grid gap-8 font-mono text-[17px] sm:grid-cols-2 lg:grid-cols-4">
        <div v-for="g in skillGroups" :key="g.title">
          <h3 class="mb-2 text-muted"><span aria-hidden="true">// </span>{{ g.title }}</h3>
          <ul>
            <li
              v-for="s in g.items"
              :key="s.name"
              class="flex flex-wrap items-center gap-x-2.5 gap-y-1 py-1.5"
            >
              <span class="text-strong">{{ s.name }}</span>
              <span
                :class="[
                  'rounded-[5px] border px-2 py-0.5 font-sans text-[13px]',
                  levelClass[s.level],
                ]"
                >{{ s.level }}</span
              >
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
