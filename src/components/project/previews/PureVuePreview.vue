<template>
  <div
    aria-hidden="true"
    class="flex h-full flex-col justify-center gap-5 bg-[#e9eef4] p-7 text-[#0b1620]"
  >
    <div class="flex flex-wrap items-center gap-3">
      <span class="rounded-md bg-[#0054b6] px-4.5 py-2.5 font-semibold text-white">Button</span>
      <span
        class="rounded-md border border-[#0054b6] bg-white px-4.5 py-2 font-semibold text-[#0054b6]"
        >Button</span
      >
      <span class="rounded-full bg-[#cfe0f5] px-3 py-1 text-sm font-semibold text-[#123a6b]"
        >Badge</span
      >
    </div>
    <div class="flex items-center gap-5">
      <span class="relative h-[26px] w-[46px] shrink-0 rounded-full bg-[#0054b6]">
        <span class="absolute top-[3px] right-[3px] size-5 rounded-full bg-white"></span>
      </span>
      <span class="relative h-1.5 flex-1 rounded-full bg-[#c3cedb]">
        <span class="absolute inset-y-0 left-0 w-3/5 rounded-full bg-[#0054b6]"></span>
        <span
          class="absolute -top-[7px] left-3/5 size-5 -translate-x-1/2 rounded-full border-3 border-[#0054b6] bg-white"
        ></span>
      </span>
    </div>
    <div class="flex gap-1 rounded-lg bg-[#d3dce7] p-1 text-center">
      <span class="flex-1 rounded-md bg-white p-2 font-semibold">Tabs</span>
      <span class="flex-1 p-2">Select</span>
      <span class="flex-1 p-2">Stepper</span>
    </div>
  </div>
</template>
