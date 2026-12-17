<script setup>
import { onMounted, ref, computed } from "vue";
import GroupCard from "@/components/cards/GroupCard.vue";
import GroupCardSkeletonLoader from "@/components/skeletons/GroupCardSkeletonLoader.vue";
import { groupsApi } from "@/api/groups";
import SearchInput from "@/components/form/SearchInput.vue";
import Button from "primevue/button";
import router from "@/router";
import { useAuthStore } from "@/stores/auth.js";

const authStore = useAuthStore();

const groups = ref([]);
const searchQuery = ref("");
const loading = ref(true);

const fetchItems = async () => {
  loading.value = true;
  try {
    const data = await groupsApi.getAll({ _relations: "users" });
    groups.value = data.sort((a, b) => b.id - a.id);
  } catch (e) {
    console.error("Ошибка загрузки групп:", e.message);
  } finally {
    loading.value = false;
  }
};

onMounted(async () => {
  await fetchItems();
});

const filteredGroups = computed(() => {
  let result = [...groups.value];
  if (searchQuery.value.trim() !== "") {
    const query = searchQuery.value.toLowerCase();
    result = result.filter((group) =>
      group.name.toLowerCase().includes(query),
    );
  }

  return result;
});
</script>

<template>
  <main class="h-full py-6 px-4">
    <div class="max-w-xl mx-auto flex flex-col gap-4">
      <div class="w-full flex flex-row gap-2 items-center">
        <search-input v-model="searchQuery" placeholder="Поиск групп..." class="w-full" />
        <Button v-if="authStore.isAuthenticated" class="w-1/3 h-2/3" label="Создать группу" @click="router.push({name: 'group-create'})"></Button>
      </div>

      <template v-if="loading">
        <group-card-skeleton-loader v-for="n in 3" :key="`skeleton-${n}`" />
      </template>

      <template v-else>
        <template v-if="groups.length">
          <GroupCard
            v-for="group in filteredGroups"
            :key="group.id"
            :group="group"
          />
        </template>

        <p v-if="groups.length && !filteredGroups.length" class="text-center text-slate-500 py-10">
          Группы не найдены
        </p>

        <p v-if="!groups.length" class="text-center text-slate-500 py-10">
          Групп пока нет
        </p>
      </template>
    </div>
  </main>
</template>
