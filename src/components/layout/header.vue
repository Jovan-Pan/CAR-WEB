<template>
    <div>
        <!--  BEGIN NAVBAR  -->
        <div class="header-container fixed-top">
            <header class="header navbar navbar-expand-sm">
                <ul class="logo-ul navbar-item theme-brand flex-row text-center">
                    <li class="nav-item theme-logo">
                        <router-link to="/">
                            <img src="@/assets/images/logo_shimano_White.svg"
                                class="navbar-logo shimano-logo" alt="logo" />
                        </router-link>
                    </li>
                    <li class="nav-item theme-logo">
                        <h4 style="color: white;font-weight: bolder;padding-top: 9px;">&nbsp;&nbsp; UNIFIED CAR SYSTEM</h4>
                    </li>
                </ul>
                <div class="d-none horizontal-menu">
                    <a href="javascript:void(0);" class="sidebarCollapse" data-placement="bottom"
                        @click="$store.commit('toggleSideBar', !$store.state.is_show_sidebar)">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                            class="feather feather-menu">
                            <line x1="3" y1="12" x2="21" y2="12"></line>
                            <line x1="3" y1="6" x2="21" y2="6"></line>
                            <line x1="3" y1="18" x2="21" y2="18"></line>
                        </svg>
                    </a>
                </div>

                <div class="navbar-item flex-row ms-md-auto">
                    <div v-if="showLanguageToggle" class="dropdown nav-item language-dropdown btn-group">
                        <a href="javascript:;" id="ddllang" data-bs-toggle="dropdown" aria-expanded="false"
                            class="btn dropdown-toggle btn-icon-only nav-link">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="white" class="bi bi-translate" viewBox="0 0 16 16">
                            <path d="M4.545 6.714 4.11 8H3l1.862-5h1.284L8 8H6.833l-.435-1.286zm1.634-.736L5.5 3.956h-.049l-.679 2.022z"/>
                            <path d="M0 2a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v3h3a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-3H2a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1zm7.138 9.995q.289.451.63.846c-.748.575-1.673 1.001-2.768 1.292.178.217.451.635.555.867 1.125-.359 2.08-.844 2.886-1.494.777.665 1.739 1.165 2.93 1.472.133-.254.414-.673.629-.89-1.125-.253-2.057-.694-2.82-1.284.681-.747 1.222-1.651 1.621-2.757H14V8h-3v1.047h.765c-.318.844-.74 1.546-1.272 2.13a6 6 0 0 1-.415-.492 2 2 0 0 1-.94.31"/>
                            </svg>
                        </a>
                        <ul class="dropdown-menu" aria-labelledby="ddllang">
                            <perfect-scrollbar>
                                <!-- <li v-for="item in countryList" :key="item.code">
                                    <a href="javascript:;" class="dropdown-item d-flex align-items-center"
                                        :class="{ active: $i18n.locale === item.code }"
                                        @click.prevent="changeLanguage(item)">
                                        <span>{{ $t(`${item.code}`) }}</span>
                                    </a>
                                </li> -->
                                <!-- <li v-for="item in store.getters.countryList" :key="item.code">
                                    <a href="javascript:;" class="dropdown-item d-flex align-items-center"
                                    :class="{ active: i18n.locale.value === item.code }"
                                    @click.prevent="changeLanguage(item)">
                                    <span>{{ item.code }}</span>
                                    </a>
                                </li> -->
                                <li v-for="item in countryList" :key="item.code">
                                    <a href="javascript:;" class="dropdown-item d-flex align-items-center"
                                    :class="{ active: $i18n.locale === item.code }"
                                    @click.prevent="changeLanguage(item)">
                                    <span>{{ $t(`${item.code}`) }}</span>
                                    </a>
                                </li>
                            </perfect-scrollbar>
                        </ul>
                    </div>

                    <!-- Plant selection -->
                    <div class="dropdown nav-item user-profile-dropdown btn-group" style="margin-right:0px;"> 
                        <span class="d-flex align-items-center" style="color: white;padding-right: 5px"> Plant </span>   
                        <select id="ddlplant" name="ddlplant" class="form-select" v-model="selectedPlant" v-on:change="changePlant(selectedPlant)">
                            <option v-for="option in plantList" :key="option" :value="option">
                                {{ option }}
                            </option>
                        </select>
                    </div>

                    <div class="dropdown nav-item user-profile-dropdown btn-group">
                        <a href="javascript:;" id="ddluser" data-bs-toggle="dropdown" aria-expanded="false"
                            class="btn dropdown-toggle btn-icon-only user nav-link">
                            <span class="ms-2" style="color:white">{{ userName }}</span>
                        </a>
                        <ul class="dropdown-menu dropdown-menu-right" aria-labelledby="ddluser">
                            <li role="presentation">
                                <router-link to="/personalization" class="dropdown-item">
                                    <vue-feather type="monitor" size="18" tag="svg"></vue-feather>
                                    {{ $t('personalization') }}
                                </router-link>
                                <!-- <router-link to="#" class="dropdown-item" v-on:click="logout">
                                    <vue-feather type="log-out" size="18" tag="svg"></vue-feather>
                                    {{ $t('sign_out') }}
                                </router-link> -->
                                <span class="dropdown-item" v-on:click="handleLogout" style="padding-left: 20px;cursor: pointer;">
                                    <vue-feather type="log-out" size="18" tag="svg"></vue-feather>
                                    {{ $t('sign_out') }}
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>
            </header>
        </div>
        <!--  END NAVBAR  -->
        <!--  BEGIN NAVBAR  -->
        <div class="sub-header-container">
            <header class="header navbar navbar-expand-sm">
                <a href="javascript:void(0);" class="sidebarCollapse" data-placement="bottom"
                    @click="$store.commit('toggleSideBar', !$store.state.is_show_sidebar)">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                        class="feather feather-menu">
                        <line x1="3" y1="12" x2="21" y2="12"></line>
                        <line x1="3" y1="6" x2="21" y2="6"></line>
                        <line x1="3" y1="18" x2="21" y2="18"></line>
                    </svg>
                </a>

                <!-- Portal vue/Teleport for Breadcrumb -->
                <div id="breadcrumb" class="vue-portal-target"></div>
            </header>
        </div>
        <!--  END NAVBAR  -->
        <!--  BEGIN TOPBAR  -->
        <div class="topbar-nav header navbar" role="banner">
            <nav class="topbar">
                <ul class="list-unstyled menu-categories" id="topAccordion">
                    <li class="menu single-menu" v-for="item in navItems" :key="item.menuId">
                        <headerItem v-if="item.visible == true" :menuName="item.menuName"
                            :controllerName="item.controllerName" :nature="item.nature" :icon="item.icon" @click="() => onMenuClick(item.menuId, item.controllerName)"
                            :subMenus="item.subMenus" :menuId="item.menuId">
                        </headerItem>
                    </li>
                </ul>
            </nav>
        </div>
        <!--  END TOPBAR  -->
    </div>
