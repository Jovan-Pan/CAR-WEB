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
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/IssueSubmission/ProcessSubmit'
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
        var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/IssueSubmission/issuerUpdate'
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
            var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/IssueSubmission/issuerVoid'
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
        var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/IssueSubmission/issuerMngUpdate'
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
        var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/IssueSubmission/pdaDecision'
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
            var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/IssueSubmission/pdaDecisionUpdate'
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
            var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/IssueSubmission/pdaApproval'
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
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/IssueSubmission/ReceiverAction'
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
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/IssueSubmission/ReceiverActionUpdate'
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
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/IssueSubmission/issuerMgrVoid'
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
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/IssueSubmission/issuerMgrReject'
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
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/IssueSubmission/pdaActionReject'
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
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/IssueSubmission/ReceiverActionAppeal'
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
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/IssueSubmission/ReceiverIssueReject'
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
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/IssueSubmission/ReceiverApproval'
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
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/IssueSubmission/ReceiverMngReject'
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
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/IssueSubmission/ReceiverApprovalToReject'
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
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/IssueSubmission/PDAReviewerVoid'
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
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/IssueSubmission/PDAReviewerReject'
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
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/IssueSubmission/PDAReviewerAprove'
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
        async PDAReviewerAproveMng(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/IssueSubmission/PDAReviewerAproveMng'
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
        async MngPDAReviewerReject(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/IssueSubmission/MngPDAReviewerReject'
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
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/IssueSubmission/ReviewerSubmit'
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
        async ReviewerReject(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/IssueSubmission/ReviewerReject'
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
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/IssueSubmission/cekAvailableCompletePastIssue'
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
        async pdaActionVoid(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                var url = globals.$store.getters['config/getTransactionApiUrl'] + '/api/IssueSubmission/pdaActionVoid'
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
        async Template(_) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/IssueSubmission/GetPptTemplate`;
        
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
                link.setAttribute('download', 'Corrective Action Report-To be filled by responsible party.pptx'); // Filename
                document.body.appendChild(link);
                link.click();
                link.remove();
        
            } catch (e) {
                toast.error(e.message);
            } finally {
                globals.$store.commit('triggerLoading', false);
            }
        },

        async GetPlant(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/MasterData/GetPlant?plant=${payload.plant}`;
    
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
        async GetSourceOfSupplyOptions(_, payload) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/MasterData/GetSourceOfSupply?plant=${payload.plant}`;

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

        async checkFormPlantAndSwitch(_, { formNumber, currentPlant, userId }) {
            try {
                globals.$store.commit('triggerLoading', true);
                const apiUrl = globals.$store.getters['config/getTransactionApiUrl'];

                if (!apiUrl) return { action: 'error' };

                // ── STEP 1: Dapatkan plant dari Form Number via API ──
                const formPlantResponse = await globals.$axios.get(
                    `${apiUrl}/api/IssueFeedbackReport/GetFormPlantByFormNumber?formNumber=${encodeURIComponent(formNumber)}`
                );

                if (!formPlantResponse.data?.success || formPlantResponse.data?.plant == null) {
                    // Form tidak ditemukan, biarkan halaman yang handle "Data Not Found"
                    return { action: 'continue' };
                }

                const formPlant = formPlantResponse.data.plant;

                // ── STEP 2: Jika plant sama, tidak perlu switch ──
                if (Number(formPlant) === Number(currentPlant)) {
                    return { action: 'same_plant' };
                }

                // ── STEP 3: Cek apakah user punya akses ke plant form ini ──
                const plantListResponse = await globals.$axios.get(
                    `${apiUrl}/api/MasterData/GetPlantListForCRCUSystemByUserId?userId=${encodeURIComponent(userId)}`
                );

                if (plantListResponse.data?.content) {
                    const accessiblePlants = plantListResponse.data.content;
                    // Plant list dari API berupa array of string, contoh: ["2100", "2200", "2210"]
                    const hasAccess = accessiblePlants.some(
                        p => Number(p) === Number(formPlant)
                    );

                    if (hasAccess) {
                        // ── STEP 4: Switch plant di store/cookie TANPA redirect ──
                        // Hanya kirim plant, JANGAN kirim userId agar tidak trigger redirect di mutation
                        globals.$store.commit('auth/setUserSession', {
                            plant: formPlant
                        });
                        return { action: 'switch', plant: formPlant };
                    } else {
                        // User tidak punya akses ke plant ini
                        return { action: 'no_access', plant: formPlant };
                    }
                }

                return { action: 'no_access', plant: formPlant };
            } catch (e) {
                console.error('checkFormPlantAndSwitch error:', e);
                return { action: 'error' };
            } finally {
                globals.$store.commit('triggerLoading', false);
            }
        }
    }
}
