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

// set default settings
import appSetting from './utils/app-setting';

window.$appSetting = appSetting;
window.$appSetting.init();

const app = createApp(App);

//Global Axios Instance For Transaction API
const axiosInstance = axios.create({});

let isTokenRegenerating = false;
let tokenRegenerationPromise = null;

await store.dispatch('config/fetchAndSetConfig');
let transactionApiUrl = store.getters['config/getTransactionApiUrl'];
let enableSSO = store.getters['config/getEnableSSO'];

// Ensure OIDC is initialized even when config wasn't cached (e.g. incognito/first-load)
// init() runs before fetchAndSetConfig, so enableSSO may have been false at that point
await window.$appSetting.initOIDCFromConfig();

axiosInstance.interceptors.request.use(async function (config) {
    if (config.url.includes(transactionApiUrl))
        config.withCredentials = true;

    // config.headers['Accept-Language'] = i18n.global.locale;
    config.headers['Accept-Language'] = store.getters.locale;

    if (enableSSO && window.$appSetting.oidcManager) {
        // Get OIDC user and token
        let user = await window.$appSetting.oidcManager.getUser();
        if (user && user.access_token) {
            config.headers['Authorization'] = `Bearer ${user.access_token}`;
        }
    }

    return config;
});

axiosInstance.interceptors.response.use(
    (response) => {
        return response;
    },
    async (error) => {
        if (error.config && error.response && error.response.status === 401) {
            // SSO logic
            if (enableSSO) {
                if (error.config._retry) {
                    return Promise.reject(error);
                }
                error.config._retry = true;
                if (window.$appSetting.oidcManager) {
                    try {
                        // Check if OIDC user exists and is expired
                        let user = await window.$appSetting.oidcManager.getUser();

                        if (!user || user.expired) {
                            // Try silent renew
                            user = await window.$appSetting.oidcManager.signinSilent();
                            store.dispatch('auth/oidcSilentRefresh', user);
                        }
                        // Retry the original request with renewed token if needed
                        return await axiosInstance.request(error.config);
                    } catch (e) {
                        // Silent renew failed — save current route so the callback can return here
                        const currentPath = router.currentRoute.value.fullPath;
                        if (!currentPath.startsWith('/auth/') && !currentPath.startsWith('/oidc')) {
                            sessionStorage.setItem('oidc_redirect', currentPath);
                        }
                        await window.$appSetting.oidcManager.signinRedirect();
                        // Page is navigating away — return a never-settling promise
                        // so callers don't receive a rejection and show an error toast
                        return new Promise(() => {});
                    }
                } else {
                    // No OIDC manager yet — suppress 401 on auth pages, reject elsewhere
                    if (router.currentRoute.value.fullPath.startsWith('/auth/')) {
                        return new Promise(() => {});
                    }
                    return Promise.reject(error);
                }
            } else {
                // Local auth logic (existing)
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

                            const data = { plant: userPlant };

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
        }
        else
            return Promise.reject(error);
    }
);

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

import FloatingVue from 'floating-vue'
import 'floating-vue/dist/style.css'

import './registerServiceWorker'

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

// Establish the OIDC session BEFORE mounting so <router-view> mounts with a token
// already present — mirroring the post-login path. This previously ran in App.vue's
// onMounted behind a v-if that hid <router-view> during silent sign-in; on refresh
// that delayed RouterView's mount until after the route had already resolved, which
// desynced the router/teleport DOM and crashed the first navigation with
// "Cannot read properties of null (reading 'parentNode')".
if (enableSSO && window.$appSetting.oidcManager) {
    const path = window.location.pathname;
    const isOidcCallback = path.includes('oidc-callback') || path.includes('oidc-signout');
    // Skip on callback routes: that component exchanges the auth code itself, and
    // calling signinSilent here would invalidate the code already in the URL.
    if (!isOidcCallback) {
        try {
            // Only read the locally-cached OIDC user (getUser) before mount, so authed
            // routes mount with user state present (prevents the refresh navigation
            // desync crash). Do NOT call signinSilent() here: its renew iframe loads the
            // full SPA at the silent_redirect_uri and never signals completion, so it
            // blocks for the full silentRequestTimeout (~10s) on first load — the
            // "stuck white page". Background renewal still happens via automaticSilentRenew
            // and the 401 response interceptor.
            const user = await window.$appSetting.oidcManager.getUser();
            if (user && !user.expired && user.access_token) {
                window.$appSetting.setOIDCUser(user);
                await store.dispatch('auth/oidcSilentRefresh', user);
            }
        } catch (error) {
            console.error('OIDC initialization failed:', error);
        }
    }
}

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
