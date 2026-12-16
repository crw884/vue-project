<script setup>
import { onMounted, ref } from "vue";
import PostCard from "@/components/cards/PostCard.vue";
import { postsApi } from "@/api/posts";
import PostCardSkeletonLoader from "@/components/skeletons/PostCardSkeletonLoader.vue";

const props = defineProps({
  group_id: null,
  user_id: null,
});

const posts = ref([]);
const loading = ref(true);

const fetchItems = async () => {
  loading.value = true;
  try {
    let data;
    if (props.group_id) {
      data = await postsApi.getByGroup(props.group_id,{ _relations: "groups" });
    } else if (props.user_id) {
      data = await postsApi.getByUser(props.user_id,{ _relations: "groups" });
    } else {
      data = await postsApi.getAll({ _relations: "groups" });
    }
    posts.value = data.sort((a, b) => b.id - a.id);
  } catch (e) {
    console.error("Ошибка загрузки постов:", e.message);
  } finally {
    loading.value = false;
  }
};

onMounted(async () => {
  await fetchItems();
});
</script>

<template>
  <div class="flex flex-col gap-3 mb-10 w-full">
    <template v-if="loading">
      <div
        v-for="n in 3"
        :key="`skeleton-${n}`"
        class="flex flex-col items-center"
      >
        <post-card-skeleton-loader />
      </div>
    </template>

    <template v-else>
      <div
        v-for="post in posts"
        :key="post.id"
        class="flex flex-col items-center"
      >
        <PostCard :post="post" />
      </div>
      <div v-if="!posts.length" class="flex flex-col items-center" >Нет постов</div>
    </template>
  </div>
</template>
