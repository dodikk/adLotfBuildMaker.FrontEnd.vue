<template>
  <LoginMenu />

  <h1>Welcome to LotF build maker wiki</h1>
  <p><router-link :to="{ name: 'RuneList' }"> Runes </router-link></p>
</template>

<script setup lang="ts">
import LoginMenu from "@/features/login/LoginMenu.vue";
</script>
