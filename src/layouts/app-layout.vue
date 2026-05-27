<template>
    <div>
        <Header :_navItems="navItems"></Header>
        <div class="main-container" id="container"
            :class="[!$store.state.is_show_sidebar ? 'sidebar-closed sbar-open' : '', $store.state.menu_style === 'collapsible-vertical' ? 'collapsible-vertical-mobile' : '']">

            <div class="overlay" :class="{ show: !$store.state.is_show_sidebar }"
                @click="$store.commit('toggleSideBar', !$store.state.is_show_sidebar)"></div>
            <div class="search-overlay" :class="{ show: $store.state.is_show_search }"
                @click="$store.commit('toggleSearch', !$store.state.is_show_search)"></div>
            <Sidebar :_navItems="navItems"></Sidebar>

            <div id="content" class="main-content">
                <!-- Use the v-slot pattern so RouterView itself is NEVER destroyed on
                     navigation. Putting :key directly on <router-view> causes Vue to
                     destroy and recreate RouterView on every route change — at the exact
                     same moment Vue Router's own internal watcher is swapping components
                     inside it — resulting in concurrent mount+unmount of the page
                     component, which crashes with 'parentNode null' / '__vnode null'.
                     The :key on the inner <component> still forces a fresh component
                     instance on every navigation (needed for forceReload). -->
                <router-view v-slot="{ Component }">
                    <component :is="Component" :key="$route.fullPath" />
                </router-view>
                <Footer></Footer>
            </div>
        </div>
    </div>
</template>

<script setup>
import { onBeforeMount, onMounted, ref } from 'vue'
import { useToast } from "vue-toastification";
import { useStore } from 'vuex'

import Header from '@/components/layout/header.vue';
import Sidebar from '@/components/layout/sidebar.vue';
import Footer from '@/components/layout/footer.vue';

const store = useStore();
const toast = useToast();
const navItems = ref([]);

onBeforeMount(async () => {
    try {
        //prevent calling api for menu before login
        if (!store.getters['auth/isLoggedIn']) return;
        navItems.value = await store.dispatch('common/retrieveMenuSetting', store.getters['auth/getUserId']);
        //For Plant 2200 SUB-MENU in RAISE CAR USING DIFF NAME.
        if (store.getters['auth/getUserPlant'] == 2200 || store.getters[`auth/getUserPlant`] == 2210) {

            const raiseCarMenu = navItems.value.find(
                item => item.menuName === 'RaiseCAR' && item.nature === 'Dropdown'
            );

            if (raiseCarMenu && raiseCarMenu.subMenus) {
                const issueSubmissionSubMenu = raiseCarMenu.subMenus.find(
                    subMenu => subMenu.menuName === 'issueSubmission' && subMenu.controllerName === 'issueSubmission'
                );

                if (issueSubmissionSubMenu) {
                    issueSubmissionSubMenu.menuName = 'issueSubmission2200';
                }
            }
        }
        //IF NAV ITEMS IS NULL MEANS NO ACCESS
        if (!navItems.value) store.dispatch('logout');
    }
    catch (e) {
        toast.error(e.response.data.message)
    }
});

onMounted(async () => {
    //UPDATE THE POWERBI LINK TO THE ACTUAL LINK
    //WAIT 1 SECOND BECAUSE ONMOUNTED, THE document.getElementByID will get null
    //IF AFTER 1 SECOND STILL NULL, WILL RETRY EVERY HALF SECOND, 
    //CHECK THE FUNCTION
    if (!store.getters['auth/isLoggedIn']) return;
    await new Promise(resolve => setTimeout(resolve, 500));
});


</script>

<style lang="scss">
.navbar {
    background: $BACKGROUNDCOLOR;
}
</style>