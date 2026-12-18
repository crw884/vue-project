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
      data = await postsApi.getByGroup(props.group_id, { _relations: "groups,users" });
    } else if (props.user_id) {
      data = await postsApi.getByUser(props.user_id, { _relations: "groups,users" });
    } else {
      data = await postsApi.getAll({ _relations: "groups,users" });
    }
    posts.value = data.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  } catch (e) {
    console.error("Ошибка загрузки постов:", e.message);
  } finally {
    loading.value = false;
  }
};

onMounted(async () => {
  await fetchItems();
});

const onPostUpdated = (updated) => {
  if (!updated?.id) return;
  const i = posts.value.findIndex((p) => p.id === updated.id);
  if (i !== -1) posts.value[i] = { ...posts.value[i], ...updated };
};

const onPostDeleted = (postId) => {
  posts.value = posts.value.filter((p) => p.id !== postId);
};
</script>

<template>
  <div class="flex flex-col gap-3 sm:gap-4 mb-8 sm:mb-10 w-full">
    <template v-if="loading">
      <div
        v-for="n in 3"
        :key="`skeleton-${n}`"
        class="flex flex-col items-center w-full"
      >
        <post-card-skeleton-loader class="w-full" />
      </div>
    </template>

    <template v-else>
      <div
        v-for="post in posts"
        :key="post.id"
        class="flex flex-col items-center w-full"
      >
        <PostCard
          :post="post"
          class="w-full"
          @updated="onPostUpdated"
          @deleted="onPostDeleted"
        />
      </div>
      <div v-if="!posts.length" class="flex flex-col items-center py-8 sm:py-10 text-sm sm:text-base text-slate-500">
        Нет постов
      </div>
    </template>
  </div>
</template>
