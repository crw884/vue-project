<script setup>
import { ref } from "vue";
import InputText from "primevue/inputtext";
import Textarea from "primevue/textarea";
import Message from "primevue/message";
import Button from "primevue/button";
import { groupsApi } from "@/api/groups";
import router from "@/router/index.js";
import { useAuthStore } from "@/stores/auth.js";

const authStore = useAuthStore();

const emit = defineEmits(["created"]);

const form = ref({ name: "", description: "", user_id: authStore.user.id});
const loading = ref(false);
const error = ref("");

const submit = async () => {
  if (!form.value.name.trim()) {
    error.value = "Введите название";
    return;
  }

  loading.value = true;
  error.value = "";

  try {
    const group = await groupsApi.create(form.value);
    emit("created", group);
    form.value = { name: "", description: "", user_id: authStore.user.id };
  } catch (e) {
    error.value = e.message;
  } finally {
    loading.value = false;
    router.push({ name: "groups" });
  }
};
</script>

<template>
  <div class="flex items-start sm:items-center justify-center p-4 sm:p-6 md:p-8">
    <form
      @submit.prevent="submit"
      class="flex flex-col gap-4 sm:gap-5 w-full max-w-sm sm:max-w-md md:max-w-lg"
    >
      <InputText
        v-model="form.name"
        placeholder="Название группы"
        class="w-full text-base sm:text-sm"
        :invalid="!!error && !form.name.trim()"
      />

      <Textarea
        v-model="form.description"
        rows="3"
        placeholder="Описание"
        autoResize
        class="w-full text-base sm:text-sm"
      />

      <Message v-if="error" severity="error" :closable="false" class="text-sm sm:text-base">
        {{ error }}
      </Message>

      <Button
        type="submit"
        label="Создать"
        icon="pi pi-plus"
        :loading="loading"
        :disabled="!form.name.trim() || loading"
        class="w-full sm:w-2/5 sm:self-end py-3 sm:py-2"
      />
    </form>
  </div>
</template>
