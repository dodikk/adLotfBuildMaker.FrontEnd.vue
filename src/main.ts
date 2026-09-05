import { createApp } from "vue";
import { createPinia } from "pinia";
import ToastPlugin from "vue-toast-notification";

import App from "./App.vue";
import { router } from "./router";

// global styles
import "./assets/main.css";

import Vue3EasyDataTable from "vue3-easy-data-table";
import "vue3-easy-data-table/dist/style.css";

const app = createApp(App);

app.use(createPinia());
app.use(router);
app.use(ToastPlugin);
app.component("EasyDataTable", Vue3EasyDataTable);

app.mount("#app");
