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
        async GetIssueFeedbackcolumn(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/DynamicFormConfiguration/GetIssueFeedbackcolumn`;
    
                const response = await globals.$axios.get(url);
                if (!response.data.success) {
                    toast.error(response.data.message)
                    return;
                }
                // else if(response.data.content == null || response.data.content.length == 0){
                //     toast.warning(`Data Not Found in DynamicFormConfiguration `);
                // }
                return response.data.content;
            }
            catch (e) {
                if (e.response) {
                    if (e.response.status === 404) {
                        toast.warning(`Data Not Found in DynamicFormConfiguration`);
                        return false;
                    }
                }
    
                toast.error(e.message)
            }
            finally {
                globals.$store.commit('triggerLoading', false)
            }
        },
        async TableMappingFieldName (_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/TableMappingFieldName/GetTableMappingFieldName?language=${payload.language}`;
    
                const response = await globals.$axios.get(url);
                if (!response.data.success) {
                    toast.error(response.data.message)
                    return;
                }
                // else if(response.data.content == null || response.data.content.length == 0){
                //     toast.warning(`Data Not Found in DynamicFormConfiguration `);
                // }
                return response.data.content;
            }
            catch (e) {
                if (e.response) {
                    if (e.response.status === 404) {
                        toast.warning(`Data Not Found in GetTableMappingFieldName`);
                        return false;
                    }
                }
    
                toast.error(e.message)
            }
            finally {
                globals.$store.commit('triggerLoading', false)
            }
        },
        async GetDynamicFormConfiguration(_, payload) {
            try {
                debugger
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + 
                `/api/DynamicFormConfiguration/GetDynamicFormConfiguration?language=${payload.language}` +
                `&Plant=${payload.Plant}` +
                `&userid=${payload.userid}` +
                `&search=${payload.search}` +
                `&searchADV=${payload.searchADV}` +
                `&delflag=${payload.delflag}` +
                `&formTypeAdv=${payload.formTypeAdv}` +
                `&fieldNameAdv=${payload.fieldNameAdv}` +
                `&fieldTypeAdv=${payload.fieldTypeAdv}` +
                `&fieldLengthAdv=${payload.fieldLengthAdv}` +
                `&mandatoryAdv=${payload.mandatoryAdv}` +
                `&fieldElementAdv=${payload.fieldElementAdv}` +
                `&optionDataResourceAdv=${payload.optionDataResourceAdv}` +
                `&dbResourceAdv=${payload.dbResourceAdv}` +
                `&queryAdv=${payload.queryAdv}` +
                `&dataOptionAdv=${payload.dataOptionAdv}` +
                `&sequenceAdv=${payload.sequenceAdv}`;
    
                const response = await globals.$axios.get(url);
                if (!response.data.success) {
                    toast.error(response.data.message)
                    return;
                }
                // else if(response.data.content == null || response.data.content.length == 0){
                //     toast.warning(`Data Not Found in DynamicFormConfiguration `);
                // }
                return response.data.content;
            }
            catch (e) {
                if (e.response) {
                    if (e.response.status === 404) {
                        toast.warning(`Data Not Found in DynamicFormConfiguration`);
                        return false;
                    }
                }
    
                toast.error(e.message)
            }
            finally {
                globals.$store.commit('triggerLoading', false)
            }
        },
        async GetTestingQueryResult(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + 
                `/api/DynamicFormConfiguration/GetTestingQueryResult`;
                const response = await globals.$axios.post(url,payload);
                if (!response.data.success) {
                    toast.error(response.data.message)
                    return;
                }
                else if(response.data.content == null || response.data.content.length == 0){
                    toast.warning(`Query doesnt have data `);
                }
                return response.data.content;
            }
            catch (e) {
                if (e.response) {
                    if (e.response.status === 404) {
                        toast.warning(`Data Not Found in DynamicFormConfiguration`);
                        return false;
                    }
                }
    
                toast.error(e.message)
            }
            finally {
                globals.$store.commit('triggerLoading', false)
            }
        },
        async InsertNewData(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/DynamicFormConfiguration/InsertNewData`;
    
                const response = await globals.$axios.post(url,payload)
                if (!response.data.success) {
                    toast.error(response.data.message)
                    return;
                }
                else if(response.data.content == null || response.data.content.length == 0){
                    toast.success(`DynamicFormConfiguration saved successfully`);
                }
                return response.data.content;
            }
            catch (e) {
                if (e.response) {
                    if (e.response.status === 404) {
                        toast.warning(`Data Not Found in DynamicFormConfiguration`);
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
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/DynamicFormConfiguration/UpdateData`;

                const response = await globals.$axios.post(url,payload);

                if (!response.data.success) {
                    toast.error(response.data.message)
                    return;
                }
                else if(response.data.content == null || response.data.content.length == 0){
                    toast.success('DynamicFormConfiguration Update successfully');
                }
                return response.data.content;
            }
            catch (e) {
                if (e.response) {
                    if (e.response.status === 404) {
                        toast.warning(`Table Not Found in DynamicFormConfiguration`);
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
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/DynamicFormConfiguration/DataDelete`;

                const response = await globals.$axios.post(url,payload);

                if (!response.data.success) {
                    toast.error(response.data.message)
                    return;
                }
                else if(response.data.content == null || response.data.content.length == 0){
                    toast.success('DynamicFormConfiguration Deleted successfully');
                }
                return response.data.content;
            }
            catch (e) {
                if (e.response) {
                    if (e.response.status === 404) {
                        toast.warning(`Table Not Found in DynamicFormConfiguration`);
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
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/DynamicFormConfiguration/DataRecover`;

                const response = await globals.$axios.post(url,payload);

                if (!response.data.success) {
                    toast.error(response.data.message)
                    return;
                }
                else if(response.data.content == null || response.data.content.length == 0){
                    toast.success('DynamicFormConfiguration Recover successfully');
                }
                return response.data.content;
            }
            catch (e) {
                if (e.response) {
                    if (e.response.status === 404) {
                        toast.warning(`Table Not Found in DynamicFormConfiguration`);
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
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/DynamicFormConfiguration/DataPermDelete`;

                const response = await globals.$axios.post(url,payload);

                if (!response.data.success) {
                    toast.error(response.data.message)
                    return;
                }
                else if(response.data.content == null || response.data.content.length == 0){
                    toast.success('DynamicFormConfiguration Deleted permanent successfully');
                }
                return response.data.content;
            }
            catch (e) {
                if (e.response) {
                    if (e.response.status === 404) {
                        toast.warning(`Table Not Found in DynamicFormConfiguration`);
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
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/DynamicFormConfiguration/Template`;
        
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
                link.setAttribute('download', 'DynamicFormConfiguration.xlsx'); // Filename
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
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/DynamicFormConfiguration/Import?UserId=${payload.UserId}`;
        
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
                // toast.success('DynamicFormConfiguration uploaded successfully');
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