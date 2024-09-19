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
        async GetRootCauseCategory(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/RootCause/GetRootCauseCategory`;
    
                const response = await globals.$axios.post(url,payload, {
                    headers: {
                      'Content-Type': 'multipart/form-data'
                    }
                  });
                if (!response.data.success) {
                    toast.error(response.data.message)
                    return;
                }
                // else if(response.data.content == null || response.data.content.length == 0){
                //     toast.warning(`Data Not Found in Root Cause Category `);
                // }
                return response.data.content;
            }
            catch (e) {
                if (e.response) {
                    if (e.response.status === 404) {
                        toast.warning(`Data Not Found in Root Cause Category`);
                        return false;
                    }
                }
    
                toast.error(e.message)
            }
            finally {
                globals.$store.commit('triggerLoading', false)
            }
        },
        
        async InsertNewRootCauseCategory(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/RootCause/InsertNewRootCauseCategory`;
    
                const response = await globals.$axios.post(url,payload, {
                    headers: {
                      'Content-Type': 'multipart/form-data'
                    }
                  });
                if (!response.data.success) {
                    toast.error(response.data.message)
                    return;
                }
                else if(response.data.content == null || response.data.content.length == 0){
                    toast.success('Root Cause Category saved successfully');
                }
                return response.data.content;
            }
            catch (e) {
                if (e.response) {
                    if (e.response.status === 404) {
                        toast.warning(`Table Not Found in Root Cause Category`);
                        return false;
                    }
                }
    
                toast.error(e.message)
            }
            finally {
                globals.$store.commit('triggerLoading', false)
            }
        },
        async UpdateNewRootCauseCategory(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/RootCause/UpdateNewRootCauseCategory`;
    
                const response = await globals.$axios.post(url,payload, {
                    headers: {
                      'Content-Type': 'multipart/form-data'
                    }
                  });
                console.log(response);
                if (!response.data.success) {
                    toast.error(response.data.message)
                    return;
                }
                else if(response.data.content == null || response.data.content.length == 0){
                    toast.success('Root Cause Category Update successfully');
                }
                return response.data.content;
            }
            catch (e) {
                if (e.response) {
                    if (e.response.status === 404) {
                        toast.warning(`Table Not Found in Root Cause Category`);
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
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/RootCause/DataDelete`;
    
                const response = await globals.$axios.post(url,payload, {
                    headers: {
                      'Content-Type': 'multipart/form-data'
                    }
                  });
                console.log(response);
                if (!response.data.success) {
                    toast.error(response.data.message)
                    return;
                }
                else if(response.data.content == null || response.data.content.length == 0){
                    toast.success('Root Cause Category Deleted successfully');
                }
                return response.data.content;
            }
            catch (e) {
                if (e.response) {
                    if (e.response.status === 404) {
                        toast.warning(`Table Not Found in Root Cause Category`);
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
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/RootCause/DataRecover`;
    
                const response = await globals.$axios.post(url,payload, {
                    headers: {
                      'Content-Type': 'multipart/form-data'
                    }
                  });
                console.log(response);
                if (!response.data.success) {
                    toast.error(response.data.message)
                    return;
                }
                else if(response.data.content == null || response.data.content.length == 0){
                    toast.success('Root Cause Category Recover successfully');
                }
                return response.data.content;
            }
            catch (e) {
                if (e.response) {
                    if (e.response.status === 404) {
                        toast.warning(`Table Not Found in Root Cause Category`);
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
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/RootCause/DataPermDelete`;
    
                const response = await globals.$axios.post(url,payload, {
                    headers: {
                      'Content-Type': 'multipart/form-data'
                    }
                  });
                console.log(response);
                if (!response.data.success) {
                    toast.error(response.data.message)
                    return;
                }
                else if(response.data.content == null || response.data.content.length == 0){
                    toast.success('Root Cause Category Deleted permanent successfully');
                }
                return response.data.content;
            }
            catch (e) {
                if (e.response) {
                    if (e.response.status === 404) {
                        toast.warning(`Table Not Found in Root Cause Category`);
                        return false;
                    }
                }
    
                toast.error(e.message)
            }
            finally {
                globals.$store.commit('triggerLoading', false)
            }
        },
        async Template(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/RootCause/Template`;
        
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
                link.setAttribute('download', 'Root Cause Category.xlsx'); // Filename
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
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/RootCause/Import?Userid=${payload.Userid}`;
        
                const response = await globals.$axios.post(url,payload, {
                    headers: {
                        'Content-Type': 'multipart/form-data'
                    }
                });
        
                if (!response.data.success) {
                    toast.error(response.data.message)
                    return;
                }
                else if(response.data.content == null || response.data.content.length == 0){
                    toast.success('Root Cause Category Upload successfully');
                }
                return response.data.content;
            } catch (e) {
                toast.error(e.message);
            } finally {
                globals.$store.commit('triggerLoading', false);
            }
        }
    }
}
