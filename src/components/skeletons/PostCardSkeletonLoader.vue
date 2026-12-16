<script setup>
import { Skeleton } from "primevue";
</script>

<template>
  <article
    class="w-full max-w-xl mx-auto flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
  >
    <header class="flex items-center gap-3">
      <Skeleton shape="circle" width="2.5rem" height="2.5rem" />
      <Skeleton width="8rem" height="1rem" />
    </header>

    <div class="flex flex-col gap-2">
      <Skeleton width="100%" height="0.875rem" />
      <Skeleton width="100%" height="0.875rem" />
      <Skeleton width="60%" height="0.875rem" />
    </div>

    <Skeleton width="100%" height="12rem" border-radius="0.75rem" />

    <footer class="flex flex-row justify-between items-center">
      <div class="flex items-center gap-2">
        <Skeleton shape="circle" width="1.75rem" height="1.75rem" />
        <Skeleton width="1.5rem" height="1rem" />
        <Skeleton shape="circle" width="1.75rem" height="1.75rem" />
      </div>
      <Skeleton width="4rem" height="1rem" />
    </footer>
  </article>
</template>
