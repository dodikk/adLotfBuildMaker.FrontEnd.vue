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
    <ul>
      <li v-for="singleRune in runes">
        {{ singleRune.Name }}
      </li>
    </ul>
  </div>
</template>

<style scoped></style>

<script setup lang="ts">
import axios from "axios";
import { defineComponent } from "vue";
import { type RuneDto } from "./DTOs/Rune";

const API_HOST = import.meta.env.VITE_API_BASE_URL;

defineComponent({
  name: "App",
  data: () => {
    return {
      runes: [] as RuneDto[],
      errorText: "",
      isShowError: false,
    };
  },
  methods: {
    async loadRunes() {
      // TODO: extract API to a dedicated layer

      try {
        const response = await axios.get(`${API_HOST}/api/v1/runes`);

        if (response.status == 200) {
          this.runes = response.data;
          this.errorText = "";
          this.isShowError = false;
        } else {
          this.runes = [];
          this.errorText = response.statusText;
          this.isShowError = true;
        }
      } catch (e) {
        this.runes = [];
        this.errorText = (e as Error).message;
        this.isShowError = true;
      }
    },
  },
  mounted() {
    this.loadRunes();
  },
});
</script>
