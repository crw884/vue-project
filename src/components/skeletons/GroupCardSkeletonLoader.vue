<script setup>
import { Skeleton } from "primevue";
</script>

<template>
  <article
    class="w-full mx-auto flex flex-col gap-2.5 sm:gap-3 rounded-xl sm:rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 shadow-sm"
  >
    <header class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-3">
      <div class="flex items-center gap-2.5 sm:gap-3 min-w-0">
        <Skeleton shape="circle" width="2.25rem" height="2.25rem" class="shrink-0 sm:!w-10 sm:!h-10" />
        <Skeleton width="8rem" height="1rem" class="max-w-full" />
      </div>
      <Skeleton width="7rem" height="0.75rem" class="sm:!h-4 sm:!w-28" />
    </header>

    <div class="flex flex-col gap-2">
      <Skeleton width="100%" height="0.75rem" class="sm:!h-3.5" />
      <Skeleton width="100%" height="0.75rem" class="sm:!h-3.5" />
      <Skeleton width="60%" height="0.75rem" class="sm:!h-3.5" />
    </div>
  </article>
</template>
