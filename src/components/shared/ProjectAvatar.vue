<script setup lang="ts">
defineProps<{ initials: string; color: string }>()
</script>

<template>
  <span
    aria-hidden="true"
    class="flex size-11 shrink-0 items-center justify-center rounded-lg font-mono text-[17px] font-bold text-white"
    :style="{ backgroundColor: color }"
  >
    {{ initials }}
  </span>
</template>
