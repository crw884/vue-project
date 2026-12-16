<script setup>
import { Image } from "primevue";
import { timeAgo } from '@/utils/timeAgo'

const baseUrl = import.meta.env.BASE_URL

defineProps({
  post: Object,
});
</script>

<template>
  <article
    class="w-full max-w-xl mx-auto flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
  >
    <header class="flex items-center gap-3">
      <Image
        v-if="post.group.img"
        :src="`${baseUrl}${post.group.img.replace(/^\//, '')}`"
        class="w-10 h-10 shrink-0 overflow-hidden rounded-full"
        image-class="w-full h-full object-cover"
      />
      <span class="text-sm font-semibold text-slate-800 truncate">
        {{ post.group.name }}
      </span>
    </header>

    <p
      v-if="post.text"
      class="text-slate-700 leading-relaxed break-words whitespace-pre-line"
    >
      {{ post.text }}
    </p>

    <Image
      v-if="post.img"
      :src="`${baseUrl}${post.img.replace(/^\//, '')}`"
      alt=""
      class="w-full overflow-hidden rounded-xl"
      image-class="w-full h-auto object-cover"
      preview
    />

    <audio
      v-if="post.audio"
      :src="`${baseUrl}${post.audio.replace(/^\//, '')}`"
      controls
      class="w-full"
    ></audio>

    <footer class="flex flex-row justify-end items-center">
      <span class="font-medium text-slate-700">
        {{ timeAgo(post.created_at) }}
      </span>
    </footer>
  </article>
</template>
