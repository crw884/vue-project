<script setup>
import { Image } from "primevue";


defineProps({
  group: Object,
});
</script>

<template>
  <article
    class="w-full max-w-xl mx-auto flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
  >
    <header class="flex items-center justify-between">
      <div class="flex items-center gap-3">
        <Image
          v-if="group.img"
          :src="group.img"
          class="w-10 h-10 shrink-0 overflow-hidden rounded-full"
          image-class="w-full h-full object-cover"
        />
        <RouterLink
          :to="{ name: 'posts', params: { id: group.id } }"
          class="text-sm font-semibold text-slate-800 truncate hover:underline"
        >
          {{ group.name }}
        </RouterLink>
      </div>
      <span class="opacity-65">Админ: {{ group.user.fullName }}</span>
    </header>

    <p
      v-if="group.description"
      class="text-slate-700 leading-relaxed break-words whitespace-pre-line"
    >
      {{ group.description }}
    </p>
  </article>
</template>
