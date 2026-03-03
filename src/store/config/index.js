import axios from 'axios';

export default {
    namespaced: true,
    state() {
        return {
            transactionApiUrl: '',
            enableSSO: false
        }
    },
    mutations: {
        setTransactionApiUrl(state, url) {
            state.transactionApiUrl = url;
            localStorage.setItem('transactionApiUrl', url);
        },
        setEnableSSO(state, enable) {
            state.enableSSO = enable;
            localStorage.setItem('enableSSO', enable);
        }
    },
    actions: {
        async fetchAndSetConfig({ commit }) {
            try {
                const baseUrl = window.location.origin + '/carform';
                const response = await axios.get(`${baseUrl}/app-config.json`);
                commit('setTransactionApiUrl', response.data["TRANSACTION_API_URL"]);
                commit('setEnableSSO', response.data["ENABLE_SSO"]);
            } catch (error) {
                console.error('Failed to fetch API URL', error);
            }
        }
    },
    getters: {
        getTransactionApiUrl(state) {
            var localStorageUrl = localStorage.getItem('transactionApiUrl');

            if (localStorageUrl)
                return localStorageUrl;
            
            return state.transactionApiUrl;
        },
        getEnableSSO(state) {
            const localStorageEnableSSO = localStorage.getItem('enableSSO');

            if (localStorageEnableSSO)
                return localStorageEnableSSO === 'true';
            
            return state.enableSSO;
        }
    }
};
