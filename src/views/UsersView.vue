<script setup>
import { onMounted, ref } from "vue";
import UserCard from "@/components/cards/UserCard.vue";
import UserCardSkeletonLoader from "@/components/skeletons/UserCardSkeletonLoader.vue";
import { usersApi } from "@/api/users";

const users = ref([]);
const loading = ref(true);

const fetchItems = async () => {
  loading.value = true;
  try {
    const data = await usersApi.getAll();
    users.value = data.sort((a, b) => new Date(b.id) - new Date(a.id));
  } catch (e) {
    console.error("Ошибка загрузки пользователей:", e.message);
  } finally {
    loading.value = false;
  }
};

onMounted(async () => {
  await fetchItems();
});
</script>

<template>
  <main class="py-4 px-3 sm:py-6 sm:px-4 md:py-8 md:px-6">
    <div class="max-w-md sm:max-w-xl md:max-w-2xl lg:max-w-3xl mx-auto flex flex-col gap-3 sm:gap-4 md:gap-5">
      <h1 class="text-lg block md:hidden sm:text-xl md:text-2xl font-bold text-slate-800">
        Пользователи
      </h1>

      <template v-if="loading">
        <UserCardSkeletonLoader v-for="n in 4" :key="`skeleton-${n}`" />
      </template>

      <template v-else>
        <template v-if="users.length">
          <UserCard
            v-for="user in users"
            :key="user.id"
            :user="user"
          />
        </template>

        <p v-else class="text-center text-slate-500 py-8 sm:py-10 text-sm sm:text-base">
          Пользователей пока нет
        </p>
      </template>
    </div>
  </main>
</template>
