<script setup lang="ts">
import { computed, ref } from 'vue'
import { projects } from '@/components/project/ProjectData.ts'
import IdeWindow from '@/components/shared/IdeWindow.vue'
import ProjectAvatar from '@/components/shared/ProjectAvatar.vue'
import SectionHeading from '@/components/shared/SectionHeading.vue'
import { GitHub } from '@/shared/SocialNetwork.ts'

const selected = ref(0)
const current = computed(() => projects[selected.value]!)
</script>

<template>
  <section id="projects" class="bg-panel py-[clamp(3.25rem,6.4vw,5.5rem)]">
    <div class="container-page flex flex-col gap-8">
      <SectionHeading title="Mes projets s'installent">
        Quatre outils open source, présentés comme dans le gestionnaire de plugins.
      </SectionHeading>

      <IdeWindow title="Plugins">
        <template #action>
          <a :href="GitHub.href" target="_blank" rel="noopener" class="link py-2.5">
            Tout voir sur GitHub
          </a>
        </template>

        <div class="grid md:grid-cols-[minmax(230px,1fr)_minmax(0,2.4fr)]">
          <div
            role="group"
            aria-label="Projets"
            class="border-line py-1.5 max-md:border-b md:border-r"
          >
            <button
              v-for="(p, i) in projects"
              :key="p.title"
              type="button"
              :aria-pressed="i === selected"
              :class="[
                'flex min-h-[72px] w-full items-center gap-3.5 px-4.5 text-left -outline-offset-2',
                i === selected ? 'bg-selected' : 'hover:bg-hover',
              ]"
              @click="selected = i"
            >
              <ProjectAvatar :initials="p.initials" :color="p.color" />
              <span class="flex flex-col gap-0.5">
                <span class="text-[17px] font-semibold text-strong">{{ p.title }}</span>
                <span class="text-sm text-muted">{{ p.detail }}</span>
              </span>
            </button>
          </div>

          <article class="flex min-w-0 flex-col gap-5 p-[clamp(1.125rem,2.4vw,1.9rem)]">
            <div class="flex flex-wrap items-center justify-between gap-3.5">
              <div>
                <h3 class="text-[27px] leading-tight font-bold text-strong">{{ current.title }}</h3>
                <p class="text-[15px] text-muted">
                  {{ [current.detail, ...current.tags].join(', ') }}
                </p>
              </div>
              <div class="flex flex-wrap gap-2.5">
                <a
                  v-for="(l, i) in current.links"
                  :key="l.href"
                  :href="l.href"
                  target="_blank"
                  rel="noopener"
                  :class="['btn', i === 0 ? 'btn-primary' : 'btn-outline']"
                >
                  {{ l.label }}
                </a>
              </div>
            </div>
            <div class="h-[270px] overflow-hidden rounded-[10px] border border-line">
              <component :is="current.preview" />
            </div>
            <p class="max-w-[62ch] text-[17px] leading-relaxed md:min-h-[5.1em]">
              {{ current.desc }}
            </p>
          </article>
        </div>
      </IdeWindow>
    </div>
  </section>
</template>
