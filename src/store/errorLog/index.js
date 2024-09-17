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
        async getUserStatusAuthorize(_, payload) {
            try {
                if(payload.plant){
                    globals.$store.commit('triggerLoading', true);
                    let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/MasterData/getUserStatusAuthorize?plant=${payload.plant}&Userid=${payload.Userid}`;
        
                    const response = await globals.$axios.get(url);
                    if (!response.data.success) {
                        toast.error(response.data.message)
                        return;
                    }
                    return response.data.content;
                }
            }
            catch (e) {
                toast.error(e.message)
            }
            finally {
                globals.$store.commit('triggerLoading', false)
            }
        },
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
