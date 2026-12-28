<script setup lang="ts">
defineProps<{ title: string }>()
</script>

<template>
  <div
    class="overflow-hidden rounded-xl border border-line bg-editor shadow-[0_18px_50px_rgba(11,22,32,.1)]"
  >
    <div
      class="flex min-h-[46px] items-center justify-between gap-3 border-b border-line bg-panel px-4.5 text-[15px] font-semibold"
    >
      <span>{{ title }}</span>
      <slot name="action" />
    </div>
    <slot />
  </div>
</template>
