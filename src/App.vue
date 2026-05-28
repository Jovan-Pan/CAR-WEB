<template>
    <!-- LOADING  -->
    <loadingOverlay v-if="isLoading"></loadingOverlay>
    <div :class="[$store.state.layout_style, $store.state.menu_style]">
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
import { computed, onMounted } from 'vue';

import '@/assets/sass/app.scss';

import { useMeta } from '@/utils/use-meta';
import { useStore } from 'vuex';
import { usePrimeVue } from 'primevue/config';

useMeta({ title: 'CAR Form' });

const store = useStore();
const PrimeVue  = usePrimeVue();

const layout = computed(() => store.getters.layout);
const isLoading = computed(() => store.state.isLoading);

// OIDC silent sign-in runs in main.js before mount, so <router-view> mounts with a
// token already present and the route already resolved.
onMounted(() => {
    var isDarkMode = store.getters['isDarkMode'];

    if (isDarkMode)
        PrimeVue.changeTheme('lara-light-green', 'lara-dark-green', 'primevue-theme-link', () => {});
    else
        PrimeVue.changeTheme('lara-dark-green', 'lara-light-green', 'primevue-theme-link', () => {});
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