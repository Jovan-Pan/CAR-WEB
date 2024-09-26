<template>
    <div class="layout-px-spacing">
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

        <div class="row" v-show="!isUserVendor">
            <div class="col-md-12">
                <h6 class="float-end" style="color:orangered;font-weight:bolder;">{{ $t('homePage.homeRemark') }}</h6>
            </div>
        </div>

        <div class="row">
            <div class="container my-5">
                <div class="row">
                    <!-- SUBMITED -->
                    <div class="col-md-4 row-space" @click="onClickAction('SUBMITED')">
                        <div class="card custom-shadow">
                            <div class="card-body cb-home">
                                <h5 class="card-title text-center">{{ $t('homePage.submitted') }}</h5>
                                <hr class="glowing-hr"/>
                                <p class="card-text">
                                    {{ $t('homePage.submittedRemark') }}
                                </p>
                                <p class="float-end ttlRecord-Sty">{{ttlSubmitted}}</p>
                            </div>
                        </div>
                    </div>

                    <!-- OPEN -->
                    <div class="col-md-4 row-space" @click="onClickAction('OPEN')">
                        <div class="card custom-shadow">
                            <div class="card-body cb-home">
                                <h5 class="card-title text-center">{{ $t('homePage.open') }}</h5>
                                <hr class="glowing-hr"/>
                                <p class="card-text">
                                    {{ $t('homePage.openRemark') }}
                                </p>
                                <p class="float-end ttlRecord-Sty">{{ttlOpen}}</p>
                            </div>
                        </div>
                    </div>

                    <!-- PDA-DECISION -->
                    <div class="col-md-4 row-space" @click="onClickAction('PDA-DECISION')">
                        <div class="card custom-shadow">
                            <div class="card-body cb-home">
                                <h5 class="card-title text-center">{{ $t('issueFeedbckRpt.pdaDecision') }}</h5>
                                <hr class="glowing-hr"/>
                                <p class="card-text">
                                    {{ $t('homePage.pdaDecisionRemark') }}
                                </p>
                                <p class="float-end ttlRecord-Sty">{{ttlPdaDecision}}</p>
                            </div>
                        </div>
                    </div>

                    <!-- ISSUED -->
                    <div class="col-md-4 row-space" @click="onClickAction('ISSUED')">
                        <div class="card custom-shadow">
                            <div class="card-body cb-home">
                                <h5 class="card-title text-center">{{ $t('homePage.issued') }}</h5>
                                <hr class="glowing-hr"/>
                                <p class="card-text">
                                    {{ $t('homePage.issuedRemark') }}
                                </p>
                                <p class="float-end ttlRecord-Sty">{{ttlissued}}</p>
                            </div>
                        </div>
                    </div>

                    <!-- ACTION-ISSUED	 -->
                    <div class="col-md-4 row-space" @click="onClickAction('ACTION-ISSUED')">
                        <div class="card custom-shadow">
                            <div class="card-body cb-home">
                                <h5 class="card-title text-center">{{ $t('homePage.ActIssued') }}</h5>
                                <hr class="glowing-hr"/>
                                <p class="card-text">
                                    {{ $t('homePage.ActIssuedRemark') }}
                                </p>

                                <p class="float-end ttlRecord-Sty">{{ttliActIssued}}</p>
                                <!-- <div class="d-flex col-md-12">
                                    <div class="col-md-6 p-0">
                                        <div class="d-flex">
                                            <label for="ttliActIssued" class="me-3">{{ $t('homePage.ActIssuedTotLbl') }}</label>
                                            <label id="ttliActIssued" class="ttlRecord-Sty" @click="onClickAction('ACTION-ISSUED')">{{ttliActIssued}}</label>
                                        </div>
                                    </div>
                                    <div class="col-md-6 p-0">
                                        <div class="d-flex justify-content-end">
                                            <label for="ttlActIssuedRejecWA" class="me-3">{{ $t('homePage.ActIssuedRejTotLbl') }}</label>
                                            <label id="ttlActIssuedRejecWA" class="ttlRecord-Sty" @click="onClickAction('ISSUED-REJECTED (WA)')">{{ttlActIssuedRejecWA}}</label>
                                        </div>
                                    </div>
                                </div> -->
                            </div>
                        </div>
                    </div>

                    <!-- ANALYZE	 -->
                    <div class="col-md-4 row-space" @click="onClickAction('ANALYZE')">
                        <div class="card custom-shadow">
                            <div class="card-body cb-home">
                                <h5 class="card-title text-center">{{ $t('homePage.analize') }}</h5>
                                <hr class="glowing-hr"/>
                                <p class="card-text">
                                    {{ $t('homePage.analizeRemark') }}
                                </p>
                                <p class="float-end ttlRecord-Sty">{{ttlAnalize}}</p>
                            </div>
                        </div>
                    </div>

                    <!-- REVIEW	 -->
                    <div class="col-md-4 row-space" @click="onClickAction('REVIEW')">
                        <div class="card custom-shadow">
                            <div class="card-body cb-home">
                                <h5 class="card-title text-center">{{ $t('homePage.review') }}</h5>
                                <hr class="glowing-hr"/>
                                <p class="card-text">
                                    {{ $t('homePage.reviewRemark') }}
                                </p>
                                <p class="float-end ttlRecord-Sty">{{ttlreview}}</p>
                            </div>
                        </div>
                    </div>

                    <!-- COMPLETE	 -->
                    <div class="col-md-4 row-space" @click="onClickAction('COMPLETE')">
                        <div class="card custom-shadow">
                            <div class="card-body cb-home">
                                <h5 class="card-title text-center">{{ $t('homePage.complete') }}</h5>
                                <hr class="glowing-hr"/>
                                <p class="card-text">
                                    {{ $t('homePage.reviewRemark') }}
                                </p>
                                <p class="float-end ttlRecord-Sty">{{ttlComplete}}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>


