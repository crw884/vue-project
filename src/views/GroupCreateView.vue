<script setup>
import { ref } from "vue";
import InputText from "primevue/inputtext";
import Textarea from "primevue/textarea";
import ToggleSwitch from "primevue/toggleswitch";
import Message from "primevue/message";
import Button from "primevue/button";
import { groupsApi } from "@/api/groups";
import router from "@/router/index.js";
import { useAuthStore } from "@/stores/auth.js";

const authStore = useAuthStore();

const emit = defineEmits(["created"]);

const form = ref({ name: "", description: "", is_private: false, user_id: authStore.user.id});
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
    form.value = { name: "", description: "", is_private: false };
  } catch (e) {
    error.value = e.message;
  } finally {
    loading.value = false;
    router.push({ name: "groups" });
  }
};
</script>

<template>
  <div class="flex items-center justify-center p-4">
    <form @submit.prevent="submit" class="flex flex-col gap-4 w-full max-w-md">
      <InputText
        v-model="form.name"
        placeholder="Название группы"
        :invalid="!!error && !form.name.trim()"
      />

      <Textarea
        v-model="form.description"
        rows="3"
        placeholder="Описание"
        autoResize
      />

      <div class="flex items-center gap-2">
        <ToggleSwitch v-model="form.is_private" inputId="private" />
        <label for="private" class="cursor-pointer">Приватная группа</label>
      </div>

      <Message v-if="error" severity="error" :closable="false">
        {{ error }}
      </Message>

      <Button
        type="submit"
        label="Создать"
        icon="pi pi-plus"
        :loading="loading"
        :disabled="!form.name.trim() || loading"
      />
    </form>
  </div>
</template>
