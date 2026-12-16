<script setup>
import { computed, onMounted, ref, watch } from "vue";
import { useRoute } from "vue-router";
import PostsScroll from "@/components/scrollable/PostsScroll.vue";
import { groupsApi } from "@/api/groups";
import GroupCard from "@/components/cards/GroupCard.vue";
import GroupCardSkeletonLoader from "@/components/skeletons/GroupCardSkeletonLoader.vue";

const route = useRoute();
const group = ref(null);
const loading = ref(true);

const groupId = computed(() => Number(route.params.id));

const fetchGroup = async () => {
  loading.value = true;
  try {
    group.value = await groupsApi.getById(groupId.value, { _relations: "users" });
  } catch (e) {
    console.log("Ошибка загрузки группы:", e.message);
  } finally {
    loading.value = false;
  }
};

onMounted(async () => {
  await fetchGroup();
});
watch(groupId, fetchGroup);

// const handleCreatePost = () => {
//   router.push({ name: "post-create", query: { groupId: groupId.value } });
// };
//
// const handleDeleteGroup = async () => {
//   if (!confirm(`Удалить группу «${group.value?.name}»?`)) return;
//   try {
//     await groupsApi.delete(groupId.value);
//     router.push({ name: "groups" });
//   } catch (e) {
//     console.error("Ошибка удаления группы:", e.message);
//     alert("Не удалось удалить группу");
//   }
// };
</script>

<template>
  <div class="flex justify-center items-center w-full">
    <div class="flex flex-row w-2/3 gap-3 items-start">
      <div class="">
        <posts-scroll :group_id="groupId" />
      </div>
      <template v-if="loading">
        <group-card-skeleton-loader class="w-1/3"/>
      </template>
      <template v-else>
        <GroupCard :group="group" class="w-1/3"/>
      </template>
    </div>
  </div>
</template>
