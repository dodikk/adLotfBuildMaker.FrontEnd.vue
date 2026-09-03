<template>
  <LoginMenu />
  <h1>Create Rune:</h1>

  <form @submit.prevent="wrappedHandleSubmit">
    <table>
      <tr>
        <td><label for="name">Name:</label></td>
        <td>
          <input
            id="name"
            type="text"
            v-bind="registerFormField('name')"
            :readonly="!isAuthenticated"
          />
        </td>
      </tr>

      <tr>
        <td>
          <label for="runeShape">Shape</label>
        </td>
        <td>
          <select
            id="runeShape"
            v-bind="registerFormField('runeShape')"
            :readonly="!isAuthenticated"
            :disabled="!isAuthenticated"
          >
            <option value="strength_rune">Strength Rune</option>
            <option value="dexterity_rune">Dexterity Rune</option>
            <option value="radiance_rune">Radiance Rune</option>
            <option value="inferno_rune">Inferno Rune</option>
          </select>
        </td>
      </tr>

      <tr>
        <td>
          <label for="weaponEffectText">When socketed in <b>Weapon</b></label>
        </td>
        <td>
          <textarea
            id="weaponEffectText"
            placeholder="Does this and that"
            rows="3"
            cols="50"
            v-bind="registerFormField('weaponEffectText')"
            :readonly="!isAuthenticated"
          />
        </td>
      </tr>

      <tr>
        <td>
          <label for="shieldEffectText">When socketed in <b>Shield</b></label>
        </td>
        <td>
          <textarea
            id="shieldEffectText"
            placeholder="Does this and that"
            rows="3"
            cols="50"
            v-bind="registerFormField('shieldEffectText')"
            :readonly="!isAuthenticated"
          />
        </td>
      </tr>
    </table>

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
