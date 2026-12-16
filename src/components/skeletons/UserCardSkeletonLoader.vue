<script setup>
import { Skeleton } from "primevue";
</script>

<template>
  <article
    class="w-full max-w-xl mx-auto flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
  >
    <header class="flex items-center gap-3">
      <Skeleton shape="circle" width="2.5rem" height="2.5rem" />
      <div class="flex flex-col gap-1 min-w-0">
        <Skeleton width="9rem" height="0.875rem" />
        <Skeleton width="12rem" height="0.75rem" />
      </div>
    </header>
  </article>
</template>
