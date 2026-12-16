<script setup>
import { Image } from "primevue";

defineProps({
  user: Object,
});
</script>

<template>
  <article
    class="w-full max-w-xl mx-auto flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
  >
    <header class="flex items-center gap-3">
      <Image
        :src="user.img ? user.img : 'avatar.jpg'"
        class="w-10 h-10 shrink-0 overflow-hidden rounded-full"
        image-class="w-full h-full object-cover"
      />
      <div class="flex flex-col min-w-0">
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
