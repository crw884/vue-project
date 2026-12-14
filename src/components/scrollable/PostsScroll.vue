<script setup>

import PostCard from "@/components/cards/PostCard.vue";
</script>

<template>
  <div v-for="key in 102" v-bind:key class="flex flex-col gap-3 items-center h-full">
    <PostCard/>
  </div>
</template>

<style scoped>

</style>
