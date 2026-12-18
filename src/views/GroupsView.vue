<script setup>
import { onMounted, ref, computed } from "vue";
import GroupCard from "@/components/cards/GroupCard.vue";
import GroupCardSkeletonLoader from "@/components/skeletons/GroupCardSkeletonLoader.vue";
import { groupsApi } from "@/api/groups";
import SearchInput from "@/components/form/SearchInput.vue";
import Button from "primevue/button";
import Menu from "primevue/menu";
import router from "@/router";
import { useAuthStore } from "@/stores/auth.js";

const authStore = useAuthStore();

const groups = ref([]);
const searchQuery = ref("");
const loading = ref(true);

const sort = ref("default");
const sortMenu = ref(null);

const sortOptions = [
  { value: "default", label: "По умолчанию" },
  { value: "name-asc", label: "Название (А-Я)" },
  { value: "name-desc", label: "Название (Я-А)" },
];

const sortMenuItems = computed(() =>
  sortOptions.map((opt) => ({
    label: opt.label,
    icon: sort.value === opt.value ? "pi pi-check" : undefined,
    command: () => {
      sort.value = opt.value;
    },
  }))
);

const toggleSortMenu = (event) => {
  sortMenu.value.toggle(event);
};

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

  if (sort.value === "name-asc") {
    result.sort((a, b) => a.name.localeCompare(b.name, "ru"));
  } else if (sort.value === "name-desc") {
    result.sort((a, b) => b.name.localeCompare(a.name, "ru"));
  }

  return result;
});
</script>

<template>
  <main class="h-full py-4 px-3 sm:py-6 sm:px-4 md:py-8 md:px-6">
    <div class="max-w-md sm:max-w-xl md:max-w-2xl lg:max-w-xl mx-auto flex flex-col gap-3 sm:gap-4 md:gap-5">
      <div class="w-full flex flex-col sm:flex-row gap-2 sm:gap-3 items-stretch sm:items-center">
        <search-input
          v-model="searchQuery"
          placeholder="Поиск групп..."
          class="w-full sm:flex-1 text-base sm:text-sm"
        />

        <Button
          icon="pi pi-sort-alt"
          severity="secondary"
          outlined
          aria-label="Сортировка"
          aria-haspopup="true"
          aria-controls="sort-menu"
          class="w-full sm:w-11 sm:h-10 sm:shrink-0 justify-center"
          @click="toggleSortMenu"
        />
        <Menu ref="sortMenu" id="sort-menu" :model="sortMenuItems" popup />

        <Button
          v-if="authStore.isAuthenticated"
          class="w-full sm:w-auto sm:shrink-0 py-3 sm:py-2 whitespace-nowrap"
          label="Создать группу"
          icon="pi pi-plus"
          @click="router.push({ name: 'group-create' })"
        />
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

        <p
          v-if="groups.length && !filteredGroups.length"
          class="text-center text-slate-500 py-8 sm:py-10 text-sm sm:text-base"
        >
          Группы не найдены
        </p>

        <p
          v-if="!groups.length"
          class="text-center text-slate-500 py-8 sm:py-10 text-sm sm:text-base"
        >
          Групп пока нет
        </p>
      </template>
    </div>
  </main>
</template>
