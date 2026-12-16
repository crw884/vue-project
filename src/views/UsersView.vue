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
  <main class="py-6 px-4">
    <div class="max-w-xl mx-auto flex flex-col gap-4">
      <h1 class="text-xl font-bold text-slate-800">Пользователи</h1>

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

        <p v-else class="text-center text-slate-500 py-10">
          Пользователей пока нет
        </p>
      </template>
    </div>
  </main>
</template>