</template>
<style scoped>
    .container{
        margin-top: 0rem;
    }
    .card-body{
        padding-bottom: 5px;
    }
    /* .card-text{
        min-height: 20px;
    } */
    .card-title{
        background: linear-gradient(to bottom, #009EDD 99%, rgb(204,229,242) 1%);
        padding: 8px;
        border-top-left-radius: 5px;
        border-top-right-radius: 5px;
        margin: 0px;
        font-size: 14px;
    }
    .cb-home{
        /* background: linear-gradient(to bottom, #1c71f1 20%, rgba(255, 255, 255, 0) 50%); */
        cursor: pointer;
        border: 1px solid #009EDD;
        border-radius: 5px;
        min-height: 165px;
    }
    .custom-shadow {
        box-shadow: 0 4px 8px rgba(167, 123, 2, 0.219); /* Example shadow */
    }
    .ttlRecord-Sty{
        font-size: 25px;
        color: blue;
        font-weight: bolder;
        cursor: pointer;
        margin-bottom: 0px;
    }
    .glowing-hr {
        border: none;
        height: 5px;
        background: linear-gradient(to right, rgba(255, 255, 255, 0), rgba(167, 123, 2, 0.8), rgba(255, 255, 255, 0));
        margin: 10px 0;
        transition: all 0.5s ease;
        position: relative;
        overflow: hidden;
    }

    .glowing-hr::before {
        content: "";
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(to right, rgba(255, 255, 255, 0), rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0));
        animation: none; /* Initially, no animation */
    }

    .card:hover .glowing-hr::before {
        animation: run-glow 1.5s linear infinite; /* Trigger running light on hover */
    }

    @keyframes run-glow {
        0% {
            left: -100%;
        }
        50% {
            left: 0%;
        }
        100% {
            left: 100%;
        }
    }


</style>

<script setup>
import { useMeta } from '@/utils/use-meta';

import { useI18n } from 'vue-i18n';
const { t } = useI18n();

useMeta({ title: t('home') });

import { ref,onBeforeMount, onMounted,onUnmounted , computed,watch  } from 'vue';
import { useToast } from 'vue-toastification';

import { useStore } from 'vuex';
import { useRouter } from 'vue-router'; // Correct import

const components = {
    
};

const store = useStore()
const toast = useToast();
const router = useRouter();

const isDarkMode = computed(() => store.getters['isDarkMode']);

const isUserVendor = computed(() => {
    if(store.getters['auth/getUserDept'] === "VEND"){
        return true;
    }
    else{
        return false;
    }
});

const UserStatusAuth = ref([]);
const getUserStatusAuthorize = async () => {
    if(store.getters['auth/getUserPlant']){
        const data = {
            plant: store.getters['auth/getUserPlant'],
            Userid: store.getters['auth/getUserId']
        }

        return await store.dispatch('ism/getUserStatusAuthorize', data);   
    }
}

