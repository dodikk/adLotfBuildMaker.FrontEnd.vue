import Home from "@/features/home/Home.vue";

import RuneListView from "@/features/runes/RuneList.vue";
import RuneDetailsView from "@/features/runes/RuneDetails.vue";
import CreateRuneView from "@/features/runes/CreateRune.vue";
import { createWebHistory, createRouter } from "vue-router";

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      name: "home",
      component: Home,
    },
    {
      path: "/rune-list",
      name: "RuneList",
      component: RuneListView,
    },
    {
      path: "/rune-details/:runeId",
      name: "RuneDetails",
      component: RuneDetailsView,
      props: true,
    },
    {
      path: "/rune-create",
      name: "RuneCreate",
      component: CreateRuneView,
    },
  ],
});
