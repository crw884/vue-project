<script setup>
import { computed, onMounted, ref, watch } from "vue";
import { useRoute } from "vue-router";
import PostsScroll from "@/components/scrollable/PostsScroll.vue";
import { groupsApi } from "@/api/groups";
import GroupCard from "@/components/cards/GroupCard.vue";
import GroupCardSkeletonLoader from "@/components/skeletons/GroupCardSkeletonLoader.vue";
import Button from'primevue/button'
import router from "@/router";
import { useConfirm } from "primevue/useconfirm";
const confirm = useConfirm();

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

const handleCreatePost = () => {
  router.push({ name: "post-create", query: { groupId: groupId.value } });
};

const handleDeleteGroup = () => {
  confirm.require({
    message: `Удалить группу «${group.value?.name}»?`,
    header: "Подтверждение удаления",
    icon: "pi pi-exclamation-triangle",
    rejectProps: {
      label: "Отмена",
      severity: "secondary",
      outlined: true
    },
    acceptProps: {
      label: "Удалить",
      severity: "danger"
    },
    accept: async () => {
      try {
        await groupsApi.delete(groupId.value);
        router.push({ name: "groups" });
      } catch (e) {
        console.error("Ошибка удаления группы:", e.message);
        alert("Не удалось удалить группу");
      }
    }
  });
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
        <div class="flex flex-row gap-3">
          <Button class="w-full" label="Добавить пост" @click="handleCreatePost"></Button>
          <Button class="w-full" label="Удалить группу" @click="handleDeleteGroup" severity="danger"></Button>
        </div>
      </div>
    </div>
  </div>
</template>
