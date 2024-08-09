import { globals } from '@/main';
import { useToast } from 'vue-toastification';
import store from '../../store';

const toast = useToast()

export default {
    async retrieveMenuSetting(_, payload) {
        try {
            globals.$store.commit('triggerLoading', true);

            let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/MasterData/GetMenuSetting/${payload}`;

            const response = await globals.$axios.get(url);

            if (!response.data.success) {
                toast.error(response.data.message)
                return;
            }

            return response.data.content;
        }
        catch (e) {
            if (e.response) {
                if (e.response.status === 404) {
                    toast.error("Your Account have no access to the system, please maintain authorization in MDM");
                    await store.dispatch('logout');
                    return false;
                }
            }

            toast.error(e.message)
        }
        finally {
            globals.$store.commit('triggerLoading', false)
        }
    },
    async getPlantListForCRCUSystemByUserId(context, payload){
        const url = store.getters['config/getTransactionApiUrl'] + `/api/MasterData/GetPlantListForCRCUSystemByUserId?userId=${payload}`;

        const response = await globals.$axios.get(url);
        if (!response.data.success) {
            toast.warning(response.data.message)

            return;
        }

        return response.data.content;
    },
}
