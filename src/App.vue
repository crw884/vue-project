<script setup>
import { onMounted } from "vue";
import { useAuthStore } from "@/stores/auth";
import LoginModal from "./components/modals/LoginModal.vue";
import RegisterModal from "./components/modals/RegisterModal.vue";
import router from "@/router/index.js";

const authStore = useAuthStore();
onMounted(() => {
  authStore.checkAuth();
});
</script>

<template>
  <div class="header fixed top-0 left-0 z-50 flex h-34 w-full">
    <img alt="logo" src="/logo.png" class="h-32 mt-3 ml-3 sm:inline hidden"/>
    <!--    PLAYER-->

    <div class="flex flex-row h-6/10 w-full ml-16 mr-16 items-center justify-end gap-2">
      <template v-if="authStore.isAuthenticated">
        <span class="text-sm font-medium text-slate-300 truncate max-w-30 sm:max-w-none">
          {{ authStore.user?.fullName }}
        </span>
        <button @click="authStore.logout" class="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-600 bg-slate-50 transition hover:bg-slate-100 hover:text-slate-900">
          Выйти
        </button>
      </template>
      <template v-else>
        <button @click="authStore.activeModal = 'login'" class="rounded-lg px-3 py-2  sm:bg-transparent text-sm text-slate-300 font-medium transition cursor-pointer hover:bg-slate-200 hover:text-slate-900 ">
          Войти
        </button>
        <button @click="authStore.activeModal = 'register'" class="rounded-lg bg-red-700 px-4 py-2 text-sm font-medium text-white shadow-sm transition cursor-pointer hover:bg-red-600">
          Регистрация
        </button>
      </template>
    </div>

  </div>
  <!-- BECAUSE HEADER IS FIXED -->
  <div class="pt-24"></div>

  <RouterView/>

  <LoginModal
    :isOpen="authStore.activeModal === 'login'"
    @close="authStore.activeModal = null"
    @switch-to-register="authStore.activeModal = 'register'"
  />
  <RegisterModal
    :isOpen="authStore.activeModal === 'register'"
    @close="authStore.activeModal = null"
    @switch-to-login="authStore.activeModal = 'login'"
  />

  <footer class="p-6 bg-gray-700 w-full">
    <div class="text-center text-slate-400 text-sm">
      Copyright © 2026 SAERMO INC. ВСЕ ПРАВА НАРУШЕНЫ.
    </div>
  </footer>
</template>

<style scoped>
  .header{
    background: linear-gradient(to bottom, #003d77ff 59%, #ffffff00 60%, #ffffff00 100%);
  }
</style>
