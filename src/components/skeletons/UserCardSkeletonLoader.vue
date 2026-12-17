<script setup>
import { Skeleton } from "primevue";
</script>

<template>
  <article
    class="w-full max-w-xl mx-auto flex flex-col gap-2.5 sm:gap-3 rounded-xl sm:rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 shadow-sm"
  >
    <header class="flex items-center gap-2.5 sm:gap-3 min-w-0">
      <Skeleton shape="circle" width="2.25rem" height="2.25rem" class="shrink-0 sm:!w-10 sm:!h-10" />
      <div class="flex flex-col gap-1 min-w-0 flex-1">
        <Skeleton width="9rem" height="0.75rem" class="max-w-full sm:!h-3.5" />
        <Skeleton width="12rem" height="0.625rem" class="max-w-full sm:!h-3" />
      </div>
    </header>
  </article>
</template>
