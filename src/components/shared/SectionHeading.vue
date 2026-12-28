<script setup lang="ts">
defineProps<{ title: string }>()
</script>

<template>
  <div class="flex flex-col gap-2.5">
    <h2
      class="font-mono text-[clamp(2rem,4.3vw,3.25rem)] leading-[1.08] font-extrabold tracking-[-0.045em] text-balance text-strong"
    >
      {{ title }}
    </h2>
    <p class="max-w-[60ch] text-lg leading-[1.55]"><slot /></p>
  </div>
</template>
