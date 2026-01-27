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
    async GetGlobalsetting(_, payload) {
        try {
            globals.$store.commit('triggerLoading', true);
            let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/MasterData/GetDataGlobalSetting?plant=${payload.plant}&settingID=${payload.settingID}`;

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
                    toast.error(`Global Setting ${payload.settingID} not Found in MDM`);
                    return false;
                }
            }

            toast.error(e.message)
        }
        finally {
            globals.$store.commit('triggerLoading', false)
        }
    },
    async GetFormAuthorize(_, payload) {
        try {
            globals.$store.commit('triggerLoading', true);
            let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/MasterData/GetFormAuthorize`;

            const response = await globals.$axios.post(url, payload, {
                headers: {
                  'Content-Type': 'application/json'
                }
              });
            if (!response.data.success) {
                toast.error(response.data.message)
                return;
            }
            return response.data.content;
        }
        catch (e) {
            toast.error(e.message)
        }
        finally {
            globals.$store.commit('triggerLoading', false)
        }
    },
    async GetisSpAdmin(_, payload) {
        try {
            globals.$store.commit('triggerLoading', true);
            let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/MasterData/GetisSpAdmin`;

            const response = await globals.$axios.post(url, payload, {
                headers: {
                  'Content-Type': 'application/json'
                }
              });
            if (!response.data.success) {
                toast.error(response.data.message)
                return;
            }
            return response.data.content;
        }
        catch (e) {
            toast.error(e.message)
        }
        finally {
            globals.$store.commit('triggerLoading', false)
        }
    },
    async GetisSpAdminVoid(_, payload) {
        try {
            globals.$store.commit('triggerLoading', true);
            let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/MasterData/GetisSpAdminVoid`;

            const response = await globals.$axios.post(url, payload, {
                headers: {
                  'Content-Type': 'application/json'
                }
              });
            if (!response.data.success) {
                toast.error(response.data.message)
                return;
            }
            return response.data.content;
        }
        catch (e) {
            toast.error(e.message)
        }
        finally {
            globals.$store.commit('triggerLoading', false)
        }
    },
}
