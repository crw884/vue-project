<script setup>
import { computed, onMounted, ref, watch } from "vue";
import { useRoute } from "vue-router";
import PostsScroll from "@/components/scrollable/PostsScroll.vue";
import { groupsApi } from "@/api/groups";
import GroupCard from "@/components/cards/GroupCard.vue";
import GroupCardSkeletonLoader from "@/components/skeletons/GroupCardSkeletonLoader.vue";
import Button from'primevue/button'
import router from "@/router";
import { useAuthStore } from "@/stores/auth.js";
import EditGroupModal from "@/components/modals/EditGroupModal.vue";

const authStore = useAuthStore();
const route = useRoute();

const group = ref(null);
const loading = ref(true);
const isEditModalOpen = ref(false);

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

const handleCreatePost = () => {
  router.push({ name: "post-create", params: { id: groupId.value } });
};

const handleUpdated = (updated) => {
  group.value = { ...group.value, ...updated };
};

const handleDeleted = () => {
  router.push({ name: "groups" });
};
</script>

<template>
  <div class="flex justify-center items-center w-full">
    <div class="flex flex-row w-2/3 gap-3 items-start">
      <div class="flex-1 min-w-0">
        <posts-scroll :group_id="groupId" class="w-full" />
      </div>
      <div v-if="loading" class="basis-1/3 shrink-0 min-w-0">
        <group-card-skeleton-loader  />
      </div>
      <div v-else class="basis-1/3 shrink-0 min-w-0 gap-3 flex flex-col">
        <GroupCard :group="group"/>
        <div
          class="flex flex-row gap-3"
          v-if="authStore.user?.id === group?.user?.id"
        >
          <Button class="w-full" label="Добавить пост" @click="handleCreatePost"></Button>
          <Button
            class="w-full"
            label="Редактировать"
            severity="info"
            @click="isEditModalOpen = true"
          />
        </div>
      </div>
    </div>
  </div>

  <EditGroupModal
    :isOpen="isEditModalOpen"
    :group="group"
    @close="isEditModalOpen = false"
    @updated="handleUpdated"
    @deleted="handleDeleted"
  />
</template>
