<template>
    <div class="form auth-boxed">
        <div class="form-container outer">
            <div class="form-form">
                <div class="form-form-wrap">
                    <div class="form-container">
                        <div class="form-content">
                            <img src="@/assets/images/logo_shimano.svg" class="navbar-logo shimano-logo logo-login mb-3"
                                 alt="logo" />
                            <p class="">CAR {{ $t('system') }}</p>

                            <form v-if="!enableSSO" class="text-start" v-on:submit.prevent="submitForm">
                                <div class="form">
                                    <div id="username-field" class="field-wrapper input">
                                        <label for="username">{{ $t('username') }}</label>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                                             viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                                             stroke-linecap="round" stroke-linejoin="round"
                                             class="feather feather-user">
                                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                            <circle cx="12" cy="7" r="4"></circle>
                                        </svg>
                                        <input type="text" class="form-control" :placeholder="$t('username')"
                                               v-model="userId" @change="onUserChange" />
                                        <p v-if="submitting && userId === ''" class="text-danger fw-bold pt-2">{{
                                                $t('input_username') }}</p>
                                    </div>

                                    <div id="password-field" class="field-wrapper input">
                                        <div class="d-flex justify-content-between">
                                            <label for="password">{{ $t('password') }}</label>
                                        </div>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"
                                             viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                                             stroke-linecap="round" stroke-linejoin="round"
                                             class="feather feather-lock">
                                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                                            <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                                        </svg>
                                        <input :type="pwd_type" class="form-control" :placeholder="$t('password')"
                                               v-model="password" />
                                        <svg @click="set_pwd_type" xmlns="http://www.w3.org/2000/svg" width="24"
                                             height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                             stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                                             id="toggle-password" class="feather feather-eye">
                                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                                            <circle cx="12" cy="12" r="3"></circle>
                                        </svg>
                                        <p v-if="submitting && password === ''" class="text-danger fw-bold pt-2">{{
                                                $t('input_password') }}</p>
                                    </div>

                                    <div id="plant-field" class="field-wrapper input">
                                        <label for="plant">{{ $t('plant').toUpperCase() }}</label>
                                        <select v-model="plant" class="form-control">
                                            <option value="" disabled selected>Select Plant</option>
                                            <option v-for="plant in plantList" :value="plant" :key="plant">
                                                {{ plant }}
                                            </option>
                                        </select>
                                        <p v-if="submitting && plant === ''" class="text-danger fw-bold pt-2">{{
                                                $t('input_select_plant') }}</p>
                                    </div>

                                    <div class="d-sm-flex justify-content-between mb-3">
                                        <div class="field-wrapper">
                                            <Button class="text-center" style="width:100%" raised label="Login"
                                                    severity="info" type="submit" ></Button>
                                        </div>
                                    </div>
                                    <div class="d-sm-flex justify-content-between">
                                        <div class="field-wrapper">
                                            <span class="float-end">{{ $t('version') }} {{ appVersion }}</span>
                                        </div>
                                    </div>
                                    <br />
                                </div>
                            </form>
                            <p v-else>Signing In...</p>

                            <div v-if="showLanguageToggle" style="font-size:x-small;">
                                <a href="#;" @click="changeLanguage('en')">{{ $t('en') }}</a>
                                | <a href="#" @click="changeLanguage('zh')">{{ $t('zh') }}</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
    import { ref, computed, onMounted } from 'vue';
    import '@/assets/sass/authentication/auth-boxed.scss';
    import { useMeta } from '@/utils/use-meta';
    import { useStore } from 'vuex';

    import { useI18n } from 'vue-i18n';
    import Multiselect from '@suadelabs/vue3-multiselect';
    import '@suadelabs/vue3-multiselect/dist/vue3-multiselect.css';
    import { useRoute } from 'vue-router';
    import router from '@/router';

    const i18n = useI18n();
    const route = useRoute();
    const store = useStore();

    const showLanguageToggle = process.env.VUE_APP_SHOW_LANGUAGE_TOGGLE === 'true';

    const userId = ref('');
    const password = ref('');
    const plantList = ref([]);
    const plant = ref('');
    const submitting = ref(false);

    const appVersion = computed(() => store.getters[`appVersion`]);
    const enableSSO = computed(() => store.getters['config/getEnableSSO']);

    useMeta({ title: 'Login' });
    const pwd_type = ref('password');

    const set_pwd_type = () => {
        pwd_type.value = pwd_type.value === 'password' ? 'text' : 'password';
    };

    const submitForm = async () => {
        submitting.value = true;
        if (userId.value === '' || password.value === '' || plant.value === '') return;

        await store.dispatch('auth/login', {
            userId: userId.value,
            password: password.value,
            plant: plant.value
        });
    };

    const changeLanguage = (item) => {
        let language = {
            code: item
        };
        window.$appSetting.toggleLanguage(language);
        i18n.locale.value = language.code;
    };

    const onUserChange = async () => {
        if (!userId.value) return;

        plantList.value = await store.dispatch('common/getPlantListForCRCUSystemByUserId', userId.value);
        if(plantList.value != null){
            if (plantList.value.length === 1) {
                plant.value = plantList.value[0];
            }
        }
    };

    onMounted(async () => {
        if (enableSSO.value) {
            console.log('[login] route.query.redirect:', route.query.redirect);
            console.log('[login] sessionStorage.oidc_redirect:', sessionStorage.getItem('oidc_redirect'));
            // SSO enabled: check OIDC login status using getUser()
            if (window.$appSetting.oidcManager) {
                const oidcUser = await window.$appSetting.oidcManager.getUser();
                console.log('[login] oidcUser sub:', oidcUser?.profile?.sub, '| email:', oidcUser?.profile?.email, '| expired:', oidcUser?.expired);
                if (oidcUser && !oidcUser.expired) {
                    window.$appSetting.setOIDCUser(oidcUser);
                    await store.dispatch('auth/oidcSilentRefresh', oidcUser);
                    console.log('[login] after oidcSilentRefresh — isLoggedIn:', store.getters['auth/isLoggedIn'], '| userId:', store.state.auth?.userId);
                    const redirectPath = route.query.redirect
                        || sessionStorage.getItem('oidc_redirect')
                        || '/';
                    sessionStorage.removeItem('oidc_redirect');
                    console.log('[login] navigating to:', redirectPath);
                    router.replace(redirectPath);
                } else {
                    const redirectPath = route.query.redirect || sessionStorage.getItem('oidc_redirect') || '/';
                    sessionStorage.setItem('oidc_redirect', redirectPath);
                    console.log('[login] no valid oidcUser — starting oidcLogin, redirectPath saved:', redirectPath);
                    window.$appSetting.oidcLogin();
                }
            } else {
                const redirectPath = route.query.redirect || sessionStorage.getItem('oidc_redirect') || '/';
                sessionStorage.setItem('oidc_redirect', redirectPath);
                console.log('[login] no oidcManager — starting oidcLogin, redirectPath saved:', redirectPath);
                window.$appSetting.oidcLogin();
            }
            return;
        }
        // SSO not enabled: normal login logic
        await onUserChange();
    });

</script>
