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
                <router-view :key="$route.fullPath" />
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
    await getPowerBIReportLink();
});

const getPowerBIReportLink = async () => {
    try {
        const link = await store.dispatch('setting/getPowerBIReportLink');

        const elements = document.querySelectorAll(".powerbi-link");

        if (!elements) {
            throw "retry";
        }

        elements.forEach(element => {
            if (link.data.content.id) {
                element.setAttribute("href", link.data.content.idValue);
            }
        });
    }
    catch (e) {
        //RETRY IF ERROR IS FAIL TO SET ATTRIBUTE,
        //IF ERROR IS FAIL TO SET ATTRIBUTE, THEN ITS BECAUSE THE DOCUMENT.GETELEMNTBYID CANNOT FIND POWERBI YET
        if (e.toString().indexOf('setAttribute') === -1)
            return;

        await new Promise(resolve => setTimeout(resolve, 500));
        await getPowerBIReportLink();
    }
}

</script>

<style lang="scss">
.navbar {
    background: $BACKGROUNDCOLOR;
}
</style>