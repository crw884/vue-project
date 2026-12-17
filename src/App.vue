<script setup>
import { onMounted, ref, watch } from "vue";
import { useRoute } from "vue-router";
import { useAuthStore } from "@/stores/auth";
import LoginModal from "./components/modals/LoginModal.vue";
import RegisterModal from "./components/modals/RegisterModal.vue";
import { Image } from "primevue";
import ConfirmDialog from 'primevue/confirmdialog'
import { Toast } from "primevue";
import { useAppToast } from '@/composables/useAppToast';

const toast = useAppToast();
const authStore = useAuthStore();
const baseUrl = import.meta.env.BASE_URL;
const route = useRoute();

const isMenuOpen = ref(false);

const navLinks = [
  { name: "mainpage", label: "Главная", icon: "pi pi-warehouse" },
  { name: "groups", label: "Группы", icon: "pi pi-users" },
  { name: "users", label: "Пользователи", icon: "pi pi-address-book" },
];

const closeMenu = () => {
  isMenuOpen.value = false;
};

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
};

// Закрываем меню при переходе
watch(() => route.fullPath, closeMenu);

const handleLogout = () => {
  authStore.logout();
  toast.success('Вы успешно вышли из аккаунта.');
  closeMenu();
};

const openLogin = () => {
  authStore.activeModal = 'login';
  closeMenu();
};

const openRegister = () => {
  authStore.activeModal = 'register';
  closeMenu();
};

onMounted(() => {
  authStore.checkAuth();
});
</script>

<template>
  <div class="header fixed top-0 left-0 z-50 flex h-24 sm:h-24 lg:h-34 w-full pointer-events-none">
    <img
      alt="logo"
      :src="`${baseUrl}logo.png`"
      class="hidden sm:block h-20 lg:h-32 mt-1 sm:mt-2 ml-3 pointer-events-auto"
    />

    <div class="hidden lg:flex ml-10 mr-10 h-3/5 items-center pointer-events-auto">
      <ul class="flex flex-row gap-5">
        <li v-for="link in navLinks" :key="link.name">
          <router-link
            :to="{ name: link.name }"
            class="text-slate-300 font-medium items-center flex gap-2"
            active-class="text-white"
          >
            <span :class="[link.icon, 'pi-fw']" />
            {{ link.label }}
          </router-link>
        </li>
      </ul>
    </div>

    <div class="flex flex-row h-3/5 w-full lg:ml-16 lg:mr-16 px-3 sm:px-4 lg:px-0 items-center justify-end gap-2 pointer-events-auto">
      <template v-if="authStore.isAuthenticated">
        <Image
          :src="`${baseUrl}${(authStore.user?.img || 'avatar.jpg').replace(/^\//, '')}`"
          class="w-8 h-8 shrink-0 overflow-hidden rounded-full hidden sm:block"
          image-class="w-full h-full object-cover"
        />
        <span class="hidden sm:inline text-sm font-medium text-slate-300 truncate max-w-30 lg:max-w-none">
          {{ authStore.user?.fullName }}
        </span>
        <button
          @click="handleLogout"
          class="hidden sm:inline-block rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-600 bg-slate-50 transition hover:bg-slate-100 hover:text-slate-900"
        >
          Выйти
        </button>
      </template>

      <template v-else>
        <button
          @click="openLogin"
          class="hidden sm:inline-block rounded-lg px-3 py-2 text-sm text-slate-300 font-medium transition cursor-pointer hover:bg-slate-200 hover:text-slate-900"
        >
          Войти
        </button>
        <button
          @click="openRegister"
          class="hidden sm:inline-block rounded-lg bg-red-700 px-4 py-2 text-sm font-medium text-white shadow-sm transition cursor-pointer hover:bg-red-600"
        >
          Регистрация
        </button>
      </template>

      <!-- Бургер (только < lg) -->
      <button
        @click="toggleMenu"
        class="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg text-slate-200 hover:bg-slate-700/50 transition"
        :aria-expanded="isMenuOpen"
        aria-controls="mobile-menu"
        aria-label="Меню"
      >
        <span :class="[isMenuOpen ? 'pi pi-times' : 'pi pi-bars', 'text-xl']" />
      </button>
    </div>
  </div>

  <div class="pt-16 sm:pt-24 lg:pt-24"></div>

  <Transition name="mobile-menu">
    <div
      v-if="isMenuOpen"
      id="mobile-menu"
      class="fixed inset-0 z-40 lg:hidden"
    >
      <div
        class="absolute inset-0 bg-black/50"
        @click="closeMenu"
      />

      <nav class="relative bg-slate-900 text-white shadow-xl pt-16 sm:pt-24 pb-6 px-4 max-h-[100dvh] overflow-y-auto">
        <ul class="flex flex-col gap-1">
          <li v-for="link in navLinks" :key="link.name">
            <router-link
              :to="{ name: link.name }"
              class="flex items-center gap-3 px-4 py-3 rounded-lg text-base font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition"
              active-class="!text-white bg-slate-800"
              @click="closeMenu"
            >
              <span :class="[link.icon, 'pi-fw']" />
              {{ link.label }}
            </router-link>
          </li>
        </ul>

        <div class="mt-4 pt-4 border-t border-slate-700">
          <template v-if="authStore.isAuthenticated">
            <div class="flex items-center gap-3 px-4 py-3">
              <Image
                :src="`${baseUrl}${(authStore.user?.img || 'avatar.jpg').replace(/^\//, '')}`"
                class="w-10 h-10 shrink-0 overflow-hidden rounded-full"
                image-class="w-full h-full object-cover"
              />
              <span class="text-sm font-medium text-slate-200 truncate min-w-0">
                {{ authStore.user?.fullName }}
              </span>
            </div>
            <button
              @click="handleLogout"
              class="w-full mt-2 rounded-lg border border-slate-600 px-4 py-3 text-sm font-medium text-slate-200 bg-slate-800 transition hover:bg-slate-700"
            >
              Выйти
            </button>
          </template>

          <template v-else>
            <button
              @click="openLogin"
              class="w-full rounded-lg px-4 py-3 text-base font-medium text-slate-200 hover:bg-slate-800 transition"
            >
              Войти
            </button>
            <button
              @click="openRegister"
              class="w-full mt-2 rounded-lg bg-red-700 px-4 py-3 text-base font-medium text-white shadow-sm transition hover:bg-red-600"
            >
              Регистрация
            </button>
          </template>
        </div>
      </nav>
    </div>
  </Transition>

  <RouterView />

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
.header {
  background: linear-gradient(to bottom, #013567 59%, #ffffff00 60%, #ffffff00 100%);
}

.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: opacity 0.2s ease;
}
.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
}
</style>
