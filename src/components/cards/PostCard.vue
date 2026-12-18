<script setup>
import { computed, ref } from "vue";
import { Image } from "primevue";
import Button from "primevue/button";
import Menu from "primevue/menu";
import { timeAgo } from "@/utils/timeAgo";
import { useAuthStore } from "@/stores/auth";
import { useConfirm } from "primevue/useconfirm";
import { postsApi } from "@/api/posts";
import EditPostModal from "@/components/modals/EditPostModal.vue";

const props = defineProps({
  post: Object,
});
const emit = defineEmits(["updated", "deleted"]);

const authStore = useAuthStore();
const confirm = useConfirm();
const isEditModalOpen = ref(false);
const menu = ref(null);

const isOwner = computed(() => {
  const userId = authStore.user?.id;
  return (
    userId != null &&
    props.post.user.id != null &&
    Number(userId) === Number(props.post.user.id)
  );
});

const menuItems = computed(() => [
  {
    label: "Редактировать",
    icon: "pi pi-pencil",
    command: () => {
      isEditModalOpen.value = true;
    },
  },
  {
    label: "Удалить",
    icon: "pi pi-trash",
    command: () => handleDelete(),
  },
]);

const toggleMenu = (event) => {
  menu.value.toggle(event);
};

const handleUpdated = (updated) => {
  emit("updated", updated);
};

const handleDelete = () => {
  confirm.require({
    message: "Удалить этот пост?",
    header: "Подтверждение удаления",
    icon: "pi pi-exclamation-triangle",
    rejectProps: {
      label: "Отмена",
      severity: "secondary",
      outlined: true,
    },
    acceptProps: {
      label: "Удалить",
      severity: "danger",
    },
    accept: async () => {
      try {
        await postsApi.delete(props.post.id);
        emit("deleted", props.post.id);
      } catch (e) {
        console.error("Ошибка удаления поста:", e.message);
      }
    },
  });
};

const isExpanded = ref(false);
const TRUNCATE_LENGTH = 150;

const isLongText = computed(() => (props.post.text?.length ?? 0) > TRUNCATE_LENGTH);

const displayedText = computed(() => {
  const text = props.post.text ?? "";
  if (isExpanded.value || !isLongText.value) return text;
  return text.slice(0, TRUNCATE_LENGTH).trimEnd() + "…";
});
</script>

<template>
  <article
    class="relative w-full max-w-xl mx-auto flex flex-col gap-2.5 sm:gap-3 rounded-xl sm:rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 shadow-sm"
  >
    <div v-if="isOwner" class="absolute right-1.5 top-1.5 sm:right-2 sm:top-2">
      <Button
        icon="pi pi-ellipsis-h"
        rounded
        text
        severity="secondary"
        size="small"
        aria-label="Действия с постом"
        aria-haspopup="true"
        aria-controls="post-menu"
        @click="toggleMenu"
      />
      <Menu ref="menu" id="post-menu" :model="menuItems" popup />
    </div>

    <header class="flex items-center gap-2.5 sm:gap-3 pr-8 sm:pr-10 min-w-0">
      <Image
        v-if="post.group.img"
        :src="post.group.img"
        class="w-8 h-8 sm:w-10 sm:h-10 shrink-0 overflow-hidden rounded-full"
        image-class="w-full h-full object-cover"
      />
      <RouterLink
        :to="{ name: 'posts', params: { id: post.group.id } }"
        class="text-sm font-semibold text-slate-800 truncate hover:underline min-w-0"
      >
        {{ post.group.name }}
      </RouterLink>
    </header>

    <p
      v-if="post.text"
      class="text-sm sm:text-base text-slate-700 leading-relaxed break-words whitespace-pre-line"
    >
      {{ displayedText }}
      <span
        v-if="isLongText && !isExpanded"
        role="button"
        tabindex="0"
        class="inline text-blue-600 hover:underline cursor-pointer"
        @click="isExpanded = true"
        @keydown.enter="isExpanded = true"
      >
        читать далее
      </span>
    </p>

    <Image
      v-if="post.img"
      :src="post.img"
      alt=""
      class="w-full overflow-hidden rounded-lg sm:rounded-xl"
      image-class="w-full h-auto object-cover"
      preview
    />

    <footer class="flex flex-row justify-between items-center gap-2 text-xs sm:text-sm">
      <span class="font-light text-slate-700 opacity-50 truncate min-w-0">
        {{ post.user.fullName }}
      </span>
      <span class="font-medium text-slate-700 shrink-0">
        {{ timeAgo(post.created_at) }}
      </span>
    </footer>

    <EditPostModal
      :isOpen="isEditModalOpen"
      :post="post"
      @close="isEditModalOpen = false"
      @updated="handleUpdated"
    />
  </article>
</template>
