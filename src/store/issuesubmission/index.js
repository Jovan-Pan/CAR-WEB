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
        async GetProduct(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/MasterData/GetTPRODUCT?plant=${payload.plant}&Userid=${payload.Userid}`;
    
                const response = await globals.$axios.get(url);
                if (!response.data.success) {
                    toast.error(response.data.message)
                    return;
                }
                else if(response.data.content == null || response.data.content.length == 0){
                    toast.warning(`Product Not Found in MDM, cek master Data Product And SMN Product PIC`);
                }
                return response.data.content;
            }
            catch (e) {
                if (e.response) {
                    if (e.response.status === 404) {
                        toast.warning(`Product Not Found in MDM, cek master Data Product And SMN Product PIC`);
                        return false;
                    }
                }
    
                toast.error(e.message)
            }
            finally {
                globals.$store.commit('triggerLoading', false)
            }
        },
        async GetMatGrp(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/MasterData/GetMatGrp`;
    
                const response = await globals.$axios.post(url, payload, {
                    headers: {
                      'Content-Type': 'multipart/form-data'
                    }
                  });
                if (!response.data.success) {
                    toast.error(response.data.message)
                    return;
                }
                return response.data.content;
            }
            catch (e) {
                if (e.response) {
                    if (e.response.status === 404) {
                        toast.warning(`Model Not Found in MDM, cek master Data Material And Material Product Is Assign To Your user Id`);
                        return false;
                    }
                }
    
                toast.error(e.message)
            }
            finally {
                globals.$store.commit('triggerLoading', false)
            }
        },
        async GetMatType(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/MasterData/GetMatType?plant=${payload.plant}`;
    
                const response = await globals.$axios.get(url);
                if (!response.data.success) {
                    toast.error(response.data.message)
                    return;
                }
                else if(response.data.content == null || response.data.content.length == 0){
                    toast.warning(`Material Type Not Found in MDM, cek master Data Material Type`);
                }
                return response.data.content;
            }
            catch (e) {
                if (e.response) {
                    if (e.response.status === 404) {
                        toast.warning(`Material Type Not Found in MDM, cek master Data Material Type`);
                        return false;
                    }
                }
    
                toast.error(e.message)
            }
            finally {
                globals.$store.commit('triggerLoading', false)
            }
        },
        async getMaterial(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/MasterData/getMaterial`;
    
                const response = await globals.$axios.post(url, payload, {
                    headers: {
                      'Content-Type': 'multipart/form-data'
                    }
                  });
                if (!response.data.success) {
                    toast.error(response.data.message)
                    return;
                }
                return response.data.content;
            }
            catch (e) {
                if (e.response) {
                    if (e.response.status === 404) {
                        // toast.warning(`SAP Code Not Found in MDM, cek master Data Material And Material Product Is Assign To Your user Id`);
                        return false;
                    }
                }
    
                toast.error(e.message)
            }
            finally {
                globals.$store.commit('triggerLoading', false)
            }
        },
        async GetNCCategory(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/MasterData/GetNCCategory`;
    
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
                        toast.warning(`Data Not Found in MDM`);
                        return false;
                    }
                }
    
                toast.error(e.message)
            }
            finally {
                globals.$store.commit('triggerLoading', false)
            }
        }, 
        async GetSystemDeptVsUser(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/MasterData/GetSystemDeptVsUser?plant=${payload.plant}&Userid=${payload.Userid}`;
    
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
                        toast.warning(`Data Not Found`);
                        return false;
                    }
                }
    
                toast.error(e.message)
            }
            finally {
                globals.$store.commit('triggerLoading', false)
            }
        },
        async GetVendor(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/MasterData/GetVendor?plant=${payload.plant}`;
    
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
                        toast.warning(`Data Not Found`);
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
            var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/IssueSubmission/ProcessSubmit'
            const response = await globals.$axios.post(url, payload, {
              headers: {
                'Content-Type': 'multipart/form-data'
              }
            });
      
            return response.data;
          },
    }
}
