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
        async GetDataNcTextSentence(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/NcTextSentence/GetDataNcTextSentence?search=${payload.search}&searchADV=${payload.searchADV}&delflag=${payload.delflag}`;
    
                const response = await globals.$axios.get(url);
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
                        toast.warning(`Data Not Found in NcTextSentence`);
                        return false;
                    }
                }
    
                toast.error(e.message)
            }
            finally {
                globals.$store.commit('triggerLoading', false)
            }
        },
        async InsertDataNcTextSentence(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/NcTextSentence/InsertDataNcTextSentence`;
    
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
                    toast.success('NcTextSentence saved successfully');
                }
                return response.data.content;
            }
            catch (e) {
                if (e.response) {
                    if (e.response.status === 404) {
                        toast.warning(`Table Not Found in NcTextSentence`);
                        return false;
                    }
                }
    
                toast.error(e.message)
            }
            finally {
                globals.$store.commit('triggerLoading', false)
            }
        },
        async UpdateDataNcTextSentence(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/NcTextSentence/UpdateDataNcTextSentence`;
    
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
                    toast.success('NcTextSentence Update successfully');
                }
                return response.data.content;
            }
            catch (e) {
                if (e.response) {
                    if (e.response.status === 404) {
                        toast.warning(`Table Not Found in NcTextSentence`);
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
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/NcTextSentence/DataDelete`;
    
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
                    toast.success('NcTextSentence Deleted successfully');
                }
                return response.data.content;
            }
            catch (e) {
                if (e.response) {
                    if (e.response.status === 404) {
                        toast.warning(`Table Not Found in NcTextSentence`);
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
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/NcTextSentence/DataRecover`;
    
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
                    toast.success('NcTextSentence Recover successfully');
                }
                return response.data.content;
            }
            catch (e) {
                if (e.response) {
                    if (e.response.status === 404) {
                        toast.warning(`Table Not Found in NcTextSentence`);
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
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/NcTextSentence/DataPermDelete`;
    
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
                    toast.success('NcTextSentence Deleted permanent successfully');
                }
                return response.data.content;
            }
            catch (e) {
                if (e.response) {
                    if (e.response.status === 404) {
                        toast.warning(`Table Not Found in NcTextSentence`);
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
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/NcTextSentence/Template`;
        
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
                link.setAttribute('download', 'NcTextSentence.xlsx'); // Filename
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
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/NcTextSentence/Import?Userid=${payload.Userid}`;
        
                // const formData = new FormData();
                // formData.append('file', payload.file);

                const response = await globals.$axios.post(url,payload, {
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
                    // toast.success('Root Cause Category uploaded successfully');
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