<script setup>
import { onMounted, ref } from "vue";
import PostCard from "@/components/cards/PostCard.vue";
import { postsApi } from "@/api/posts";

defineProps({
  src: "",
})

const posts = ref([]);

const fetchItems = async () => {
  try {
    const data = await postsApi.getAll({ _relations: 'groups' });
    posts.value = data.sort(
      (a, b) => new Date(b.id) - new Date(a.id)
    );
  } catch (e) {
    console.error("Ошибка загрузки постов:", e.message);
  }
};

onMounted(async () => {
  await fetchItems();
});
</script>

<template>
  <div class="flex flex-col gap-3 mb-10">
    <div v-for="post in posts" :key="post.id" class="flex flex-col items-center">
      <PostCard :post="post"/>
    </div>
  </div>
</template>

<style scoped>

</style>
