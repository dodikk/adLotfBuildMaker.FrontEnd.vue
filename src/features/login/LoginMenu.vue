<template>
  <div v-if="isAuthenticated">
    <p>Signed in as {{ user?.profile?.name }}</p>
    <p>Email: {{ user?.profile?.email }}</p>
    <button @click="signOut">Sign out</button>
  </div>
  <div v-else>
    <button @click="signIn">Login</button>
  </div>
</template>

<script setup lang="ts">
import { initAuth, useAuth } from "@/composables/useAuth";
import { onMounted } from "vue";

const {
  //   isLoading: isAuthLoading,
  isAuthenticated,
  user,
  signIn,
  signOut,
} = useAuth();

onMounted(async () => {
  initAuth();
});
</script>
