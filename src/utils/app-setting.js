import store from '../store';
import { $themeConfig } from '@themeConfig';

export default {
    init() {
        // set default styles
        let val = localStorage.getItem('dark_mode'); // light, dark, system
        if (!val) {
            val = $themeConfig.theme;
        }
        store.commit('toggleDarkMode', val);

        val = localStorage.getItem('menu_style'); // vertical, collapsible-vertical, horizontal
        if (!val) {
            val = $themeConfig.navigation;
        }
        store.commit('toggleMenuStyle', val);

        val = localStorage.getItem('layout_style'); // full, boxed-layout, large-boxed-layout
        if (!val) {
            val = $themeConfig.layout;
        }
        store.commit('toggleLayoutStyle', val);

        val = localStorage.getItem('i18n_locale'); // en, da, de, el, es, fr, hu, it, ja, pl, pt, ru, sv, tr, zh
        if (!val) {
            val = $themeConfig.lang;

            const list = store.state.countryList;
            const item = list.find((item) => item.code === val);
            
            if (item) {
                this.toggleLanguage(item);
            }
        }
        // OIDC SSO initialization using Vuex config
        const enableSSO = store.state.config && store.getters['config/getEnableSSO'];
        if (enableSSO) {
            const baseUrl = window.location.origin + (process.env.VUE_APP_BASE_PATH || '/');
            this.initOIDC({
                OIDC_AUTHORITY: process.env.VUE_APP_OIDC_AUTHORITY,
                OIDC_CLIENT_ID: process.env.VUE_APP_OIDC_CLIENT_ID,
                OIDC_REDIRECT_URI: baseUrl + (process.env.VUE_APP_OIDC_REDIRECT_URI.startsWith('/') ? process.env.VUE_APP_OIDC_REDIRECT_URI : '/' + process.env.VUE_APP_OIDC_REDIRECT_URI),
                OIDC_SILENT_REDIRECT_URI:
                    baseUrl + (process.env.VUE_APP_OIDC_SILENT_REDIRECT_URI.startsWith('/') ? process.env.VUE_APP_OIDC_SILENT_REDIRECT_URI : '/' + process.env.VUE_APP_OIDC_SILENT_REDIRECT_URI),
                OIDC_SIGNOUT_REDIRECT_URI:
                    baseUrl + (process.env.VUE_APP_OIDC_SIGNOUT_REDIRECT_URI.startsWith('/') ? process.env.VUE_APP_OIDC_SIGNOUT_REDIRECT_URI : '/' + process.env.VUE_APP_OIDC_SIGNOUT_REDIRECT_URI),
                OIDC_SCOPE: process.env.VUE_APP_OIDC_SCOPE || 'openid profile email splapi1.scope',
            });
        }
    },

    toggleLanguage(item) {
        let lang = null;
        if (item) {
            lang = item;
        } else {
            let code = store.state.locale;

            if (localStorage.getItem('i18n_locale')){
                code = localStorage.getItem('i18n_locale');
            }

            item = store.state.countryList.find((d) => d.code === code);
            if (item) {
                lang = item;
            }
        }

        if (!lang) {
            lang = store.state.countryList.find((d) => d.code === 'en');
        }

        store.commit('toggleLocale', lang.code);
        return lang;
    },

    toggleMode(mode) {
        if (!mode) {
            let val = localStorage.getItem('dark_mode'); //light|dark|system
            mode = val;
            if (!val) {
                mode = 'light';
            }
        }
        store.commit('toggleDarkMode', mode || 'light');
        return mode;
    },

    async initializeOIDC() {
        if (!this.oidcManager) {
            return null;
        }

        try {
            let user = await this.oidcManager.getUser();

            if (!user) {
                try {
                    user = await this.oidcManager.signinSilent();
                } catch (silentError) {
                    return null;
                }
            } else if (user.expired) {
                try {
                    user = await this.oidcManager.signinSilent();
                } catch (renewError) {
                    return null;
                }
            }

            if (user && user.access_token && !user.expired) {
                this.setOIDCUser(user);

                if (window.store || store) {
                    const storeInstance = window.store || store;
                    await storeInstance.dispatch('auth/oidcLoginSuccess', user);
                } else {
                    console.warn('⚠️ Store not available for oidcLoginSuccess dispatch');
                }

                window.dispatchEvent(new CustomEvent('oidcUserChanged', { detail: user }));

                return user;
            }

            return null;
        } catch (error) {
            console.error('❌ OIDC initialization error:', error);
            return null;
        }
    },

    async initOIDC(config) {
        try {
            const { UserManager } = await import('oidc-client-ts');

            const oidcConfig = {
                authority: config.OIDC_AUTHORITY,
                client_id: config.OIDC_CLIENT_ID,
                redirect_uri: config.OIDC_REDIRECT_URI,
                response_type: 'code',
                scope: config.OIDC_SCOPE,
                automaticSilentRenew: true,
                silent_redirect_uri: config.OIDC_SILENT_REDIRECT_URI || config.OIDC_REDIRECT_URI,
                post_logout_redirect_uri: config.OIDC_SIGNOUT_REDIRECT_URI || config.OIDC_REDIRECT_URI,
                loadUserInfo: true,
                checkSessionInterval: 10000,
                silentRequestTimeout: 10000,
            };

            this.oidcManager = new UserManager(oidcConfig);
            window.$appSetting.oidcManager = this.oidcManager;

            this.oidcManager.events.addUserLoaded((user) => {
                this.setOIDCUser(user);
                window.dispatchEvent(new CustomEvent('oidcUserChanged', { detail: user }));
            });

            this.oidcManager.events.addUserUnloaded(() => {
                this.setOIDCUser(null);
                window.dispatchEvent(new CustomEvent('oidcUserChanged', { detail: null }));
            });

            this.oidcManager.events.addAccessTokenExpired(() => {
                // token expired
            });

            return this.oidcManager;
        } catch (error) {
            console.error('❌ Failed to initialize OIDC:', error);
            throw error;
        }
    },

    isOIDCAuthenticated() {
        return !!(this.oidcUser && this.oidcUser.access_token && !this.oidcUser.expired);
    },

    getOIDCToken() {
        return this.isOIDCAuthenticated() ? this.oidcUser.access_token : null;
    },

    async oidcLogin() {
        if (this.oidcManager) {
            await this.oidcManager.signinRedirect();
        }
    },

    async oidcLogout() {
        if (this.oidcManager) {
            await this.oidcManager.signoutRedirect();
        }
    },

    setOIDCUser(user) {
        this.oidcUser = user;
        window.$appSetting.oidcUser = user;
    },
};
