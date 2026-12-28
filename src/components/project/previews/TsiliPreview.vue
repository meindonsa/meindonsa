<script setup lang="ts">
const lines = [
  { n: 40, code: 'async save(order: Order) {' },
  { n: 41, code: '  const body = toJson(order)' },
  { n: 42, code: '  await this.api.post(url, body)', linked: true },
  { n: 43, code: '}' },
]
</script>

<template>
  <div class="zone-dark flex h-full flex-col justify-center bg-editor text-body">
    <div class="font-mono text-xs leading-[1.65] sm:text-sm">
      <p class="pb-3 pl-13 text-muted sm:pl-15">OrderService.ts</p>
      <div
        v-for="l in lines"
        :key="l.n"
        :class="['flex gap-3 px-4 py-0.5 sm:gap-4 sm:px-5', l.linked && 'bg-[#4a3a1e]']"
      >
        <span class="w-6 shrink-0 text-right text-gutter">{{ l.n }}</span>
        <span class="whitespace-pre">{{ l.code }}</span>
      </div>
    </div>
    <p class="mt-3.5 flex items-center gap-3 pr-4 pl-13 sm:pl-15">
      <span
        aria-hidden="true"
        class="size-[18px] shrink-0 rounded-[3px] border-2 border-amber"
      ></span>
      <span>
        Gérer l'erreur de sauvegarde
        <span class="font-mono text-[13px] whitespace-nowrap text-amber">ligne 42</span>
      </span>
    </p>
  </div>
</template>
