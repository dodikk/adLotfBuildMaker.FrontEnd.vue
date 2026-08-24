<template>
  <h1>You did it!</h1>
  <p>
    Visit
    <a href="https://vuejs.org/" target="_blank" rel="noopener">vuejs.org</a> to
    read the documentation
  </p>

  <div v-if="isShowError">
    <p>Error: {{ errorText }}</p>
  </div>
  <div v-else>
    <p>Runes:</p>

    <table>
      <tr>
        <th>Name</th>
        <th>Shape</th>
        <th>Weapon Effect</th>
        <th>Shield Effect</th>
      </tr>
      <tr v-for="singleRune in runes" :key="singleRune.id">
        <td>{{ singleRune.name }}</td>
        <td>{{ singleRune.runeShape }}</td>
        <td>{{ singleRune.weaponEffectText }}</td>
        <td>{{ singleRune.shieldEffectText }}</td>
      </tr>
    </table>
  </div>
</template>

<script setup lang="ts">
import axios from "axios";
import { ref, onMounted } from "vue";
import type { RuneDto } from "./DTOs/Rune";

// Define reactive data
const runes = ref<RuneDto[]>();
const errorText = ref("");
const isShowError = ref(false);

// Load runes on mount
onMounted(() => {
  loadRunes();
});

async function loadRunes() {
  const DEV_API_HOST = "http://localhost:5082";
  const API_HOST = import.meta.env.VITE_API_BASE_URL || DEV_API_HOST;

  try {
    const response = await axios.get(`${API_HOST}/api/v1/runes`);
    if (response.status == 200) {
      runes.value = response.data;
      errorText.value = "";
      isShowError.value = false;
    } else {
      runes.value = [];
      errorText.value = response.statusText;
      isShowError.value = true;
    }
  } catch (e) {
    runes.value = [];
    errorText.value = (e as Error).message;
    isShowError.value = true;
  }
}
</script>
