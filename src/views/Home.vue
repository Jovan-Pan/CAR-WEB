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

        <div class="row">
            <div class="col-md-12">
                <h8 class="float-end" style="color:orangered;font-weight:bolder;">{{ $t('homePage.homeRemark') }}</h8>
            </div>
        </div>

        <div class="row">
            <div class="container my-5">
                <div class="row">
                    <!-- SUBMITED -->
                    <div class="col-md-4 row-space" @click="onClickAction('SUBMITED')">
                        <div class="card custom-shadow">
                            <div class="card-body cb-home">
                                <h5 class="card-title text-center" >{{ $t('homePage.submitted') }}</h5>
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
    .card-text{
        min-height: 30px;
    }
    .cb-home{
        background: linear-gradient(to bottom, #52A4D7 0%, rgba(255, 255, 255, 0) 50%);
        cursor: pointer;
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
const ttlAnalize = ref(0);
const ttlreview  = ref(0);
const ttlComplete = ref(0);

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
            DeptList: SuppOrDeptoptions.value,
            ProductList : Productoptions.value
        }

        const result = await store.dispatch('ifbr/GetTotalRecordForEachStts', data);
        if(result != null){
            ttlSubmitted.value = result.submitted;
            ttlOpen.value = result.open;
            ttlPdaDecision.value = result.pdaDecision;
            ttlissued.value = result.issued;
            ttliActIssued.value = result.actIssued;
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

onBeforeMount(async () => {
    if (!store.getters['auth/isLoggedIn']) return;
});

onMounted(async () => {
    if(store.getters['auth/getUserPlant']){
        const usrSttsAuth= await getUserStatusAuthorize();
        if(usrSttsAuth){
            if (usrSttsAuth.includes('ACTION-ISSUED')) {
                usrSttsAuth.push('ISSUED-REJECTED (WA)');
            }
            UserStatusAuth.value = usrSttsAuth;
        }

        await GetSystemDeptVsUser();
        await getProduct();

        if(SuppOrDeptoptions.value && Productoptions.value){
            await GetTotalRecordForEachStts();
        }
    }
});


// watch(
//   [selectedColumns],
//   async ([newSelection], [oldSelection]) => {

//   }
// );


onUnmounted(() => {
});



</script>