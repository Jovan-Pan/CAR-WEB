<template>
    <div class="layout-px-spacing">
        <teleport to="#breadcrumb">
            <ul class="navbar-nav flex-row">
                <li>
                    <div class="page-header">
                        <nav class="breadcrumb-one" aria-label="breadcrumb">
                            <ol class="breadcrumb">
                                <li class="breadcrumb-item active" aria-current="page"><span>{{ $t('personalization') }}</span></li>
                            </ol>
                        </nav>
                    </div>
                </li>
            </ul>
        </teleport>

        <div  class="row layout-top-spacing">
            <div class="col-lg-12">
                <div class="statbox panel box box-shadow">
                    <div class="panel-heading">
                        <div class="row">
                            <div class="col-xl-10 col-md-10 col-sm-10 col-10">
                                <h3>{{ $t('personalization') }}</h3>
                            </div>
                        </div>
                    </div>
                    <div class="panel-body">
                        <div class="app-settings active">
                            <div class="settingTab">
                                <h6 class="mb-1">{{ $t('color_scheme') }}</h6>
                                <p class="small text-muted mb-3">{{ $t('color_scheme_description') }}</p>
                                <div class="btn-group-toggle row mb-4 mx-0">
                                    <div class="text-color radio-primary col-4 ps-0 mb-3 custom-control custom-radio">
                                        <input type="radio" id="light_mode" v-model="$store.state.dark_mode"
                                            class="custom-control-input" value="light" @change="setTemplateStyle" />
                                        <label class="custom-control-label" for="light_mode">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                                                viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                                                stroke-linecap="round" stroke-linejoin="round"
                                                class="feather feather-sun me-2">
                                                <circle cx="12" cy="12" r="5"></circle>
                                                <line x1="12" y1="1" x2="12" y2="3"></line>
                                                <line x1="12" y1="21" x2="12" y2="23"></line>
                                                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                                                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                                                <line x1="1" y1="12" x2="3" y2="12"></line>
                                                <line x1="21" y1="12" x2="23" y2="12"></line>
                                                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                                                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                                            </svg>
                                            {{ $t('light_mode') }}
                                        </label>
                                    </div>
                                    <div class="text-color radio-primary col-4 ps-0 mb-3 custom-control custom-radio">
                                        <input type="radio" id="dark_mode" v-model="$store.state.dark_mode"
                                            class="custom-control-input" value="dark" @change="setTemplateStyle" />
                                        <label class="custom-control-label" for="dark_mode">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                                                viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                                                stroke-linecap="round" stroke-linejoin="round"
                                                class="feather feather-moon me-2">
                                                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                                            </svg>
                                            {{ $t('dark_mode') }}
                                        </label>
                                    </div>
                                    <div class="text-color radio-primary col-4 ps-0 custom-control custom-radio">
                                        <input type="radio" id="system_mode" v-model="$store.state.dark_mode"
                                            class="custom-control-input" value="system" @change="setTemplateStyle" />
                                        <label class="custom-control-label" for="system_mode">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                                                viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                                                stroke-linecap="round" stroke-linejoin="round"
                                                class="feather feather-airplay me-2">
                                                <path
                                                    d="M5 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-1">
                                                </path>
                                                <polygon points="12 15 17 21 7 21 12 15"></polygon>
                                            </svg>
                                            {{ $t('system') }}
                                        </label>
                                    </div>
                                </div>

                                <h6 class="mb-1">{{ $t('navigation') }}</h6>
                                <p class="small text-muted mb-3">{{ $t('navigation_description') }}</p>
                                <div class="btn-group-toggle row mb-4 mx-0">
                                    <div class="text-color radio-primary col-6 ps-0 mb-3 custom-control custom-radio">
                                        <input type="radio" id="horizontal" v-model="$store.state.menu_style"
                                            class="custom-control-input" value="horizontal" @change="setMenuStyle" />
                                        <label class="custom-control-label" for="horizontal">{{ $t('horizontal') }}</label>
                                    </div>
                                    <div class="text-color radio-primary col-6 ps-0 mb-3 custom-control custom-radio">
                                        <input type="radio" id="vertical" v-model="$store.state.menu_style"
                                            class="custom-control-input" value="vertical" @change="setMenuStyle" />
                                        <label class="custom-control-label" for="vertical">{{ $t('vertical') }}</label>
                                    </div>
                                    <!-- <div class="text-color radio-primary col-4 ps-0 mb-3 custom-control custom-radio">
                                        <input type="radio" id="collapsible" v-model="$store.state.menu_style"
                                            class="custom-control-input" value="collapsible-vertical"
                                            @change="setMenuStyle" />
                                        <label class="custom-control-label" for="collapsible">{{ $t('collpasible_vertical') }}</label>
                                    </div> -->
                                </div>

                                <!-- <h6 class="mb-1">Layout Style</h6>
                                <p class="small text-muted mb-3">Select the primary Layout Style for your app.</p>
                                <div class="btn-group-toggle row mx-0">
                                    <div class="text-color radio-primary col-4 ps-0 mb-3 custom-control custom-radio">
                                        <input type="radio" id="boxed" v-model="$store.state.layout_style"
                                            class="custom-control-input" value="boxed-layout" @change="setLayoutStyle" />
                                        <label class="custom-control-label" for="boxed">Box</label>
                                    </div>
                                    <div class="text-color radio-primary col-4 ps-0 mb-3 custom-control custom-radio">
                                        <input type="radio" id="largeboxed" v-model="$store.state.layout_style"
                                            class="custom-control-input" value="large-boxed-layout"
                                            @change="setLayoutStyle" />
                                        <label class="custom-control-label" for="largeboxed">Large box</label>
                                    </div>
                                    <div class="text-color radio-primary col-4 ps-0 mb-3 custom-control custom-radio">
                                        <input type="radio" id="full" v-model="$store.state.layout_style"
                                            class="custom-control-input" value="full" @change="setLayoutStyle" />
                                        <label class="custom-control-label" for="full">Full</label>
                                    </div>
                                </div> -->
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<style scoped>
.layout-px-spacing {
    min-height: calc(100vh - 170px) !important;
}
</style>

<script setup>
import { onMounted } from 'vue';
import { useStore } from 'vuex';
import { usePrimeVue } from 'primevue/config';

const store = useStore();
const PrimeVue  = usePrimeVue();

onMounted(() => {
    setTemplateStyle();
    setMenuStyle();
    setLayoutStyle();
});

const setTemplateStyle = () => {
    store.commit('toggleDarkMode', store.state.dark_mode);

    var isDarkMode = store.getters['isDarkMode'];
    
    if (isDarkMode) 
        PrimeVue.changeTheme('lara-light-green', 'lara-dark-green', 'primevue-theme-link', () => {});    
    else
        PrimeVue.changeTheme('lara-dark-green', 'lara-light-green', 'primevue-theme-link', () => {});   
};

const setMenuStyle = () => {
    store.commit('toggleMenuStyle', store.state.menu_style);
};

const setLayoutStyle = () => {
    store.commit('toggleLayoutStyle', store.state.layout_style);
};

</script>
