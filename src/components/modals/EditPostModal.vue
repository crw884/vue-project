<script setup>
import { ref, watch } from "vue";
import BaseModal from "./BaseModal.vue";
import VInput from "../form/VInput.vue";
import { postsApi } from "@/api/posts";
import { getImageUrlError } from "@/utils/imgValidator";

const props = defineProps({
  isOpen: { type: Boolean, default: false },
  post: { type: Object, default: null },
});
const emit = defineEmits(["close", "updated"]);

const text = ref("");
const img = ref("");
const error = ref("");
const imgError = ref("");
const isLoading = ref(false);

watch(
  () => [props.isOpen, props.post],
  ([open, post]) => {
    if (open && post) {
      text.value = post.text ?? "";
      img.value = post.img ?? "";
      error.value = "";
      imgError.value = "";
    }
  },
  { immediate: true }
);

watch(img, (val) => {
  imgError.value = getImageUrlError(val);
});

const handleClose = () => {
  error.value = "";
  imgError.value = "";
  emit("close");
};

const onSubmit = async () => {
  imgError.value = getImageUrlError(img.value);
  if (imgError.value) return;

  isLoading.value = true;
  error.value = "";
  try {
    const updated = await postsApi.update(props.post.id, {
      text: text.value,
      img: img.value || null,
    });
    emit("updated", updated);
    handleClose();
  } catch (err) {
    error.value = err.message;
  } finally {
    isLoading.value = false;
  }
};
</script>

<template>
  <BaseModal :isOpen="isOpen" @close="handleClose">
    <div class="mb-6 text-center">
      <h2 class="text-2xl font-bold text-slate-800">Редактировать пост</h2>
      <p class="mt-1 text-sm text-slate-500">
        Измените текст или ссылку на изображение
      </p>
    </div>

    <form @submit.prevent="onSubmit" class="space-y-4">
      <div class="flex flex-col gap-1">
        <label class="text-sm font-medium text-slate-700">Текст</label>
        <textarea
          v-model="text"
          rows="4"
          placeholder="Текст поста"
          class="w-full resize-y rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 shadow-sm outline-none transition focus:border-red-400 focus:ring-2 focus:ring-red-100"
        />
      </div>

      <div>
        <v-input
          labelText="Ссылка на изображение"
          v-model="img"
          type="url"
          placeholder="https://example.com/image.png"
        />
        <p v-if="imgError" class="mt-1 text-sm text-red-600">
          {{ imgError }}
        </p>
      </div>

      <p v-if="img">Предпросмотр</p>
      <div v-if="img && !imgError" class="overflow-hidden rounded-xl border border-slate-200">
        <img :src="img" alt="Предпросмотр" class="w-full h-40 object-cover" />
      </div>

      <div v-if="error" class="rounded-lg bg-red-50 p-3 text-sm text-red-600">
        {{ error }}
      </div>

      <button
        type="submit"
        :disabled="isLoading || !!imgError"
        class="w-full rounded-xl bg-red-500 py-3 font-semibold text-white shadow-sm transition cursor-pointer hover:bg-red-400 disabled:cursor-not-allowed disabled:bg-red-400"
      >
        {{ isLoading ? "Сохранение..." : "Сохранить изменения" }}
      </button>
    </form>
  </BaseModal>
</template>
