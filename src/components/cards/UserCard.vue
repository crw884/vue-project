<script setup>
import { Image } from "primevue";

const baseUrl = import.meta.env.BASE_URL

defineProps({
  user: Object,
});
</script>

<template>
  <article
    class="w-full max-w-xl mx-auto flex flex-col gap-2.5 sm:gap-3 rounded-xl sm:rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 shadow-sm"
  >
    <header class="flex items-center gap-2.5 sm:gap-3 min-w-0">
      <Image
        :src="`${baseUrl}${(user.img || 'avatar.jpg').replace(/^\//, '')}`"
        class="w-9 h-9 sm:w-10 sm:h-10 shrink-0 overflow-hidden rounded-full"
        image-class="w-full h-full object-cover"
      />
      <div class="flex flex-col min-w-0 flex-1">
        <span class="text-sm font-semibold text-slate-800 truncate">
          {{ user.fullName }}
        </span>
        <span class="text-xs text-slate-500 truncate">
          {{ user.email }}
        </span>
      </div>
    </header>
  </article>
</template>
