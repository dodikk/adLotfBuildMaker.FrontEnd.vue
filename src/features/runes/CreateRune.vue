<template>
  <LoginMenu />
  <h1>Create Rune:</h1>

  <form @submit.prevent="wrappedHandleSubmit">
    <EditRuneFields :isAuthenticated :registerFormField />

    <br />

    <!--
        Not part of the model so not registered via 
        v-bind="registerFormField()
    -->
    <input
      type="checkbox"
      id="flagShouldAddAnother"
      v-model="shouldAddAnother"
    />
    <label for="flagShouldAddAnother">Add another</label>

    <br />

    <button
      type="submit"
      v-if="isAuthenticated"
      class="btnSubmit"
      :disabled="!formState.canSubmit"
    >
      {{ formState.isSubmitting ? "Submitting..." : "Create" }}
    </button>
  </form>
</template>

<script setup lang="ts">
import LoginMenu from "@/features/login/LoginMenu.vue";

import { useAuth } from "@/composables/useAuth";
import type { PostRuneDto } from "@/DTOs/Rune";

import { useForm } from "@vuehookform/core";
import { z } from "zod";
import { useRouter } from "vue-router";

import { useToast } from "vue-toast-notification";

import * as runesApi from "@/services/RunesApi";
import { ref } from "vue";
import EditRuneFields from "@/features/runes/components/EditRuneFields.vue";

const { isAuthenticated } = useAuth();
const nav = useRouter();

const shouldAddAnother = ref(false);

const schema = z.object({
  name: z.string(),
  weaponEffectText: z.string(),
  shieldEffectText: z.string(),
  runeShape: z.string(),
  // runeShape: z.enum([
  //   "strength_rune",
  //   "dexterity_rune",
  //   "radiance_rune",
  //   "inferno_rune",
  // ]),
});
const {
  register: registerFormField,
  handleSubmit,
  formState,
} = useForm({
  schema,
  mode: "onChange",
});

const toast = useToast();

const wrappedHandleSubmit = (event: Event) => {
  const fDoSubmit = handleSubmit(onSubmit);
  fDoSubmit(event);
};

const onSubmit = async (data: z.infer<typeof schema>) => {
  const response = await runesApi.postRuneAsync({
    ...data,
  } as PostRuneDto);

  if (response?.status !== 201) {
    toast.error(response?.statusText || "unknown error");
    return;
  }

  toast.success("Created");

  if (!shouldAddAnother.value) {
    nav.replace("/rune-list");
  }
};
</script>
