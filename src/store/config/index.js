import axios from 'axios';

export default {
    namespaced: true,
    state() {
        return {
            transactionApiUrl: '',
        }
    },
    mutations: {
        setTransactionApiUrl(state, url) {
            state.transactionApiUrl = url;
            localStorage.setItem('transactionApiUrl', url);
        }
    },
    actions: {
        fetchTransactionApiUrl({ commit }) {
            const baseUrl = window.location.origin + '/carform';
            axios.get(`${baseUrl}/app-config.json`).then(response => {
                commit('setTransactionApiUrl', response.data["TRANSACTION_API_URL"]);
            }).catch(error => {
                console.error('Failed to fetch API URL', error);
            });
        }
    },
    getters: {
        getTransactionApiUrl(state) {
            var localStorageUrl = localStorage.getItem('transactionApiUrl');

            if (localStorageUrl)
                return localStorageUrl;
            
            return state.transactionApiUrl;
        }
    }
};
