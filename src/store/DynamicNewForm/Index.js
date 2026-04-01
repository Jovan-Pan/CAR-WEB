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
        async GetDynamicFormConfiguration(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + 
                `/api/DynamicNewForm/GetDynamicFormConfiguration?Plant=${payload.Plant}` + 
                `&userid=${payload.userid}` +
                `&language=${payload.language}` +
                `&Plant=${payload.Plant}`
                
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
        async getReason(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/MasterData/getReason?plant=${payload.plant}&reasontype=${payload.reasontype}`;
    
                const response = await globals.$axios.get(url);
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
        async GetSystemDeptVsUserDynamic(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/MasterData/GetSystemDeptVsUserDynamic?plant=${payload.plant}&Userid=${payload.Userid}`;
    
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
        async GetCurrency(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/MasterData/GetCurrency?plant=${payload.plant}`;
    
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
        async getProcessGrp(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/MasterData/getProcessGrp?plant=${payload.plant}`;
    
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
                        toast.warning(`Fail To Get Data Process Group `);
                        return false;
                    }
                }
    
                toast.error(e.message)
            }
            finally {
                globals.$store.commit('triggerLoading', false)
            }
        },
        async GetUsr(_, payload) {
            
                    try {
                        globals.$store.commit('triggerLoading', true);
                        let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/MasterData/GetUsr?Dept=${payload.Dept}&VendorCode=${payload.VendorCode}&Userplant=${[payload.plant]}`;
            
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
        async getImmidateActionList(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/ImmidateAction/getImmidateActionList?plant=${payload.plant}`;
    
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
        async getRootCauseList(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/RootCause/getRootCauseList?plant=${payload.plant}`;
    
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
                        toast.warning(`Fail To Get Data Root Cause`);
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
            try {
                globals.$store.commit('triggerLoading', true);
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/DynamicNewForm/ProcessSubmit'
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
        async issuerUpdate(_, payload) {
        globals.$store.commit('triggerLoading', true);
        var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/DynamicNewForm/issuerUpdate'
        const response = await globals.$axios.post(url, payload, {
            headers: {
            'Content-Type': 'multipart/form-data'
            }
        });
        globals.$store.commit('triggerLoading', false)
        return response.data;
        
        },
        async issuerVoid(_, payload) {
            globals.$store.commit('triggerLoading', true);
            var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/DynamicNewForm/issuerVoid'
            const response = await globals.$axios.post(url, payload, {
                headers: {
                'Content-Type': 'multipart/form-data'
                }
            });
            globals.$store.commit('triggerLoading', false)
            return response.data;
            
        },
        async issuerMngUpdate(_, payload) {
        globals.$store.commit('triggerLoading', true);
        var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/DynamicNewForm/issuerMngUpdate'
        const response = await globals.$axios.post(url, payload, {
            headers: {
            'Content-Type': 'multipart/form-data'
            }
        });
        globals.$store.commit('triggerLoading', false)
        return response.data;
        
        },
        async pdaDecision(_, payload) {
        globals.$store.commit('triggerLoading', true);
        var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/DynamicNewForm/pdaDecision'
        const response = await globals.$axios.post(url, payload, {
            headers: {
            'Content-Type': 'multipart/form-data'
            }
        });
        globals.$store.commit('triggerLoading', false)
        return response.data;
        
        },
        async pdaDecisionUpdate(_, payload) {
            globals.$store.commit('triggerLoading', true);
            var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/DynamicNewForm/pdaDecisionUpdate'
            const response = await globals.$axios.post(url, payload, {
                headers: {
                'Content-Type': 'multipart/form-data'
                }
            });
            globals.$store.commit('triggerLoading', false)
            return response.data;
        },
        async pdaApproval(_, payload) {
            globals.$store.commit('triggerLoading', true);
            var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/DynamicNewForm/pdaApproval'
            const response = await globals.$axios.post(url, payload, {
                headers: {
                'Content-Type': 'multipart/form-data'
                }
            });
            globals.$store.commit('triggerLoading', false)
            return response.data;
        },
        async ReceiverAction(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/DynamicNewForm/ReceiverAction'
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
        async ReceiverActionUpdate(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/DynamicNewForm/ReceiverActionUpdate'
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
        async issuerMgrVoid(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/DynamicNewForm/issuerMgrVoid'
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
        async issuerMgrReject(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/DynamicNewForm/issuerMgrReject'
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
        async pdaActionReject(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/DynamicNewForm/pdaActionReject'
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
        async ReceiverActionAppeal(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/DynamicNewForm/ReceiverActionAppeal'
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
        async ReceiverActionReject(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/DynamicNewForm/ReceiverIssueReject'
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
        async ReceiverApproval(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/DynamicNewForm/ReceiverApproval'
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
        async ReceiverMngReject(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/DynamicNewForm/ReceiverMngReject'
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
        async ReceiverApprovalToReject(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/DynamicNewForm/ReceiverApprovalToReject'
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
        async PDAReviewerVoid(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/DynamicNewForm/PDAReviewerVoid'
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
        async PDAReviewerReject(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/DynamicNewForm/PDAReviewerReject'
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
        async PDAReviewerAprove(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/DynamicNewForm/PDAReviewerAprove'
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
        async ReviewerSubmit(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/DynamicNewForm/ReviewerSubmit'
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
        async AIFiveWhyRootCause(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/DynamicNewForm/AIFiveWhyRootCause`;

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
        async ReviewerReject(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/DynamicNewForm/ReviewerReject'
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
        async GetDataReport(_, payload) {
        var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/IssueFeedbackReport/GetDataReport'
        const response = await globals.$axios.post(url, payload, {
            responseType: 'multipart/form-data'
        });
    
        return response;
        },
        async cekAvailableCompletePastIssue(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/DynamicNewForm/cekAvailableCompletePastIssue'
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
    }
}