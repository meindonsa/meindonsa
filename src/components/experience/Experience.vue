<script setup lang="ts">
import { computed, ref } from 'vue'
import { certificationData } from '@/components/experience/CertificationData.ts'
import { experienceData } from '@/components/experience/ExperienceData.ts'
import IdeWindow from '@/components/shared/IdeWindow.vue'
import SectionHeading from '@/components/shared/SectionHeading.vue'

interface Commit {
  title: string
  org: { name: string; url: string }
  /** Libellé dans l'historique */
  message: string
  period: string
  start: string
  desc: string
  tags: string[]
  tag?: string
  current?: boolean
  verifyUrl?: string
}

// Les certifications d'abord, puis les postes, du plus récent au plus ancien.
const commits: Commit[] = [
  ...certificationData.map((c) => ({ ...c, org: c.issuer, message: c.title })),
  ...experienceData.map((x) => ({
    ...x,
    title: x.role,
    org: x.company,
    message: `${x.role}, ${x.company.name}`,
  })),
]

const selected = ref(commits.findIndex((c) => c.current))
const detail = computed(() => commits[selected.value] ?? commits[0]!)
const detailPeriod = computed(
  () => detail.value.period.charAt(0).toLowerCase() + detail.value.period.slice(1),
)
</script>

<template>
  <section id="experience" class="py-[clamp(3.25rem,6.4vw,5.5rem)]">
    <div class="container-page flex flex-col gap-8">
      <SectionHeading title="Mon parcours">
        5+ ans d'expérience et 15+ projets livrés, du plus récent au plus ancien.
      </SectionHeading>

      <IdeWindow title="Git : mon parcours">
        <div class="grid md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          <ol class="py-1.5">
            <li v-for="(c, i) in commits" :key="c.message">
              <button
                type="button"
                :aria-pressed="i === selected"
                :class="[
                  'flex min-h-11 w-full items-center gap-3 px-3.5 text-left text-[15px] -outline-offset-2',
                  i === selected ? 'bg-selected' : 'hover:bg-hover',
                ]"
                @click="selected = i"
              >
                <span aria-hidden="true" class="relative w-6 shrink-0 self-stretch">
                  <span
                    :class="[
                      'absolute left-[11px] w-0.5 bg-graph',
                      i === 0 ? 'top-1/2' : 'top-0',
                      i === commits.length - 1 ? 'bottom-1/2' : 'bottom-0',
                    ]"
                  ></span>
                  <span
                    class="absolute top-1/2 left-1.5 size-3 -translate-y-1/2 rounded-full bg-amber ring-1 ring-graph"
                  ></span>
                </span>
                <span class="min-w-0 flex-1 py-1.5 leading-snug">{{ c.message }}</span>
                <span
                  v-if="c.tag"
                  class="rounded bg-amber px-2 py-0.5 font-mono text-[13px] whitespace-nowrap text-slate"
                  >{{ c.tag }}</span
                >
                <span
                  v-if="c.current"
                  class="rounded border border-ok px-2 font-mono text-[13px] whitespace-nowrap text-ok"
                  >en poste</span
                >
                <span
                  class="hidden w-[84px] shrink-0 text-right font-mono text-[13px] text-muted sm:block"
                  >{{ c.start }}</span
                >
              </button>
            </li>
          </ol>

          <div
            aria-live="polite"
            class="flex flex-col gap-2 border-line px-5 py-3.5 max-md:border-t md:min-h-[210px] md:border-l"
          >
            <h3 class="text-[17px] leading-snug font-bold text-strong">{{ detail.title }}</h3>
            <p class="text-[15px]">
              <a :href="detail.org.url" target="_blank" rel="noopener" class="link">{{
                detail.org.name
              }}</a
              >, {{ detailPeriod }}
            </p>
            <p class="text-[15px] leading-[1.55]">{{ detail.desc }}</p>
            <p class="font-mono text-[13px] leading-relaxed text-muted">
              {{ detail.tags.join(', ') }}
            </p>
            <a
              v-if="detail.verifyUrl"
              :href="detail.verifyUrl"
              target="_blank"
              rel="noopener"
              class="link self-start py-1 text-[15px]"
            >
              Vérifier le certificat
            </a>
          </div>
        </div>
      </IdeWindow>
    </div>
  </section>
</template>
