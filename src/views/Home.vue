<template>
    <div class="layout-px-spacing">
        <!-- FOR UPDATING TITLE SHOWN IN DASHBOARD IN EVERY PAGE   -->
        <teleport to="#breadcrumb">
            <ul class="navbar-nav flex-row">
                <li>
                    <div class="page-header">
                        <nav class="breadcrumb-one" aria-label="breadcrumb">
                            <ol class="breadcrumb">
                                <li class="breadcrumb-item active" aria-current="page"><span>{{ $t('home') }}</span></li>
                            </ol>
                        </nav>
                    </div>
                </li>
            </ul>
        </teleport>
    </div>
</template>
<style scoped>
.layout-px-spacing {
    min-height: calc(100vh - 170px) !important;
}
</style>

<script>
import { useMeta } from '@/utils/use-meta';
import { useToast } from "vue-toastification";
import { useRouter  } from 'vue-router'; 

export default {
    components: {
    },
    data() {
        return {
            toast: useToast(), //for noticiation
            router : useRouter(),
            projectList: [],
            currentPeriod: null,
        }
    },
    async mounted() {
        useMeta({ title: this.$t('home') });
        //WHEN LOADING HOME PAGE, GET THE DETAILS FROM COOKIE AND UPDATE THE STATE
        this.$store.dispatch('auth/checkSession');

        // this.$store.dispatch('updateIssueData', { FormNumber: '2024082800002', userAction: 'EDIT' });
        // this.$store.dispatch('updateIssueData', { FormNumber: '2024082800002', userAction: 'ACKNOWLEDGE' });
        // this.$store.dispatch('updateIssueData', { FormNumber: '2024082800002', userAction: 'PDA-DECISION' });
        // this.$store.dispatch('updateIssueData', { FormNumber: '2024082800002', userAction: 'PDA-DECISION-EDIT' });
        // this.$store.dispatch('updateIssueData', { FormNumber: '2024082800002', userAction: 'PDA-APPROVER' });
        this.$store.dispatch('updateIssueData', { FormNumber: '2024082800002', userAction: 'RECEIVER-ACT' });
        this.router.push({ name: 'issueSubmission' });
        
        // this.router.push({ name: 'issueSubmission', query: { FormNumber: 'F202408240001', isEdit: true } });

    },
    methods: {
        
    }
}
</script>