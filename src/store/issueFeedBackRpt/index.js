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
        async GetDataReport(_, payload) {
        var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/IssueFeedbackReport/GetDataReport'
        const response = await globals.$axios.post(url, payload, {
            responseType: 'multipart/form-data'
        });
    
        return response;
        },
        async GetTotalRecordForEachStts(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/IssueFeedbackReport/GetTotalRecordForEachStts`;
    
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
                toast.error(e.message)
            }
            finally {
                globals.$store.commit('triggerLoading', false)
            }
        },
        async GetDefDataShow(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/IssueFeedbackReport/GetDefDataShow`;
    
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
                toast.error(e.message)
            }
            finally {
                globals.$store.commit('triggerLoading', false)
            }
        },
        async GetFormNumberListFilter(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/IssueFeedbackReport/GetFormNumberListFilter`;
    
                const response = await globals.$axios.post(url, payload, {
                    headers: {
                      'Content-Type': 'application/x-www-form-urlencoded'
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
        async GetDeptListFilter(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/IssueFeedbackReport/GetDeptListFilter`;
    
                const response = await globals.$axios.post(url, payload, {
                    headers: {
                      'Content-Type': 'application/x-www-form-urlencoded'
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
        async GetprocecessGrpCodeFilter(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/IssueFeedbackReport/GetprocecessGrpCodeFilter`;
    
                const response = await globals.$axios.post(url, payload, {
                    headers: {
                      'Content-Type': 'application/x-www-form-urlencoded'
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
        async GetproductListFilter(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/IssueFeedbackReport/GetproductListFilter`;
    
                const response = await globals.$axios.post(url, payload, {
                    headers: {
                      'Content-Type': 'application/x-www-form-urlencoded'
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
        async GetModelListFilter(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/IssueFeedbackReport/GetModelListFilter`;
    
                const response = await globals.$axios.post(url, payload, {
                    headers: {
                      'Content-Type': 'application/x-www-form-urlencoded'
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
        async GetMatTypeListFilter(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/IssueFeedbackReport/GetMatTypeListFilter`;
    
                const response = await globals.$axios.post(url, payload, {
                    headers: {
                      'Content-Type': 'application/x-www-form-urlencoded'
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
        async GetMaterialListFilter(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/IssueFeedbackReport/GetMaterialListFilter`;
    
                const response = await globals.$axios.post(url, payload, {
                    headers: {
                      'Content-Type': 'application/x-www-form-urlencoded'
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
        async GetVendorListFilter(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/IssueFeedbackReport/GetVendorListFilter`;
    
                const response = await globals.$axios.post(url, payload, {
                    headers: {
                      'Content-Type': 'application/x-www-form-urlencoded'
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
        async FilePreview(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/IssueFeedbackReport/FilePreview`;
    
                const response = await globals.$axios.post(url, payload, {
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    responseType: 'blob'
                });
                const fileType = response.data.type; 
                const fileURL = URL.createObjectURL(response.data);  
                if (fileType === 'application/pdf' || fileType.startsWith('image/') ) {
                    window.open(fileURL);
                } 
                else {
                    const link = document.createElement('a');
                    link.href = fileURL;
                    link.download = (payload.filename+'.'+payload.fileExt);
                    link.click();
                }
            }
            catch (e) {
                toast.error(e.message)
            }
            finally {
                globals.$store.commit('triggerLoading', false)
            }
        },
        async FileDownload(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/IssueFeedbackReport/FilePreview`;
    
                const response = await globals.$axios.post(url, payload, {
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    responseType: 'blob'
                });
                const fileType = response.data.type; 
                const fileURL = URL.createObjectURL(response.data);  
                const link = document.createElement('a');
                link.href = fileURL;
                link.download = (payload.filename+'.'+payload.fileExt);
                link.click();
            }
            catch (e) {
                toast.error(e.message)
            }
            finally {
                globals.$store.commit('triggerLoading', false)
            }
        },
        async GetFilesAttchment(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/IssueFeedbackReport/GetFilesAttchment`;
        
                const response = await globals.$axios.post(url, payload, {
                    headers: {
                        'Content-Type': 'application/json'
                    }
                });
        
                const files = response.data; 
                return files;
            }
            catch (e) {
                toast.error(e.message);
            }
            finally {
                globals.$store.commit('triggerLoading', false);
            }
        },
        async ProcessUpdate(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/IssueFeedbackReport/ProcessUpdate'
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
        async AllowAllDataToAcc(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                var url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/MasterData/AllowAllDataToAcc?userid=${payload.Userid}`
                const response = await globals.$axios.get(url)
                
                return response.data;
            }
            catch (e) {
                toast.error(e.message)
            }
            finally {
                globals.$store.commit('triggerLoading', false)
            }
        }
    }
}
