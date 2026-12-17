<script setup>
import { computed, onMounted, ref, watch } from "vue";
import { useRoute } from "vue-router";
import PostsScroll from "@/components/scrollable/PostsScroll.vue";
import { groupsApi } from "@/api/groups";
import GroupCard from "@/components/cards/GroupCard.vue";
import GroupCardSkeletonLoader from "@/components/skeletons/GroupCardSkeletonLoader.vue";
import Button from 'primevue/button'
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
  <div class="flex justify-center items-start w-full py-4 px-3 sm:py-6 sm:px-4 md:py-8 md:px-6">
    <div class="flex flex-col-reverse md:flex-row w-full max-w-md sm:max-w-xl md:max-w-3xl lg:max-w-5xl gap-3 sm:gap-4 md:gap-5 items-stretch md:items-start">

      <div class="flex-1 min-w-0 w-full">
        <posts-scroll :group_id="groupId" class="w-full" />
      </div>
      <p class="flex md:hidden justify-center w-full">Посты</p>
      <div v-if="loading" class="w-full md:basis-1/3 md:shrink-0 min-w-0">
        <group-card-skeleton-loader />
      </div>
      <div v-else class="w-full md:basis-1/3 md:shrink-0 min-w-0 gap-3 flex flex-col">
        <GroupCard :group="group" />

        <div
          class="flex flex-col sm:flex-row gap-2 sm:gap-3"
          v-if="authStore.user?.id === group?.user?.id"
        >
          <Button
            class="w-full sm:flex-1 py-3 sm:py-2"
            label="Добавить пост"
            icon="pi pi-plus"
            @click="handleCreatePost"
          />
          <Button
            class="w-full sm:flex-1 py-3 sm:py-2"
            label="Редактировать"
            icon="pi pi-pencil"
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