const SuppOrDeptoptions = ref([]);
const Productoptions = ref([]);
const ttlSubmitted = ref(0);
const ttlOpen = ref(0);
const ttlPdaDecision = ref(0);
const ttlissued = ref(0);
const ttliActIssued = ref(0);
const ttlActIssuedRejecWA = ref(0);
const ttlAnalize = ref(0);
const ttlreview  = ref(0);
const ttlComplete = ref(0);
const setDefDataShow = ref(0);

const GetSystemDeptVsUser = async () => {
    if(store.getters['auth/getUserPlant']){
        const data = {
            plant: store.getters['auth/getUserPlant'],
            Userid: store.getters['auth/getUserId']
        }

        const result = await store.dispatch('ism/GetSystemDeptVsUser', data);
        if(result != null){
            SuppOrDeptoptions.value = result.map((item) => item.dept);
        }
    }
}

const getProduct = async () => {
    if(store.getters['auth/getUserPlant']){
        const data = {
            plant: store.getters['auth/getUserPlant'],
            Userid: store.getters['auth/getUserId']
        }

        const result = await store.dispatch('ism/GetProduct', data);
        if(result != null){
            Productoptions.value = result.map((item) => item.product);
        }
    }
}

const GetTotalRecordForEachStts = async () => {
    if(store.getters['auth/getUserPlant']){
        const data = {
            plant: store.getters['auth/getUserPlant'],
            vendorcode: store.getters['auth/getVendorcode'],
            DeptList: SuppOrDeptoptions.value,
            ProductList : Productoptions.value,
            defDataShow:setDefDataShow.value,
        }

        const result = await store.dispatch('ifbr/GetTotalRecordForEachStts', data);
        if(result != null){
            ttlSubmitted.value = result.submitted;
            ttlOpen.value = result.open;
            ttlPdaDecision.value = result.pdaDecision;
            ttlissued.value = result.issued;
            ttliActIssued.value = result.actIssued;
            ttlActIssuedRejecWA.value = result.actIssuedRejecWA;
            ttlAnalize.value = result.analize;
            ttlreview.value = result.review;
            ttlComplete.value = result.complete;
        }   
    }
}

const onClickAction = async (status) => {
    store.dispatch('sendParamDashboardToReport', { paramStatus: status });
    router.push({ name: 'issueFeedBackRpt' });
};

const GetFormAuthorize = async () => {
    if(store.getters['auth/getUserPlant']){
        const data = {
            plant: store.getters['auth/getUserPlant'],
            userId:store.getters['auth/getUserId'],
            FormId: ['Home'],
        }

        const result = await store.dispatch('common/GetFormAuthorize', data);
        if(result === null){
            router.push({ name: 'unauthorized' }); 
        } 
    }
}

const getGlobalsetting = async (settingid) => {
    const data = {
        plant: store.getters['auth/getUserPlant'],
        settingID: settingid,
        system: "CAR",
    }
    return await store.dispatch('common/GetGlobalsetting', data);
    
}

onBeforeMount(async () => {
    if (!store.getters['auth/isLoggedIn']) return;
    
});

onMounted(async () => {
    if(store.getters['auth/getUserPlant']){
        await GetFormAuthorize();
        const usrSttsAuth= await getUserStatusAuthorize();
        if(usrSttsAuth){
            if (usrSttsAuth.includes('ACTION-ISSUED')) {
                usrSttsAuth.push('ISSUED-REJECTED (WA)');
            }
            UserStatusAuth.value = usrSttsAuth;
        }

        if(store.getters['auth/getUserDept'] !== "VEND"){
            await GetSystemDeptVsUser();
            await getProduct();
        }

        const DefDataShow = await getGlobalsetting('DefDataShow'); 
        if(DefDataShow != null){
            setDefDataShow.value = DefDataShow[0].settingValue;
        }
        
        if(SuppOrDeptoptions.value && Productoptions.value){
            await GetTotalRecordForEachStts();
        }
    }
});


watch(() => store.getters['auth/getUserPlant'], (newVal) => {
    if (!newVal) {
        router.push({ name: 'login' });
    }
});

onUnmounted(() => {
});



</script>