</template>

<script>
import headerItem from '../nav/header/headerNavList.vue'


export default {
    props: ['_navItems'],
    data() {
        return {
            primaryColor: process.env.NODE_ENV === 'production' ? '#52a4d7' : '#d4260f',
            countryList: this.$store.state.countryList
        }
    },
    components: {
        headerItem
    },
    computed: {
        userName() {
            if(this.$store.getters['auth/getUserDept'] === "VEND"){
                return this.$store.getters['auth/getUserName'] + ' | ' + this.$store.getters['auth/getUserDept']+ ' | ' + this.$store.getters['auth/getVendorcode']+ ' ( ' + this.$store.getters['auth/getVendorname']+ ' ) ';
            }
            else{
                return this.$store.getters['auth/getUserName'] + ' | ' + this.$store.getters['auth/getUserDept'];
            }
        },
        navItems() {
            return this._navItems
        }
    },
    methods: {
    }
}
</script>

<script setup>
import { onMounted, ref, computed } from 'vue';
import { useI18n } from 'vue-i18n';

import { useStore } from 'vuex';
import { useRouter } from 'vue-router';

const i18n = useI18n();
// const selectedLang = ref(null);

const store = useStore();
const router = useRouter();
const enableSSO = computed(() => store.getters['config/getEnableSSO']);

