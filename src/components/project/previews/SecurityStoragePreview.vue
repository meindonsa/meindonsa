<template>
  <div
    class="flex h-full flex-col justify-center gap-3.5 bg-slate-2 px-5 font-mono text-[13px] leading-relaxed text-[#dbe6ee] sm:px-7 sm:text-sm"
  >
    <div>
      <p class="text-[#a9bdcc]">Votre code</p>
      <p>setItem("panier", { articles: 3, total: 45 })</p>
    </div>
    <svg
      aria-hidden="true"
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linejoin="round"
      class="text-amber"
    >
      <rect x="4" y="10" width="16" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </svg>
    <div>
      <p class="text-[#a9bdcc]">Dans le localStorage</p>
      <p>__ss_panier</p>
      <p class="wrap-anywhere">{"v":3,"d":{"iv":"8c96558e01f798b64010ee6bd44d2119",…</p>
    </div>
  </div>
</template>
