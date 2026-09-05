<template>
  <LoginMenu />

  <h3>Runes:</h3>

  <div v-if="isShowError">
    <p>Error: {{ errorText }}</p>
  </div>
  <div v-else>
    <table>
      <!-- 
        TODO: replace html table with multiselect table lib
        * https://hc200ok.github.io/vue3-easy-data-table-doc/features/multiple-selecting.html
      -->

      <tr>
        <th>Name</th>
        <th>Shape</th>
        <th>Weapon Effect</th>
        <th>Shield Effect</th>
      </tr>
      <tr v-for="singleRune in runes" :key="singleRune.id">
        <td>
          <router-link
            :to="{
              name: 'RuneDetails',
              params: { runeId: singleRune.id },
            }"
          >
            {{ singleRune.name }}
          </router-link>
        </td>
        <td>{{ singleRune.runeShape }}</td>
        <td>{{ singleRune.weaponEffectText }}</td>
        <td>{{ singleRune.shieldEffectText }}</td>
      </tr>
    </table>

    <button
      class="btnCreateItem"
      v-if="isAuthenticated"
      type="button"
      v-on:click="navToCreateScreen"
    >
      +
    </button>
  </div>
</template>

<script setup lang="ts">
import LoginMenu from "@/features/login/LoginMenu.vue";
import { ref, onMounted } from "vue";
import type { RuneDto } from "@/DTOs/Rune";
import * as runesApi from "@/services/RunesApi";
import { useAuth } from "@/composables/useAuth";

import { useRouter } from "vue-router";

// Define reactive data
const runes = ref<RuneDto[]>();
const errorText = ref("");
const isShowError = ref(false);

const { isAuthenticated } = useAuth();

const nav = useRouter();

onMounted(async () => {
  loadRunes();
});

async function loadRunes() {
  try {
    const response = await runesApi.loadRuneListAsync();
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

function navToCreateScreen() {
  nav.push("/rune-create");
}
</script>
