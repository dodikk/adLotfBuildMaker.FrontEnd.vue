<template>
  <LoginMenu />

  <h3>Runes:</h3>

  <div v-if="isShowError">
    <p>Error: {{ errorText }}</p>
  </div>
  <div v-else>
    <EasyDataTable
      v-model:items-selected="itemsSelected"
      :items="runes"
      :headers
      @click-row="showRuneDetails"
      alternating
      border-cell
      hide-footer="false"
    >
      <template #item-name="{ name, id }">
        <router-link
          :to="{
            name: 'RuneDetails',
            params: { runeId: id },
          }"
        >
          {{ name }}
        </router-link>
      </template>
    </EasyDataTable>

    <table class="invisibleTable">
      <tr>
        <td>
          <button
            class="btnCreateItem"
            v-if="isAuthenticated"
            type="button"
            v-on:click="navToCreateScreen"
          >
            +
          </button>
        </td>

        <td>
          <button
            class="btnDelete"
            v-if="isAuthenticated && !!itemsSelected.length"
            type="button"
            v-on:click="onDeleteMultipleClicked"
          >
            Delete Selected Items
          </button>
        </td>
      </tr>
    </table>
  </div>
</template>

<script setup lang="ts">
import LoginMenu from "@/features/login/LoginMenu.vue";
import { ref, onMounted } from "vue";
import type { RuneDto } from "@/DTOs/Rune";
import * as runesApi from "@/services/RunesApi";
import { useAuth } from "@/composables/useAuth";

import { useRouter } from "vue-router";
import type { Item, Header, ClickRowArgument } from "vue3-easy-data-table";

// Define reactive data
const itemsSelected = ref<Item[]>([]);
const runeItems = ref<Item[]>([]);

const headers = ref<Header[]>([
  { text: "Name", value: "name", sortable: true },
  { text: "Shape", value: "runeShape", sortable: true },
  { text: "Weapon Effect", value: "weaponEffectText", sortable: true },
  { text: "Shield Effect", value: "shieldEffectText", sortable: true },
]);

const runes = ref<RuneDto[]>([]);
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
      runeItems.value = response.data;
      errorText.value = "";
      isShowError.value = false;
    } else {
      runes.value = [];
      runeItems.value = [];
      errorText.value = response.statusText;
      isShowError.value = true;
    }
  } catch (e) {
    runes.value = [];
    runeItems.value = [];
    errorText.value = (e as Error).message;
    isShowError.value = true;
  }
}

function navToCreateScreen() {
  nav.push("/rune-create");
}

function onDeleteMultipleClicked() {
  console.log("onDeleteMultipleClicked()");
}

const showRuneDetails = (item: ClickRowArgument) => {
  console.log("showRuneDetails", item);

  nav.push({
    name: "RuneDetails",
    params: { runeId: item.id },
  });
};
</script>
