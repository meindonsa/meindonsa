<script setup lang="ts">
import { computed, ref } from 'vue'
import IdeWindow from '@/components/shared/IdeWindow.vue'
import SectionHeading from '@/components/shared/SectionHeading.vue'
import { Email, GitHub, LinkedIn } from '@/shared/SocialNetwork.ts'

const subjects = ['Un projet', 'Une mission freelance', 'Discuter tech']
const subject = ref(subjects[0]!)
const message = ref('')

const mailto = computed(() => {
  // Les clients mail attendent des retours à la ligne CRLF.
  const body = message.value.replace(/\r?\n/g, '\r\n')
  return `${Email.href}?subject=${encodeURIComponent(subject.value)}&body=${encodeURIComponent(body)}`
})
</script>

<template>
  <section id="contact" class="bg-panel py-[clamp(3.25rem,6.4vw,5.5rem)]">
    <div class="container-page flex flex-col gap-8">
      <SectionHeading title="Construisons ensemble">
        Écrivez-moi comme on écrit un commit. Je réponds sous 24h.
      </SectionHeading>

      <IdeWindow title="Commit">
        <div class="grid md:grid-cols-[minmax(230px,1fr)_minmax(0,2.4fr)]">
          <div
            role="radiogroup"
            aria-labelledby="contact-subject"
            class="border-line px-5.5 py-5 max-md:border-b md:border-r"
          >
            <p id="contact-subject" class="pb-2 font-semibold">Sujet</p>
            <label v-for="s in subjects" :key="s" class="flex min-h-11 items-center gap-3">
              <input
                v-model="subject"
                type="radio"
                name="subject"
                :value="s"
                class="size-[19px] accent-[#b26a00]"
              />
              {{ s }}
            </label>
          </div>

          <div class="flex flex-col gap-3 px-5.5 py-5">
            <label for="contact-message" class="font-semibold">Message</label>
            <textarea
              id="contact-message"
              v-model="message"
              rows="5"
              placeholder="Bonjour Boris,"
              class="w-full resize-y rounded-lg border border-gutter bg-editor px-3.5 py-3 font-mono leading-[1.55] placeholder:text-muted"
            ></textarea>
            <div class="flex flex-wrap items-center gap-x-5 gap-y-3">
              <a :href="mailto" class="btn btn-primary">Commit et envoyer</a>
              <a
                v-for="n in [LinkedIn, GitHub]"
                :key="n.label"
                :href="n.href"
                target="_blank"
                rel="noopener"
                class="link py-2.5"
              >
                {{ n.label }}
              </a>
            </div>
            <p class="text-[15px] text-muted">
              Ouvre votre messagerie, adressé à {{ Email.description }}.
            </p>
          </div>
        </div>
      </IdeWindow>
    </div>
  </section>
</template>
