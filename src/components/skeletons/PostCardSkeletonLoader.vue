<script setup>
import { Skeleton } from "primevue";
</script>

<template>
  <article
    class="relative w-full max-w-xl mx-auto flex flex-col gap-2.5 sm:gap-3 rounded-xl sm:rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 shadow-sm"
  >
    <header class="flex items-center gap-2.5 sm:gap-3 pr-8 sm:pr-10 min-w-0">
      <Skeleton shape="circle" width="2.25rem" height="2.25rem" class="shrink-0 sm:!w-10 sm:!h-10" />
      <Skeleton width="8rem" height="1rem" class="max-w-full" />
    </header>

    <div class="flex flex-col gap-2">
      <Skeleton width="100%" height="0.75rem" class="sm:!h-3.5" />
      <Skeleton width="100%" height="0.75rem" class="sm:!h-3.5" />
      <Skeleton width="60%" height="0.75rem" class="sm:!h-3.5" />
    </div>

    <Skeleton
      width="100%"
      height="10rem"
      border-radius="0.5rem"
      class="sm:!h-48 sm:!rounded-xl"
    />

    <footer class="flex flex-row justify-between items-center gap-2">
      <Skeleton width="7rem" height="0.75rem" class="sm:!h-4" />
      <Skeleton width="4rem" height="0.75rem" class="sm:!h-4 shrink-0" />
    </footer>
  </article>
</template>
