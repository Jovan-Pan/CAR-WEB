<template>
    <!-- LOADING  -->
    <loadingOverlay v-if="isLoading || isInitializingOIDC"></loadingOverlay>
    <div v-if="!isInitializingOIDC" :class="[$store.state.layout_style, $store.state.menu_style]">
        <component v-bind:is="layout"></component>
    </div>
</template>

<!-- FOR PRIMEVUE THEMES TO WORK -->
<style lang="scss">
body {
  background-color: var(--surface-0);
  font-family: var(--font-family);
  font-weight: 400;
  color: var(--text-color);
}
</style>

<script setup>
import { computed, onMounted, ref } from 'vue';

import '@/assets/sass/app.scss';

import { useMeta } from '@/utils/use-meta';
import { useStore } from 'vuex';
import { usePrimeVue } from 'primevue/config';

useMeta({ title: 'CAR Form' });

const store = useStore();
const PrimeVue  = usePrimeVue();

const layout = computed(() => store.getters.layout);
const isLoading = computed(() => store.state.isLoading);
const enableSSO = computed(() => store.getters['config/getEnableSSO']);

const oidcUser = ref(window.$appSetting?.oidcUser || null);
const isInitializingOIDC = ref(true);

async function initializeOIDC() {
    if (!enableSSO.value) {
        return true;
    }

    let attempts = 0;
    const maxAttempts = 20;

    while (!window.$appSetting?.oidcManager && attempts < maxAttempts) {
        await new Promise(resolve => setTimeout(resolve, 100));
        attempts++;
    }

    if (!window.$appSetting?.oidcManager) {
        console.error('❌ OIDC Manager not available after waiting');
        return false;
    }

    // On callback pages, oidcManager is now ready but skip signinSilent —
    // the callback component exchanges the code; calling signinSilent here
    // can invalidate the authorization code already in the URL
    const path = window.location.pathname;
    if (path.includes('oidc-callback') || path.includes('oidc-signout')) {
        return true;
    }

    try {
        const user = await window.$appSetting.initializeOIDC();

        if (user) {
            oidcUser.value = user;
            await store.dispatch('auth/oidcSilentRefresh', user);
        }

        return true;
    } catch (error) {
        console.error('❌ OIDC initialization failed:', error);
        return false;
    }
}

onMounted(async () => {
    if (enableSSO.value) {
        const timeoutId = setTimeout(() => {
            isInitializingOIDC.value = false;
        }, 12000); // Must exceed OIDC silentRequestTimeout (10000ms) to avoid race condition

        try {
            await initializeOIDC();
        } catch (error) {
            console.error('❌ OIDC initialization error:', error);
        } finally {
            clearTimeout(timeoutId);
            isInitializingOIDC.value = false;
        }
    } else {
        isInitializingOIDC.value = false;
    }

    var isDarkMode = store.getters['isDarkMode'];

    if (isDarkMode) 
        PrimeVue.changeTheme('lara-light-green', 'lara-dark-green', 'primevue-theme-link', () => {});    
    else
        PrimeVue.changeTheme('lara-dark-green', 'lara-light-green', 'primevue-theme-link', () => {});

    window.addEventListener('oidcUserChanged', (event) => {
        oidcUser.value = event.detail || window.$appSetting?.oidcUser || null;
    });
});

</script>
<script>
// layouts
import appLayout from './layouts/app-layout.vue';
import authLayout from './layouts/auth-layout.vue';
import loadingOverlay from '@/components/layout/loading.vue'

export default {
    components: {
        app: appLayout,
        auth: authLayout,
        loadingOverlay
    },
    created(){
        console.log('environment: ' + process.env.NODE_ENV)
        console.log('version: ' + this.$store.getters[`appVersion`])
    }
};
</script>