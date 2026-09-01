import { createApp } from "vue";
import { createPinia } from "pinia";
import ToastPlugin from "vue-toast-notification";

import App from "./App.vue";
import { router } from "./router";

// global styles
import "./assets/main.css";

const app = createApp(App);

app.use(createPinia());
app.use(router);
app.use(ToastPlugin);

app.mount("#app");