const handleLogout = () => {
    if (enableSSO.value) {
        window.$appSetting.oidcLogout();
    } else {
        store.dispatch('logout');
    }
};

const selectedLang = ref(store.state.locale);
const showLanguageToggle = process.env.VUE_APP_SHOW_LANGUAGE_TOGGLE == 'true';
const selectedPlant = ref(store.getters[`auth/getUserPlant`]);
const loginUserID = ref(store.getters[`auth/getUserId`]);
const plantList = ref([]);

const userData = {
    userId: ref(store.getters[`auth/getUserId`]),
    userName: ref(store.getters[`auth/getUserName`]),
    userDep: ref(store.getters[`auth/getUserDept`]),
    plant: ref(store.getters[`auth/getUserPlant`]),
    userEmail: ref(store.getters[`auth/getUseremail`]),
    vendorcode: ref(store.getters[`auth/getVendorcode`]),
    vendorname: ref(store.getters[`auth/getVendorname`]), 
}

const getPlantListForCARSystemByUserId = async () => {
    plantList.value = await store.dispatch('common/getPlantListForCRCUSystemByUserId', loginUserID.value);
};

const imageSource = window.innerWidth <= 425 ? '@/assets/images/logo_shimano_mobile.svg' : '@/assets/images/logo_shimano.svg';

onMounted(async () => {
    await getPlantListForCARSystemByUserId();
    selectedLang.value = window.$appSetting.toggleLanguage();
    toggleMode();
});

const toggleMode = (mode) => {
    window.$appSetting.toggleMode(mode);
};

const changePlant = (item) => {
    selectedPlant.value = item;

    const userDataLatest = {
            userId: userData.userId.value,
            userName: userData.userName.value,
            userDep: userData.userDep.value,
            plant: selectedPlant.value,
            userEmail: userData.userEmail.value,
            vendor: userData.vendorcode.value,
            vendorDescription: userData.vendorname.value, 
        }
    
    store.commit('auth/setUserSession', userDataLatest);

    // Reset form data so the page doesn't try to reload a form belonging to the previous plant
    store.dispatch('updateIssueData', { FormNumber: null, userAction: null });

    // If currently viewing a specific form (issueSubmission / DynamicNewForm), navigate to home
    // so the stale form number (from route.query or Vuex state) doesn't cause "data not found".
    const currentRoute = router.currentRoute.value;
    const formPages = ['issueSubmission', 'DynamicNewForm'];
    if (formPages.includes(currentRoute.name) || currentRoute.query?.formnumber) {
        router.push({ name: 'home' }).then(() => {
            window.location.reload();
        });
    } else {
        window.location.reload();
    }
};

const changeLanguage = (item) => {
  selectedLang.value = item.code;
  store.commit('toggleLocale', item.code);
  i18n.locale.value = item.code;
};

const onMenuClick = (menuId, controllerName) => {
    if (menuId && controllerName) {
        store.dispatch('updateIssueData', { FormNumber: null, userAction: null });
        if (controllerName === 'issueFeedBackRpt') {
            localStorage.removeItem("PreviousData");
            localStorage.setItem("FromIFBReport", "true");
        }
        // Navigation is handled by headerLink.vue / headerDropdown.vue child components.
        // Do NOT call router.push() here — it fires concurrently with router-link navigation
        // and crashes Vue (parentNode null / __vnode null during concurrent unmounting).
    }
};
</script>
