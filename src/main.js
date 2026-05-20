/**
 * main.js
 *
 * Bootstraps Vuetify and other plugins then mounts the App`
 */

// Components
import App from "./App.vue";

// Composables
import { createApp } from "vue";

// Plugins
import { registerPlugins } from "@/plugins";

// styling
import "/node_modules/bootstrap/dist/css/bootstrap.min.css";
import "/node_modules/jquery/dist/jquery.js";
import "/node_modules/bootstrap/dist/js/bootstrap.min.js";

const app = createApp(App);

registerPlugins(app);

app.mount("#app");
