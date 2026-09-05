<template>
  <LoginMenu />
  <h1>Rune Details:</h1>

  <form @submit.prevent="wrappedHandleSubmit" v-if="!!loadedRuneDetails">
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
            <!-- 
              TODO: 1. maybe better dropdown with search
                    https://vue-multiselect.js.org/
              TODO: 2. maybe extract similar dropdowns to a custom local component
            -->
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

    <button
      type="submit"
      v-if="isAuthenticated"
      class="btnSubmit"
      :disabled="!formState.canSubmit"
    >
      {{ formState.isSubmitting ? "Submitting..." : "Save" }}
    </button>

    <!--
      TODO: use proper CSS classes for styling
    -->
    <button
      class="btnDelete"
      type="button"
      v-if="isAuthenticated"
      v-on:click="deleteRuneAsync"
    >
      Delete
    </button>
  </form>
</template>

<script setup lang="ts">
import LoginMenu from "@/features/login/LoginMenu.vue";

import { useAuth } from "@/composables/useAuth";
import { ref, onMounted } from "vue";
import type { PutRuneDto, RuneDto } from "@/DTOs/Rune";

import { useRoute, useRouter } from "vue-router";

import { useForm } from "@vuehookform/core";
import { z } from "zod";

import { useToast } from "vue-toast-notification";

import * as runesApi from "@/services/RunesApi";

const { isAuthenticated } = useAuth();
const route = useRoute();
const nav = useRouter();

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
  setValue: setFormValue,
} = useForm({
  schema,
  mode: "onBlur", // Validate when fields lose focus
});

const toast = useToast();

// Define reactive data
const loadedRuneDetails = ref<RuneDto>();
const errorText = ref("");
const isShowError = ref(false);

defineProps({
  runeId: String,
});

onMounted(async () => {
  loadRunes();
});

async function loadRunes() {
  try {
    const response = await runesApi.loadSingleRuneAsync(route.params.runeId);
    if (response.status == 200) {
      loadedRuneDetails.value = response.data;
      errorText.value = "";
      isShowError.value = false;

      setFormValue("name", response.data.name);
      setFormValue("runeShape", response.data.runeShape);
      setFormValue("weaponEffectText", response.data.weaponEffectText);
      setFormValue("shieldEffectText", response.data.shieldEffectText);
    } else {
      loadedRuneDetails.value = undefined;
      errorText.value = response.statusText;
      isShowError.value = true;
    }
  } catch (e) {
    loadedRuneDetails.value = undefined;
    errorText.value = (e as Error).message;
    isShowError.value = true;
  }
}

const wrappedHandleSubmit = (event: Event) => {
  const fDoSubmit = handleSubmit(onSubmit);
  fDoSubmit(event);
};

const onSubmit = async (data: z.infer<typeof schema>) => {
  const response = await runesApi.putRuneAsync(route.params.runeId, {
    ...data,
  } as PutRuneDto);

  if (response?.status !== 204) {
    toast.error(response?.statusText || "unknown error");
    return;
  }

  toast.success("Saved");
};

async function deleteRuneAsync() {
  const response = await runesApi.deleteRuneAsync(route.params.runeId);

  if (response?.status !== 204) {
    toast.error(response?.statusText || "unknown error");
    return;
  }

  toast.success("Deleted");
  nav.go(-1);
}
</script>
