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
        async GetPossibleHazards(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/PossibleHazards/GetPossibleHazards?search=${payload.search}&searchADV=${payload.searchADV}&delflag=${payload.delflag}&plant=${[payload.plant]}`;
    
                const response = await globals.$axios.get(url);
                if (!response.data.success) {
                    toast.error(response.data.message)
                    return;
                }
                // else if(response.data.content == null || response.data.content.length == 0){
                //     toast.warning(`Data Not Found in PossibleHazards `);
                // }
                return response.data.content;
            }
            catch (e) {
                if (e.response) {
                    if (e.response.status === 404) {
                        toast.warning(`Data Not Found in PossibleHazards`);
                        return false;
                    }
                }
    
                toast.error(e.message)
            }
            finally {
                globals.$store.commit('triggerLoading', false)
            }
        },
        async InsertNewData(_,payload) {
            try {
                globals.$store.commit('triggerLoading',true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/PossibleHazards/InsertNewData`;
                
                const response = await globals.$axios.post(url, payload);
                if (!response.data.success) {
                    toast.error(response.data.message)
                    return;
                }
                else if(response.data.content == null || response.data.content.length == 0){
                    toast.success('PossibleHazards saved successfully');
                }
                
                return response.data.content;
            } 
            catch (e) {
                if (e.response) {
                    if (e.response.status === 404) {
                        toast.warning(`Data Not Found in PossibleHazards`);
                        return false;
                    }
                }
                toast.error(e.message)
            }
            finally {
                globals.$store.commit('triggerLoading', false)
            }
        },
        async UpdateData(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/PossibleHazards/UpdateData`;
    
                const response = await globals.$axios.post(url,payload);

                if (!response.data.success) {
                    toast.error(response.data.message)
                    return;
                }
                else if(response.data.content == null || response.data.content.length == 0){
                    toast.success('PossibleHazards Update successfully');
                }
                return response.data.content;
            }
            catch (e) {
                if (e.response) {
                    if (e.response.status === 404) {
                        toast.warning(`Table Not Found in PossibleHazards`);
                        return false;
                    }
                }
    
                toast.error(e.message)
            }
            finally {
                globals.$store.commit('triggerLoading', false)
            }
        },
        async DataDelete(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/PossibleHazards/DataDelete`;
    
                const response = await globals.$axios.post(url,payload);

                if (!response.data.success) {
                    toast.error(response.data.message)
                    return;
                }
                else if(response.data.content == null || response.data.content.length == 0){
                    toast.success('PossibleHazards Deleted successfully');
                }
                return response.data.content;
            }
            catch (e) {
                if (e.response) {
                    if (e.response.status === 404) {
                        toast.warning(`Table Not Found in PossibleHazards`);
                        return false;
                    }
                }
    
                toast.error(e.message)
            }
            finally {
                globals.$store.commit('triggerLoading', false)
            }
        },
        async DataRecover(_, payload) { 
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/PossibleHazards/DataRecover`;
    
                const response = await globals.$axios.post(url,payload);

                if (!response.data.success) {
                    toast.error(response.data.message)
                    return;
                }
                else if(response.data.content == null || response.data.content.length == 0){
                    toast.success('PossibleHazards Recover successfully');
                }
                return response.data.content;
            }
            catch (e) {
                if (e.response) {
                    if (e.response.status === 404) {
                        toast.warning(`Table Not Found in PossibleHazards`);
                        return false;
                    }
                }
    
                toast.error(e.message)
            }
            finally {
                globals.$store.commit('triggerLoading', false)
            }
        },
        async DataPermDelete(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/PossibleHazards/DataPermDelete`;
    
                const response = await globals.$axios.post(url,payload);

                if (!response.data.success) {
                    toast.error(response.data.message)
                    return;
                }
                else if(response.data.content == null || response.data.content.length == 0){
                    toast.success('PossibleHazards Deleted permanent successfully');
                }
                return response.data.content;
            }
            catch (e) {
                if (e.response) {
                    if (e.response.status === 404) {
                        toast.warning(`Table Not Found in PossibleHazards`);
                        return false;
                    }
                }
    
                toast.error(e.message)
            }
            finally {
                globals.$store.commit('triggerLoading', false)
            }
        },
        async Template(_) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/PossibleHazards/Template`;
        
                const response = await globals.$axios.get(url, {
                    responseType: 'blob', // Important for handling binary data like files
                    headers: {
                        'Content-Type': 'application/json' // Adjust this if you're sending any data in the request
                    }
                });
        
                // Handle file download
                const blob = new Blob([response.data], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
                const downloadUrl = window.URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = downloadUrl;
                link.setAttribute('download', 'PossibleHazards.xlsx'); // Filename
                document.body.appendChild(link);
                link.click();
                link.remove();
        
            } catch (e) {
                toast.error(e.message);
            } finally {
                globals.$store.commit('triggerLoading', false);
            }
        },
        async Import(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/PossibleHazards/Import?UserId=${payload.UserId}`;
        
                const formData = new FormData();
                formData.append('file', payload.file);
        
                const response = await globals.$axios.post(url, formData, {
                    headers: {
                        'Content-Type': 'multipart/form-data'
                    }
                });
        
                const importResult = response.data && response.data[0];

            if (!importResult.success) {
                toast.error(importResult.message);
                return importResult;
            } else if (importResult.dataInvalid && importResult.dataInvalid.length > 0) {
                // Return the response to the component to handle invalid data
                return importResult;
            } else {
                // toast.success('PossibleHazards uploaded successfully');
                return importResult;
            }
            } catch (e) {
                toast.error(e.message);
            } finally {
                globals.$store.commit('triggerLoading', false);
            }
        }
    }
}