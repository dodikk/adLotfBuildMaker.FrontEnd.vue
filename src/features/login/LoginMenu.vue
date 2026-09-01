<template>
  <div class="loginContainer">
    <!-- 
      TODO: maybe use <router-link> instead
    -->
    <a href="/">Home</a>

    <div v-if="isAuthenticated">
      <p>Signed in as {{ user?.profile?.name }}</p>
      <p>Email: {{ user?.profile?.email }}</p>
      <button class="btnDelete" @click="signOut">Sign out</button>
    </div>
    <div v-else>
      <button class="btnSubmit" @click="signIn">Login</button>
    </div>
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

<style lang="css" scoped>
.loginContainer {
  background-color: #f2f2f2;
  width: 98%;
  padding: 10px;
}
</style>
