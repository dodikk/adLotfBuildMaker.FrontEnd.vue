<template>
  <LoginMenu />
  <h1>Rune Details:</h1>

  <table>
    <tr>
      <th></th>
      <th></th>
    </tr>

    <tr>
      <td>Name:</td>
      <td>{{ loadedRuneDetails?.name }}</td>
    </tr>

    <tr>
      <td>Shape:</td>
      <td>{{ loadedRuneDetails?.runeShape }}</td>
    </tr>

    <tr>
      <td>When socketed in <b>Weapon</b>:</td>
      <td>{{ loadedRuneDetails?.weaponEffectText }}</td>
    </tr>

    <tr>
      <td>When socketed in <b>Shield</b>:</td>
      <td>{{ loadedRuneDetails?.shieldEffectText }}</td>
    </tr>
  </table>
</template>

<script setup lang="ts">
import LoginMenu from "@/features/login/LoginMenu.vue";
import axios from "axios";
import { ref, onMounted } from "vue";
import type { RuneDto } from "@/DTOs/Rune";

import { useRoute } from "vue-router";

import { useForm } from "@vuehookform/core";
import { z } from "zod";

const route = useRoute();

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
  //
  // TODO: 1. extract axios logic to apiService class
  // TOOD: 2. add local caching sith "pinia" stores
  //
  const DEV_API_HOST = "http://localhost:5082";
  const API_HOST = import.meta.env.VITE_API_BASE_URL || DEV_API_HOST;

  try {
    const response = await axios.get(
      `${API_HOST}/api/v1/runes/${route.params.runeId}`,
    );
    if (response.status == 200) {
      loadedRuneDetails.value = response.data;
      errorText.value = "";
      isShowError.value = false;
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
</script>
