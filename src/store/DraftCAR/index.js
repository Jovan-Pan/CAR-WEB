import { globals } from '@/main';
import router from '../../router';
import { useToast } from 'vue-toastification';
import store from '..';

const toast = useToast();

export default {
    namespaced: true,
    state() {
        return {};
    },
    mutations: {},
    getters: {},
    actions: {
        // async GetDraftCAR(_, payload) {
        //     try {
        //         globals.$store.commit('triggerLoading', true);
        //         let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/WorkFlowHistory/GetWorkFlowHistory?formno=${payload.formno}&plant=${payload.plant}`;

        //         const response = await globals.$axios.get(url);
        //         if (!response.data.success) {
        //             toast.error(response.data.message);
        //             return;
        //         }
        //         return response.data.content;
        //     } catch (e) {
        //         if (e.response) {
        //             if (e.response.status === 404) {
        //                 toast.warning(`Data Not Found in WorkFlow History`);
        //                 return false;
        //             }
        //         }

        //         toast.error(e.message);
        //     } finally {
        //         globals.$store.commit('triggerLoading', false);
        //     }
        // },
        async Template(_) {
            try {
                globals.$store.commit('triggerLoading', true);
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/DraftCAR/Template`;

                const response = await globals.$axios.get(url, {
                    responseType: 'blob', // Important for handling binary data like files
                    headers: {
                        'Content-Type': 'application/json', // Adjust this if you're sending any data in the request
                    },
                });

                // Handle file download
                const blob = new Blob([response.data], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
                const downloadUrl = window.URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = downloadUrl;
                link.setAttribute('download', 'DraftCAR.xlsx'); // Filename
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
                //let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/DraftCAR/Import?UserId=${payload.UserId}&UserName=${payload.UserName}`;
        
                let url = globals.$store.getters['config/getTransactionApiUrl'] + `/api/DraftCAR/Import`

                const formData = new FormData();
                formData.append('file', payload.file);
                formData.append('userId', payload.UserId);
                formData.append('username', payload.UserName);
                formData.append('plant', payload.plant);
                
                // formData.append('deptAuthList', payload.deptAuthList);
                // formData.append('productAuthList', payload.productAuthList);
                
                payload.deptAuthList.forEach(item => {
                    formData.append('deptAuthList', item); // kirim satu per satu
                });

                payload.productAuthList.forEach(item => {
                    formData.append('productAuthList', item); // kirim satu per satu
                });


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
                return importResult;
            } else {
                return importResult;
            }
            } catch (e) {
                toast.error(e.message);
            } finally {
                globals.$store.commit('triggerLoading', false);
            }
        }
    },
};
