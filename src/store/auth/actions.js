import { globals } from '@/main';
import { useToast } from 'vue-toastification';
import store from '../../store';

const toast = useToast();

async function loginBase(context, payload, url, requestData) {
    try {
        globals.$store.commit('triggerLoading', true);

        const response = await globals.$axios.post(url, requestData);
        const responseData = response.data.content;

        if (!response.data.success) {
            toast.warning(response.data.message);

            return;
        }

        handleResponse(context, payload, responseData);
    } catch (e) {
        toast.error(e.response.data.message);
    } finally {
        globals.$store.commit('triggerLoading', false);
    }
}

function handleResponse(context, payload, responseData) {
    if (!responseData.useID) {
        return;
    }
    context.commit('setUserSession', {
        userId: responseData.useID,
        userName: responseData.useNam,
        userDep: responseData.useDep,
        plant: payload.plant,
        userEmail: responseData.useEmail,
        vendor: responseData.vendor,
        vendorDescription: responseData.vendorDescription
    });
}

export default {
    async login(context, payload) {
        const url = store.getters['config/getTransactionApiUrl'] + '/api/Account/Login';
        const data = {
            'UseID': payload.userId,
            'UsePass': payload.password,
            'Plant': payload.plant
        };

        await loginBase(context, payload, url, data);
    },
    // OIDC login action (redirects after setting session)
    async oidcLoginSuccess(context, oidcUser) {
        const profile = oidcUser.profile || {};
        const userId = profile.sub || profile.email;

        // Preserve user-selected plant from cookie if it exists; fall back to OIDC profile plant
        const savedCookie = window.$cookies.get('carformUserData' + userId);
        const plant = savedCookie?.plant || profile.plant;

        context.commit('setUserSession', {
            userId,
            userName: profile.name || profile.email,
            userDep: profile.department || '',
            plant,
            userEmail: profile.email
        });

        // Fetch vendor info for SSO users — not included in OIDC profile claims
        if (plant && userId) {
            try {
                const url = store.getters['config/getTransactionApiUrl'] + '/api/MasterData/GetUserVendorInfo';
                const response = await globals.$axios.get(url, { params: { plant, userId } });
                if (response.data.success && response.data.content) {
                    context.commit('setUserSession', {
                        vendor: response.data.content.vendorcode,
                        vendorDescription: response.data.content.vendorname
                    });
                }
            } catch {
                // Non-vendor users won't have vendor info — that's fine
            }
        }
    },
    // OIDC silent session refresh — updates Vuex state without redirecting.
    // Used during App.vue initialization so stale persisted state is replaced
    // before any page component mounts and makes API calls.
    async oidcSilentRefresh(context, oidcUser) {
        const profile = oidcUser.profile || {};
        const userId = profile.sub || profile.email;

        const savedCookie = window.$cookies.get('carformUserData' + userId);
        const plant = savedCookie?.plant || profile.plant;

        context.commit('setUserSession', {
            userId,
            userName: profile.name || profile.email,
            userDep: profile.department || '',
            plant,
            userEmail: profile.email,
            skipRedirect: true
        });

        // Fetch vendor info for SSO users — not included in OIDC profile claims
        if (plant && userId) {
            try {
                const url = store.getters['config/getTransactionApiUrl'] + '/api/MasterData/GetUserVendorInfo';
                const response = await globals.$axios.get(url, { params: { plant, userId } });
                if (response.data.success && response.data.content) {
                    context.commit('setUserSession', {
                        vendor: response.data.content.vendorcode,
                        vendorDescription: response.data.content.vendorname
                    });
                }
            } catch {
                // Non-vendor users won't have vendor info — that's fine
            }
        }
    },
    async regenerateTokenForUser(context) {
        try {
            const url = store.getters['config/getTransactionApiUrl'] + '/api/Account/RegenerateTokenForUser';

            const response = await globals.$axios.post(url);

            if (!response.data.success)
                await context.dispatch('logout');
        } catch {
            await context.dispatch('logout');
        }
    },
    checkSession(context) {
        context.commit('getUserSession');
    },
    async logout(context) {
        try {
            const url = store.getters['config/getTransactionApiUrl'] + '/api/Account/Logout';
            await globals.$axios.post(url);

            context.commit('clearUserSession');
        } catch (e) {
            toast.error(e.message);
        }
    }
};
