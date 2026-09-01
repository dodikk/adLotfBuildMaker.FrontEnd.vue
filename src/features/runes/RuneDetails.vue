<template>
  <LoginMenu />
  <h1>Rune Details:</h1>

  <form @submit.prevent="wrappedHandleSubmit" v-if="!!loadedRuneDetails">
    <!-- <form v-if="!!loadedRuneDetails"> -->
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
            name="runeShape"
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

    <!-- <button type="button" v-if="isAuthenticated" v-on:click="wrappedOnSubmit"> -->
    <button type="submit" v-if="isAuthenticated">
      {{ formState.isSubmitting ? "Submitting..." : "Save" }}
    </button>

    <!--
      TODO: use proper CSS classes for styling
    -->
    <button
      type="button"
      v-if="isAuthenticated"
      style="background-color: red"
      v-on:click="deleteRuneAsync"
    >
      Delete
    </button>
  </form>
</template>

<script setup lang="ts">
import LoginMenu from "@/features/login/LoginMenu.vue";
import axios from "axios";

import { useAuth } from "@/composables/useAuth";
import { ref, onMounted } from "vue";
import type { RuneDto } from "@/DTOs/Rune";

import { useRoute } from "vue-router";

import { useForm } from "@vuehookform/core";
import { z } from "zod";

import { useToast } from "vue-toast-notification";

const { isAuthenticated, user } = useAuth();
const route = useRoute();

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
  watch,
  formState,
  setValue: setFormValue,
} = useForm({
  schema,
  mode: "onChange", // Validate when fields lose focus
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

//
// TODO: 1. extract axios logic to apiService class
// TOOD: 2. add local caching sith "pinia" stores
//
const DEV_API_HOST = "http://localhost:5082";
const API_HOST = import.meta.env.VITE_API_BASE_URL || DEV_API_HOST;

async function loadRunes() {
  try {
    const response = await axios.get(
      `${API_HOST}/api/v1/runes/${route.params.runeId}`,
    );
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

const editedFormValues = watch([
  "name",
  "runeShape",
  "weaponEffectText",
  "shieldEffectText",
]);
async function wrappedOnSubmit() {
  await onSubmit({
    //
    // TODO: remove casts and go back to handleSubmit()
    //
    name: editedFormValues.value.name || "",
    runeShape: editedFormValues.value.runeShape || "",
    weaponEffectText: editedFormValues.value.weaponEffectText || "",
    shieldEffectText: editedFormValues.value.shieldEffectText || "",
  });
}

const wrappedHandleSubmit = (event) => {
  console.log("RuneDetails.wrappedHandleSubmit: ", handleSubmit);
  console.log("Event:", event); // Check if event is defined
  console.log("Default prevented?", event.defaultPrevented); // Should be true

  try {
    console.log("[BEGIN] RuneDetails.handleSubmit()");
    const tmpResult = handleSubmit(/*onValid:*/ onSubmit, (errors) => {
      console.log("form validation error: ", errors);
    });
    tmpResult(event);
    console.log("[END] RuneDetails.handleSubmit() ", tmpResult);
  } catch (errSubmit) {
    console.log("RuneDetails.handleSubmit error: ", errSubmit);
  }
};

const onSubmit = async (data: z.infer<typeof schema>) => {
  console.log("RuneDetails.onSubmit()", data);

  //
  // TODO: apply axios interceptor and token refreshing
  // https://axios.rest/pages/advanced/authentication
  //
  const runesApi = axios.create({
    baseURL: `${API_HOST}`,
    headers: {
      Authorization: `Bearer ${user.value?.access_token}`,
    },
  });

  const response = await runesApi.put(
    `${API_HOST}/api/v1/runes/${route.params.runeId}`,
    data,
  );

  if (response.status !== 204) {
    toast.error(response.statusText);
    return;
  }

  toast.success("Saved");
};

async function deleteRuneAsync() {
  console.log("RuneDetails.onDelete()");

  //
  // TODO: apply axios interceptor and token refreshing
  // https://axios.rest/pages/advanced/authentication
  //
  const runesApi = axios.create({
    baseURL: `${API_HOST}`,
    headers: {
      Authorization: `Bearer ${user.value?.access_token}`,
    },
  });

  const response = await runesApi.delete(
    `${API_HOST}/api/v1/runes/${route.params.runeId}`,
  );

  if (response.status !== 204) {
    toast.error(response.statusText);
    return;
  }

  toast.success("Deleted");
}
</script>
