<!-- views/GroupsView.vue -->
<script setup>
import { onMounted, ref } from "vue";
import GroupCard from "@/components/cards/GroupCard.vue";
import { groupsApi } from "@/api/groups";

const groups = ref([]);

const fetchItems = async () => {
  try {
    const data = await groupsApi.getAll();
    groups.value = data.sort((a, b) => new Date(b.id) - new Date(a.id));
  } catch (e) {
    console.error("Ошибка загрузки групп:", e.message);
  }
};

onMounted(async () => {
  await fetchItems();
});
</script>

<template>
  <main class="min-h-screen bg-slate-50 py-6 px-4">
    <div class="max-w-xl mx-auto flex flex-col gap-4">
      <h1 class="text-xl font-bold text-slate-800">Группы</h1>

      <template v-if="groups.length">
        <GroupCard
          v-for="group in groups"
          :key="group.id"
          :group="group"
        />
      </template>

      <p v-else class="text-center text-slate-500 py-10">
        Групп пока нет
      </p>
    </div>
  </main>
</template>
