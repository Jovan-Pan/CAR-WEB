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

        <current_period v-if="this.currentPeriod" :_currentPeriod="this.currentPeriod"></current_period>
        <admin_home></admin_home>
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

import admin_home from "../components/home/admin_home.vue"
import current_period from "../components/common/current_period.vue"

export default {
    components: {
        admin_home,
        current_period
    },
    data() {
        return {
            toast: useToast(), //for noticiation
            projectList: [],
            currentPeriod: null
        }
    },
    async mounted() {
        useMeta({ title: this.$t('home') });
        //WHEN LOADING HOME PAGE, GET THE DETAILS FROM COOKIE AND UPDATE THE STATE
        this.$store.dispatch('auth/checkSession');
        await this.getCurrentPeriod();
    },
    methods: {
        async getCurrentPeriod() {
            if (!this.$store.getters['auth/isLoggedIn']) return;

            const currentPeriodList = await this.$store.dispatch('common/getCurrentSMNHalfYearly')
            if (currentPeriodList) this.currentPeriod = currentPeriodList;
        }
    }
}
</script>