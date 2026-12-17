<script setup>
import { ref, watch } from "vue";
import { useConfirm } from "primevue/useconfirm";
import BaseModal from "./BaseModal.vue";
import VInput from "../form/VInput.vue";
import { groupsApi } from "@/api/groups";

const props = defineProps({
  isOpen: Boolean,
  group: { type: Object, default: null },
});
const emit = defineEmits(["close", "updated", "deleted"]);

const confirm = useConfirm();

const name = ref("");
const description = ref("");
const isPrivate = ref(false);
const image = ref("");
const error = ref("");
const isLoading = ref(false);

watch(
  () => [props.isOpen, props.group],
  ([open, group]) => {
    if (open && group) {
      name.value = group.name ?? "";
      description.value = group.description ?? "";
      isPrivate.value = Boolean(group.isPrivate);
      image.value = group.image ?? "";
      error.value = "";
    }
  },
  { immediate: true }
);

const handleClose = () => {
  error.value = "";
  emit("close");
};

const onSubmit = async () => {
  isLoading.value = true;
  error.value = "";
  try {
    const updated = await groupsApi.update(props.group.id, {
      name: name.value,
      description: description.value,
      is_private: isPrivate.value,
      img: image.value,
    });
    emit("updated", updated);
    handleClose();
  } catch (err) {
    error.value = err.message;
  } finally {
    isLoading.value = false;
  }
};

const handleDelete = () => {
  confirm.require({
    message: `Удалить группу «${props.group?.name}»?`,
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
        await groupsApi.delete(props.group.id);
        emit("deleted");
        handleClose();
      } catch (e) {
        console.error("Ошибка удаления группы:", e.message);
        error.value = "Не удалось удалить группу";
      }
    },
  });
};
</script>

<template>
  <BaseModal :isOpen="isOpen" @close="handleClose">
    <div class="mb-6 text-center">
      <h2 class="text-2xl font-bold text-slate-800">Редактировать группу</h2>
    </div>

    <form @submit.prevent="onSubmit" class="space-y-4">
      <v-input
        labelText="Название"
        v-model="name"
        type="text"
        placeholder="Название группы"
        required
      />
      <v-input
        labelText="Описание"
        v-model="description"
        type="text"
        placeholder="Описание группы"
      />

      <v-input
        labelText="Ссылка на картинку"
        v-model="image"
        type="url"
        placeholder="https://example.com/image.jpg"
      />

      <div v-if="image" class="mt-2">
        <img
          :src="image"
          alt="Предпросмотр"
          class="h-32 w-full rounded-xl object-cover border border-slate-200"
          @error="(e) => (e.target.style.display = 'none')"
        />
      </div>

      <label class="flex items-center gap-2 cursor-pointer select-none">
        <input
          type="checkbox"
          v-model="isPrivate"
          class="h-4 w-4 rounded border-slate-300 text-red-500 focus:ring-red-400"
        />
        <span class="text-sm font-medium text-slate-700">Приватная группа</span>
      </label>

      <div v-if="error" class="rounded-lg bg-red-50 p-3 text-sm text-red-600">
        {{ error }}
      </div>

      <button
        type="submit"
        :disabled="isLoading"
        class="w-full rounded-xl bg-red-500 py-3 font-semibold text-white shadow-sm transition cursor-pointer hover:bg-red-400 disabled:cursor-not-allowed disabled:bg-red-400"
      >
        {{ isLoading ? "Сохранение..." : "Сохранить изменения" }}
      </button>
    </form>

    <div class="mt-4 border-t border-slate-200 pt-4">
      <button
        type="button"
        @click="handleDelete"
        class="w-full rounded-xl border border-red-200 bg-red-50 py-3 font-semibold text-red-600 transition cursor-pointer hover:bg-red-100"
      >
        Удалить группу
      </button>
    </div>
  </BaseModal>
</template>
