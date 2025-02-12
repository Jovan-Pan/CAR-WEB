import { globals } from '@/main';
import router from '../../router';
import { useToast } from 'vue-toastification';
import store from '..';

const toast = useToast()

export default {
    namespaced: true,
    state() {
        return {
            
        }
    },
    mutations: {

    },
    getters: {
        
    },
    actions: {
        async GetDynamicFormConfiguration(_, payload) {
            try {
                debugger
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + 
                `/api/DynamicFormConfiguration/GetDynamicFormConfiguration`
                const response = await globals.$axios.get(url);
                if (!response.data.success) {
                    toast.error(response.data.message)
                    return;
                }
                // else if(response.data.content == null || response.data.content.length == 0){
                //     toast.warning(`Data Not Found in DynamicFormConfiguration `);
                // }
                return response.data.content;
            }
            catch (e) {
                if (e.response) {
                    if (e.response.status === 404) {
                        toast.warning(`Data Not Found in DynamicFormConfiguration`);
                        return false;
                    }
                }
    
                toast.error(e.message)
            }
            finally {
                globals.$store.commit('triggerLoading', false)
            }
        },
        async ProcessSubmit(_, payload) {
            try {
                debugger
                globals.$store.commit('triggerLoading', true);
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/DynamicNewForm/ProcessSubmit'
                const response = await globals.$axios.post(url, payload, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
                });
                return response.data;
            }
            catch (e) {
                toast.error(e.message)
            }
            finally {
                globals.$store.commit('triggerLoading', false)
            }
        },

        async issuerMngUpdate(_, payload) {
            globals.$store.commit('triggerLoading', true);
            var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/DynamicNewForm/issuerMngUpdate'
            const response = await globals.$axios.post(url, payload, {
                headers: {
                'Content-Type': 'multipart/form-data'
                }
            });
            globals.$store.commit('triggerLoading', false)
            return response.data;
            
            },
    }
}