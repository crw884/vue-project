<script setup>
import { Image } from "primevue";

defineProps({
  group: Object,
});
</script>

<template>
  <article
    class="w-full mx-auto flex flex-col gap-2.5 sm:gap-3 rounded-xl sm:rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 shadow-sm"
  >
    <header class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-3 min-w-0">
      <div class="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
        <Image
          v-if="group.img"
          :src="group.img"
          class="w-9 h-9 sm:w-10 sm:h-10 shrink-0 overflow-hidden rounded-full"
          image-class="w-full h-full object-cover"
        />
        <RouterLink
          :to="{ name: 'posts', params: { id: group.id } }"
          class="text-sm font-semibold text-slate-800 truncate hover:underline min-w-0"
        >
          {{ group.name }}
        </RouterLink>
      </div>
      <span class="opacity-65 text-xs sm:text-sm truncate sm:shrink-0">
        Админ: {{ group.user.fullName }}
      </span>
    </header>

    <p
      v-if="group.description"
      class="text-sm sm:text-base text-slate-700 leading-relaxed break-words whitespace-pre-line"
    >
      {{ group.description }}
    </p>
  </article>
</template>
