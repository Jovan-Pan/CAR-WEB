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
        async getdata(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                console.log(payload)
                var url = globals.$store.getters['config/getTransactionApiUrl'] 
                + '/api/ErrorLog/GetDataReport?startDate=' 
                + payload.startdate + '&endDate=' + payload.enddate
                const response = await globals.$axios.post(url,payload);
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
