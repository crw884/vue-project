<script setup>
import PostsScroll from "@/components/scrollable/PostsScroll.vue";
</script>

<template>
  <h2 class="flex items-center justify-center text-xl md:text-2xl font-bold">Все публикации</h2>
  <div class="flex flex-col items-center w-full py-4 px-3 sm:py-6 sm:px-4 md:py-8 md:px-6">
    <PostsScroll src="All" class="w-full max-w-md sm:max-w-xl md:max-w-2xl" />
  </div>
</template>
