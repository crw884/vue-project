import './assets/main.css'

import { createApp } from 'vue'
import PrimeVue from 'primevue/config';
import Aura from '@primeuix/themes/aura';
import { createPinia } from 'pinia'
import 'primeicons/primeicons.css';
import App from './App.vue'
import router from './router'
import ToastService from 'primevue/toastservice'
import { ConfirmationService } from 'primevue'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

const app = createApp(App)

const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)
app.use(pinia)
app.use(ToastService)
app.use(ConfirmationService)
app.use(router)
app.use(PrimeVue, {
  theme: {
    preset: Aura,
    options: {
      prefix: 'p',
      darkModeSelector: 'no',
    }
  }
});

app.mount('#app')
