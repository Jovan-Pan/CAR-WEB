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
        async GetDynamicFlowConfiguration(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/DynamicFlowConfiguration/GetDynamicFlowConfiguration?search=${payload.search}&searchFTADV=${payload.searchFTADV}&searchADV=${payload.searchADV}&delflag=${payload.delflag}&plant=${payload.plant}`;
    
                const response = await globals.$axios.get(url);
                if (!response.data.success) {
                    toast.error(response.data.message)
                    return;
                }
                // else if(response.data.content == null || response.data.content.length == 0){
                //     toast.warning(`Data Not Found in DynamicFlowConfiguration `);
                // }
                return response.data.content;
            }
            catch (e) {
                if (e.response) {
                    if (e.response.status === 404) {
                        toast.warning(`Data Not Found in DynamicFlowConfiguration`);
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
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/DynamicFlowConfiguration/InsertNewData`;
                
                const response = await globals.$axios.post(url, payload);
                if (!response.data.success) {
                    toast.error(response.data.message)
                    return;
                }
                else if(response.data.content == null || response.data.content.length == 0){
                    toast.success('DynamicFlowConfiguration saved successfully');
                }
                
                return response.data.content;
            } 
            catch (e) {
                if (e.response) {
                    if (e.response.status === 404) {
                        toast.warning(`Data Not Found in DynamicFlowConfiguration`);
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
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/DynamicFlowConfiguration/UpdateData`;
    
                const response = await globals.$axios.post(url,payload);

                if (!response.data.success) {
                    toast.error(response.data.message)
                    return;
                }
                else if(response.data.content == null || response.data.content.length == 0){
                    toast.success('DynamicFlowConfiguration Update successfully');
                }
                return response.data.content;
            }
            catch (e) {
                if (e.response) {
                    if (e.response.status === 404) {
                        toast.warning(`Table Not Found in DynamicFlowConfiguration`);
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
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/DynamicFlowConfiguration/DataDelete`;
    
                const response = await globals.$axios.post(url,payload);

                if (!response.data.success) {
                    toast.error(response.data.message)
                    return;
                }
                else if(response.data.content == null || response.data.content.length == 0){
                    toast.success('DynamicFlowConfiguration Deleted successfully');
                }
                return response.data.content;
            }
            catch (e) {
                if (e.response) {
                    if (e.response.status === 404) {
                        toast.warning(`Table Not Found in DynamicFlowConfiguration`);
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
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/DynamicFlowConfiguration/DataRecover`;
    
                const response = await globals.$axios.post(url,payload);

                if (!response.data.success) {
                    toast.error(response.data.message)
                    return;
                }
                else if(response.data.content == null || response.data.content.length == 0){
                    toast.success('DynamicFlowConfiguration Recover successfully');
                }
                return response.data.content;
            }
            catch (e) {
                if (e.response) {
                    if (e.response.status === 404) {
                        toast.warning(`Table Not Found in DynamicFlowConfiguration`);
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
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/DynamicFlowConfiguration/DataPermDelete`;
    
                const response = await globals.$axios.post(url,payload);

                if (!response.data.success) {
                    toast.error(response.data.message)
                    return;
                }
                else if(response.data.content == null || response.data.content.length == 0){
                    toast.success('DynamicFlowConfiguration Deleted permanent successfully');
                }
                return response.data.content;
            }
            catch (e) {
                if (e.response) {
                    if (e.response.status === 404) {
                        toast.warning(`Table Not Found in DynamicFlowConfiguration`);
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
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/DynamicFlowConfiguration/Template`;
        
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
                link.setAttribute('download', 'DynamicFlowConfiguration.xlsx'); // Filename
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
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/DynamicFlowConfiguration/Import?UserId=${payload.UserId}`;
        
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
                // toast.success('DynamicFlowConfiguration uploaded successfully');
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