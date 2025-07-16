import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import store from './store';

import axios from 'axios';

//cookiesR
import VueCookies from "vue-cookies";

//feather icon
import VueFeather from 'vue-feather';

//toast notification
import Toast from "vue-toastification";
import "vue-toastification/dist/index.css";

const app = createApp(App);

//Global Axios Instance For Transaction API
const axiosInstance = axios.create({});

let isTokenRegenerating = false;
let tokenRegenerationPromise = null;

await store.dispatch('config/fetchTransactionApiUrl');
let transactionApiUrl = store.getters['config/getTransactionApiUrl'];

axiosInstance.interceptors.request.use(function (config) {
    if (config.url.includes(transactionApiUrl))
        config.withCredentials = true;

    // config.headers['Accept-Language'] = i18n.global.locale;
    config.headers['Accept-Language'] = store.getters.locale;    
    return config;
});

axiosInstance.interceptors.response.use(response => {
    return response;
}, async error => {
    if (error.config && error.response && error.response.status === 401) {
        if (!isTokenRegenerating) {
            isTokenRegenerating = true;
            tokenRegenerationPromise = new Promise(async (resolve, reject) => {
                try {
                    const userId = store.getters['auth/getUserId'];
                    const userPlant = store.getters['auth/getUserPlant'];

                    if (!userId) {
                        await store.dispatch('auth/logout');
                        // reject(new Error('Session Expired'));
                        return;
                    }

                    var data = { plant: userPlant };

                    await store.dispatch('auth/regenerateTokenForUser', data);

                    isTokenRegenerating = false;
                    resolve();
                } catch (err) {
                    isTokenRegenerating = false;
                    await store.dispatch('auth/logout');
                }
            });
        }

        try {
            // Wait for token regeneration to complete
            await tokenRegenerationPromise;
            return await axiosInstance.request(error.config);
        } catch (waitError) {
            return Promise.reject(waitError);
        }
    }
    else
        return Promise.reject(error);
});

app.config.globalProperties.$axios = { ...axiosInstance }

//EXPORT THE GLOBAL VARIABLE FOR OTHER PAGES TO USE/CALL
const globals = app.config.globalProperties
export {
    globals
}

// bootstrap
import * as bootstrap from 'bootstrap';
window.bootstrap = bootstrap;

import 'bootstrap-icons/font/bootstrap-icons.css'

// modals
import '@/assets/sass/components/custom-modal.scss';

// perfect scrollbar
import PerfectScrollbar from 'vue3-perfect-scrollbar';
import 'vue3-perfect-scrollbar/dist/vue3-perfect-scrollbar.css';

//vue-meta
import { createHead } from '@vueuse/head';
const head = createHead();

// vue input mask
import Maska from 'maska';

//vue-i18n
import i18n from './i18n';

// set default settings
import appSetting from './utils/app-setting';

import FloatingVue from 'floating-vue'
import 'floating-vue/dist/style.css'

import './registerServiceWorker'
window.$appSetting = appSetting;
window.$appSetting.init();

import PrimeVue from "primevue/config";
import ConfirmationService from 'primevue/confirmationservice';
import ConfirmDialog from 'primevue/confirmdialog';
import "primeflex/primeflex.css";
import 'primeicons/primeicons.css'

import Button from "primevue/button"
import DataTable from 'primevue/datatable';
import Column from 'primevue/column';
import Row from 'primevue/row';
import ColumnGroup from 'primevue/columngroup';
import InputText from 'primevue/inputtext';
import Dialog from 'primevue/dialog'
import Tag from 'primevue/tag'
import SpeedDial from 'primevue/speeddial';

import './assets/sass/CarStyle.css';

app.component('Button', Button);
app.component('DataTable', DataTable);
app.component('Column', Column);
app.component('Row', Row);
app.component('ColumnGroup', ColumnGroup);
app.component('InputText', InputText);
app.component('Dialog', Dialog);
app.component('Tag', Tag);
app.component('SpeedDial', SpeedDial);
app.component('ConfirmDialog', ConfirmDialog);

app.component(VueFeather.name, VueFeather);

app.use(store)
    .use(router)
    .use(PrimeVue)
    .use(ConfirmationService)
    .use(VueCookies)
    .use(i18n)
    .use(PerfectScrollbar)
    .use(Maska)
    .use(head)
    .use(FloatingVue)
    .use(Toast, {
        transition: "Vue-Toastification__fade",
        maxToasts: 3,
        newestOnTop: true,
        pauseOnFocusLoss: false,
        pauseOnHover: true,
        timeout: 4000,
        position: "top-right"
    })
    .mount('#app');
