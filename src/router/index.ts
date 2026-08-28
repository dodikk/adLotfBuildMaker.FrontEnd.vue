import Home from "@/features/home/Home.vue";
import RuneListView from "@/features/runes/RuneList.vue";
import RuneDetailsView from "@/features/runes/RuneDetails.vue";
import { createMemoryHistory, createRouter } from "vue-router";

export const router = createRouter({
  history: createMemoryHistory(),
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
    },
  ],
});
