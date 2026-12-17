<script setup>
import { ref, computed } from "vue";
import { useRoute } from "vue-router";
import InputText from "primevue/inputtext";
import Textarea from "primevue/textarea";
import Message from "primevue/message";
import Button from "primevue/button";
import { postsApi } from "@/api/posts";
import router from "@/router/index.js";
import { getImageUrlError } from "@/utils/imgValidator";

const route = useRoute();
const emit = defineEmits(["created"]);

const form = ref({
  text: "",
  img: "",
});

const loading = ref(false);
const error = ref("");

const imgError = computed(() => getImageUrlError(form.value.img));

const isFormValid = computed(() => {
  return !!form.value.text.trim() && !imgError.value;
});

const submit = async () => {
  if (!form.value.text.trim()) {
    error.value = "Введите текст поста";
    return;
  }

  if (imgError.value) {
    error.value = imgError.value;
    return;
  }

  loading.value = true;
  error.value = "";

  try {
    const post = await postsApi.create({
      ...form.value,
      user_id: route.query.user_id ? Number(route.query.user_id) : null,
      group_id: route.params.id ? Number(route.params.id) : null,
      created_at: new Date().toISOString(),
      rating: 0
    });
    emit("created", post);
    form.value = { text: "", img: "" };
  } catch (e) {
    error.value = e.message;
  } finally {
    loading.value = false;
    router.push({ name: "posts", params: { id: route.params.id }});
  }
};
</script>

<template>
  <div class="flex justify-center p-4">
    <form @submit.prevent="submit" class="flex flex-col gap-4 w-full max-w-md">
      <Textarea
        v-model="form.text"
        rows="4"
        placeholder="Текст поста"
        autoResize
        :invalid="!!error && !form.text.trim()"
      />

      <div class="flex flex-col gap-1">
        <InputText
          v-model="form.img"
          placeholder="Ссылка на изображение (URL)"
          :invalid="!!imgError"
        />
        <Message v-if="imgError" severity="error" :closable="false" variant="simple">
          {{ imgError }}
        </Message>
      </div>

      <Message v-if="error" severity="error" :closable="false">
        {{ error }}
      </Message>

      <Button
        type="submit"
        label="Создать"
        icon="pi pi-plus"
        :loading="loading"
        :disabled="!isFormValid"
      />
    </form>
  </div>
</template>
