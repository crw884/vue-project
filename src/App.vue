<script setup>
import { onMounted } from "vue";
import { useAuthStore } from "@/stores/auth";
import LoginModal from "./components/modals/LoginModal.vue";
import RegisterModal from "./components/modals/RegisterModal.vue";
import { Image } from "primevue";
import ConfirmDialog from 'primevue/confirmdialog'
import { Toast } from "primevue";
import { useAppToast } from '@/composables/useAppToast';

const toast = useAppToast();
const authStore = useAuthStore();
const baseUrl = import.meta.env.BASE_URL

onMounted(() => {
  authStore.checkAuth();
});
</script>

<template>
  <div class="header fixed top-0 left-0 z-50 flex h-34 w-full pointer-events-none">
    <img alt="logo" :src="`${baseUrl}logo.png`" class="h-32 mt-2 ml-3 sm:inline hidden pointer-events-auto"/>
    <div class="flex ml-10 mr-10 h-6/10 items-center pointer-events-auto">
      <ul class="flex flex-row gap-5">
        <li>
          <router-link
            :to="{ name: 'mainpage' }"
            class="text-slate-300 font-medium items-center flex gap-2"
            active-class="text-white"
          >
            <span class="pi pi-warehouse pi-fw"/>
            Главная
          </router-link>
        </li>
        <li>
          <router-link
            :to="{ name: 'groups' }"
            class="text-slate-300 font-medium items-center flex gap-2"
            active-class="text-white"
          >
            <span class="pi pi-users pi-fw"/>
            Группы
          </router-link>
        </li>
        <li>
          <router-link
            :to="{ name: 'users' }"
            class="text-slate-300 font-medium items-center flex gap-2"
            active-class="text-white"
          >
            <span class="pi pi-address-book pi-fw"/>
            Пользователи
          </router-link>
        </li>
      </ul>
    </div>
    <div class="flex flex-row h-6/10 w-full ml-16 mr-16 items-center justify-end gap-2 pointer-events-auto">
      <template v-if="authStore.isAuthenticated">
        <Image
          :src="`${baseUrl}${(authStore.user?.img || 'avatar.jpg').replace(/^\//, '')}`"
          class="w-8 h-8 shrink-0 overflow-hidden rounded-full"
          image-class="w-full h-full object-cover"
        />
        <span class="text-sm font-medium text-slate-300 truncate max-w-30 sm:max-w-none">
          {{ authStore.user?.fullName }}
        </span>
        <button @click="authStore.logout(); toast.success('Вы успешно вышли из аккаунта.')" class="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-600 bg-slate-50 transition hover:bg-slate-100 hover:text-slate-900">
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
  <Toast position="bottom-right" />
  <ConfirmDialog />
</template>

<style scoped>
.header{
  background: linear-gradient(to bottom, #013567 59%, #ffffff00 60%, #ffffff00 100%);
}
</style>
