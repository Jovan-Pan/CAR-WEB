import { globals } from '@/main';
import router from '../../router';
import { useToast } from 'vue-toastification';
import store from '../../store';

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
        async sendemail(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/SendMailSetting/sendemail'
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
    }
}
