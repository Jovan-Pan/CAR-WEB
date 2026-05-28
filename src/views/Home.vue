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
            <div class="container my-5">
                <div class="row">
                    <div class="col-md-12">
                        <div class="row">
                            <div class="col-md-3">
                                <div class="row row-space-section">
                                    <Multiselect id="ddlFormType" v-model="selectedFormType" 
                                        :options="formTypeOption" 
                                        :hideDisabled="false"
                                        :multiple="false"
                                        :close-on-select="true"
                                        :preserve-selection="true"
                                        :noOptionsText="$t('global.nooptions')" 
                                        :placeholder="$t('homePage.selectFormTypePlaceHolder')"
                                        v-tooltip="{ content: $t('homePage.selectFormTypePlaceHolder'), placement: 'top', delay: { show: 100, hide: 2000 }, html: true }"
                                        selectLabel="Select"
                                        deselectLabel="remove"
                                        :showLabels="true"
                                        label="text"
                                        track-by="id"
                                        :allow-clear="false"
                                        :limit="2"
                                        class="custom-multiselect" 
                                        openDirection="below"
                                         @update:modelValue="(newValue) => { handleInputFormtype(newValue); }"
                                        >
                                        <template #noResult>
                                            {{$t('global.nomatchingData')}}
                                        </template>
                                    </Multiselect>
                                </div>
                            </div>
                            <div class="col-md-9">
                                <div class="row justify-content-end">
                                    <div class="col-auto" style="color: orangered; font-weight: bolder;padding-right:3px;">
                                        {{ $t('homePage.infoMainText') }}
                                    </div>
                                    <div class="col-auto" style="color: orangered; font-weight: bolder;padding:0px;">
                                        {{ $t('homePage.homeRemark0') }} {{ setDefDataShow }}
                                    </div>
                                    <div class="col-auto" style="color: orangered; font-weight: bolder;padding-left:3px;padding-right:3px;">
                                        {{ $t('homePage.homeRemark1') }}
                                    </div>
                                    <div v-show="!isUserVendor" class="col-auto" style="color: orangered; font-weight: bolder;padding:0px;">
                                        {{ $t('homePage.homeRemark') }}
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                    <div class="col-md-12">
                        <div class="row">
                            <div class="col-md-1 d-flex justify-content-center align-items-center">
                                <h5 class="text-center" v-show=" (hasRaiseCar || hasDisposition || hasCarIssued) && vendorAllowAllDataToAcc" v-html="$t('homePage.boxaRowGrpIssueCar') + '<br />' + $t('homePage.boxaRowGrpIssueCarDet')"></h5>
                            </div>
                            <div class="col-md-11">
                                <div class="row">
                                    <!-- SUBMITED -->
                                    <div class="col-md-3 row-space" @click="onClickAction('SUBMITED')" v-show="hasRaiseCar && vendorAllowAllDataToAcc" >
                                        <div class="card custom-shadow">
                                            <div class="d-flex flex-column cb-home1">
                                                <div class="card-title d-flex align-items-center justify-content-between w-100">
                                                    <h5 class="card-title-font mb-0 me-2">{{ RaiseCarSeqNo }}</h5>
                                                    <h5 class="card-title-font mb-0 flex-grow-1 text-center">{{ $t('homePage.boxSubmittedTitle') }}</h5>
                                                </div>

                                                <hr class="glowing-hr"/>
                                                <p class="card-text text-center">
                                                    {{ $t('homePage.boxSubmittedRemark') }}
                                                </p>
                                                <p class="d-flex justify-content-end ttlRecord-Sty mt-auto">{{ttlSubmitted}}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- OPEN -->
                                    <div class="col-md-3 row-space" @click="onClickAction('OPEN')" v-show="hasDisposition && vendorAllowAllDataToAcc">
                                        <div class="card custom-shadow">
                                            <div class="d-flex flex-column cb-home1">
                                                <div class="card-title d-flex align-items-center justify-content-between w-100">
                                                    <h5 class="card-title-font mb-0 me-2">{{ DispositionSeqNo }}</h5>
                                                    <h5 class="card-title-font mb-0 flex-grow-1 text-center">{{ $t('homePage.boxOpenTitle') }}</h5>
                                                </div>
                                                <hr class="glowing-hr"/>
                                                <p class="card-text  text-center">
                                                    {{ $t('homePage.boxOpenRemark') }}
                                                </p>
                                                <p class="d-flex justify-content-end ttlRecord-Sty mt-auto">{{ttlOpen}}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- PDA-DECISION -->
                                    <div class="col-md-3 row-space" @click="onClickAction('PDA-DECISION')" v-show="hasCarIssued && vendorAllowAllDataToAcc">
                                        <div class="card custom-shadow">
                                            <div class="d-flex flex-column cb-home1">
                                                <div class="card-title d-flex align-items-center justify-content-between w-100">
                                                    <h5 class="card-title-font mb-0 me-2">{{ CarIssuedSeqNo }}</h5>
                                                    <h5 class="card-title-font mb-0 flex-grow-1 text-center">{{ $t('homePage.boxPdaDecisionTitle') }}</h5>
                                                </div>
                                                <hr class="glowing-hr"/>
                                                <p class="card-text  text-center">
                                                    {{ $t('homePage.boxPdaDecisionRemark') }}
                                                </p>
                                                <p class="d-flex justify-content-end ttlRecord-Sty mt-auto">{{ttlPdaDecision}}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="row">
                            <div class="col-md-1 d-flex justify-content-center align-items-center">
                                <h5 class="text-center" v-show="hasReceiver || hasReceiverApproval" v-html="$t('homePage.boxaRowGrpReceiver') + '<br />' + $t('homePage.boxaRowGrpReceiverDet')"></h5>
                            </div>
                            <div class="col-md-11">
                                <div class="row">
                                    <!-- ISSUED -->
                                    <div class="col-md-3 row-space" @click="onClickAction('ISSUED')" v-show="hasReceiver">
                                        <div class="card custom-shadow">
                                            <div class="d-flex flex-column cb-home2">
                                                <div class="card-title d-flex align-items-center justify-content-between w-100">
                                                    <h5 class="card-title-font mb-0 me-2">{{ ReceiverSeqNo }}</h5>
                                                    <h5 class="card-title-font mb-0 flex-grow-1 text-center">{{ $t('homePage.boxissuedTitle') }}</h5>
                                                </div>
                                                <hr class="glowing-hr"/>
                                                <p class="card-text text-center">
                                                    {{ $t('homePage.boxissuedRemark') }}
                                                </p>
                                                <p class="d-flex justify-content-end ttlRecord-Sty mt-auto">{{ttlissued}}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- ACTION-ISSUED	 -->
                                    <div class="col-md-3 row-space" @click="onClickAction('ACTION-ISSUED')" v-show="hasReceiverApproval">
                                        <div class="card custom-shadow">
                                            <div class="d-flex flex-column cb-home2">
                                                <div class="card-title d-flex align-items-center justify-content-between w-100">
                                                    <h5 class="card-title-font mb-0 me-2">{{ ReceiverApprovalSeqNo }}</h5>
                                                    <h5 class="card-title-font mb-0 flex-grow-1 text-center">{{ $t('homePage.boxActIssuedTitle') }}</h5>
                                                </div>
                                                <hr class="glowing-hr"/>
                                                <p class="card-text  text-center">
                                                    {{ $t('homePage.boxActIssuedRemark') }}
                                                </p>

                                                <p class="d-flex justify-content-end ttlRecord-Sty mt-auto">{{ttliActIssued}}</p>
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
                                </div>
                            </div>
                        </div>
                        <div class="row">
                            
                            <div class="col-md-1 d-flex justify-content-center align-items-center">
                                <h5 class="text-center" v-show="hasIssuerApproval || hasVerification || hasIssuerManagement" v-html="$t('homePage.boxaRowGrpIssueApprove') + '<br />' + $t('homePage.boxaRowGrpIssueApproveDet')"></h5>
                            </div>
                            
                            <div class="col-md-11">
                                <div class="row">
                                    <!-- ANALYZE	 -->
                                    <div class="col-md-3 row-space" @click="onClickAction('ANALYZE')" v-show ="hasIssuerApproval">
                                        <div class="card custom-shadow">
                                            <div class="d-flex flex-column cb-home3">
                                                <div class="card-title d-flex align-items-center justify-content-between w-100">
                                                    <h5 class="card-title-font mb-0 me-2">{{ IssuerApprovalSeqNo }}</h5>
                                                    <h5 class="card-title-font mb-0 flex-grow-1 text-center">{{ $t('homePage.boxanalizeTitle') }}</h5>
                                                </div>
                                                <hr class="glowing-hr"/>
                                                <p class="card-text  text-center">
                                                    {{ $t('homePage.boxanalizeRemark') }}
                                                </p>
                                                <p class="d-flex justify-content-end ttlRecord-Sty mt-auto">{{ttlAnalize}}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- ANALYZE MANAGMENT-->
                                    <div class="col-md-3 row-space" @click="onClickAction('ANALYZE-MANAGEMENT')" v-show ="hasIssuerManagement" >
                                        <div class="card custom-shadow">
                                            <div class="d-flex flex-column cb-home3">
                                                <div class="card-title d-flex align-items-center justify-content-between w-100">
                                                    <h5 class="card-title-font mb-0 me-2">{{ IssuerManagementSeqNo }}</h5>
                                                    <h5 class="card-title-font mb-0 flex-grow-1 text-center">{{ $t('homePage.boxanalizeMngTitle') }}</h5>
                                                </div>
                                                <hr class="glowing-hr"/>
                                                <p class="card-text  text-center">
                                                    {{ $t('homePage.boxanalizeMngRemark') }}
                                                </p>
                                                <p class="d-flex justify-content-end ttlRecord-Sty mt-auto">{{ttlAnalizeMNG}}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- REVIEW	 -->
                                    <div class="col-md-3 row-space" @click="onClickAction('REVIEW')" v-show ="hasVerification" >
                                        <div class="card custom-shadow">
                                            <div class="d-flex flex-column cb-home3">
                                                <div class="card-title d-flex align-items-center justify-content-between w-100">
                                                    <h5 class="card-title-font mb-0 me-2">{{ VerificationSeqNo }}</h5>
                                                    <h5 class="card-title-font mb-0 flex-grow-1 text-center">{{ $t('homePage.boxreviewTitle') }}</h5>
                                                </div>
                                                <hr class="glowing-hr"/>
                                                <p class="card-text  text-center">
                                                    {{ $t('homePage.boxreviewRemark') }}
                                                </p>
                                                <p class="d-flex justify-content-end ttlRecord-Sty mt-auto">{{ttlreview}}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <!-- COMPLETE	 -->
                                    <div class="col-md-3 row-space" @click="onClickAction('COMPLETE')" style="display: none;">
                                        <div class="card custom-shadow">
                                            <div class="d-flex flex-column cb-home3">
                                                <div class="card-title d-flex align-items-center justify-content-between w-100">
                                                    <h5 class="card-title-font mb-0 me-2">8</h5>
                                                    <h5 class="card-title-font mb-0 flex-grow-1 text-center">{{ $t('homePage.boxcompleteTitle') }}</h5>
                                                </div>
                                                <hr class="glowing-hr"/>
                                                <p class="card-text  text-center">
                                                    {{ $t('homePage.boxcompleteRemark') }}
                                                </p>
                                                <p class="d-flex justify-content-end ttlRecord-Sty mt-auto">{{ttlComplete}}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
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
        color:white;
    }
    .card-title-font{
        color:white;
    }
    .cb-home1{
        /* background: linear-gradient(to bottom, #1c71f1 20%, rgba(255, 255, 255, 0) 50%); */
        cursor: pointer;
        border: 1px solid #009EDD;
        border-radius: 5px;
        min-height: 150px;
    }
    .cb-home2{
        /* background: linear-gradient(to bottom, #1c71f1 20%, rgba(255, 255, 255, 0) 50%); */
        cursor: pointer;
        border: 1px solid #009EDD;
        border-radius: 5px;
        min-height: 150px;
    }
    .cb-home3{
        /* background: linear-gradient(to bottom, #1c71f1 20%, rgba(255, 255, 255, 0) 50%); */
        cursor: pointer;
        border: 1px solid #009EDD;
        border-radius: 5px;
        min-height: 195px;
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
        margin-right: 10px;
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

import { ref,onBeforeMount, onMounted,onUnmounted,onBeforeUnmount, computed,watch  } from 'vue';
import { useToast } from 'vue-toastification';

import { useStore } from 'vuex';
import { useRouter, onBeforeRouteLeave } from 'vue-router'; // Correct import

import Multiselect from '@suadelabs/vue3-multiselect';
import '@suadelabs/vue3-multiselect/dist/vue3-multiselect.css';

const components = {
    Multiselect,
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

const vendorAllowAllDataToAcc =ref(true)
const SuppOrDeptoptions = ref([]);
const Productoptions = ref([]);
const ttlSubmitted = ref(0);
const ttlOpen = ref(0);
const ttlPdaDecision = ref(0);
const ttlissued = ref(0);
const ttliActIssued = ref(0);
const ttlActIssuedRejecWA = ref(0);
const ttlAnalize = ref(0);
const ttlAnalizeMNG = ref(0);
const ttlreview  = ref(0);
const ttlComplete = ref(0);
const setDefDataShow = ref(1);

const selectedFormType = ref(null);
const formTypeOption = ref([
    { id: 'NCR', text: 'NCR' },
    { id: 'QFR', text: 'QFR' },
    { id: 'SSN', text: 'SSN', $isDisabled: true },
    { id: 'Warranty', text: 'Warranty' , $isDisabled: true},
    { id: 'Audits', text: 'Audits' , $isDisabled: true},
    { id: '5S', text: '5S' , $isDisabled: true},
    { id: 'Safety', text: 'Safety' , $isDisabled: true},
    { id: 'IFMS', text: 'IFMS' , $isDisabled: true},
    { id: 'General', text: 'General' , $isDisabled: true}
]);


const handleInputFormtype = async (newValue) => {
    selectedFormType.value = newValue;
    await GetTotalRecordForEachStts();
    await AllFlow();
};

const initializeFormTypeDropdownOptions = async () => {
    const storedFormType = loadFormData();
    selectedFormType.value = storedFormType || null;

    // Ambil konfigurasi Dynamic Flow
    const data = {
        search: '',
        searchADV: '',
        searchFTADV: '',
        delflag: false,
        plant: store.getters['auth/getUserPlant']
    };

    const result = await store.dispatch('dfl/GetDynamicFlowConfiguration', data);
    if (isUnmounted) return;

    if (result != null) {
        DynamicFlow.value = result.map((item) => ({
            ID: item.id,
            FormType: item.formType,
            Plant: item.plant,
            flow: item.flow ? item.flow.split(',') : []
        }));

        // Ambil daftar unik FormType dari hasil konfigurasi
        const uniqueFormTypes = [...new Set(result.map(item => item.formType))];

        // Buat dropdown option dari FormType
        formTypeOption.value = uniqueFormTypes.map(ft => ({
            text: ft,
            id: ft
        }));

        if(store.getters[`auth/getUserPlant`] !=2200 && store.getters[`auth/getUserPlant`] !=2210){
            const ncrQfrOption = {
                text: 'NCR/QFR',
                id: 'NCR/QFR'
            };
        
            formTypeOption.value.push(ncrQfrOption);
        }
    }
};

const GetSystemDeptVsUser = async () => {
    if(store.getters['auth/getUserPlant']){
        const data = {
            plant: store.getters['auth/getUserPlant'],
            Userid: store.getters['auth/getUserId']
        }
        let result ='';
        if(store.getters['auth/getUserDept'] == 'VEND'){
            if(vendorAllowAllDataToAcc.value ){
                // result = await store.dispatch('dnf/GetSystemDeptVsUserDynamic', data);
                result = await store.dispatch('ism/GetSystemDeptVsUser', data);
            }else{
                SuppOrDeptoptions.value.push("VEND");
            }
        }else{
            result = await store.dispatch('dnf/GetSystemDeptVsUserDynamic', data);
        }
        if (isUnmounted) return;
        if(result != null && result !=""){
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
        if (isUnmounted) return;
        if(result != null){
            Productoptions.value = result.map((item) => item.product);
        }
    }
}

const GetDefDataShow = async () => {
    if(store.getters['auth/getUserPlant']){
        const data = {
            plant: store.getters['auth/getUserPlant']
        }

        const result = await store.dispatch('ifbr/GetDefDataShow', data);
        if (isUnmounted) return;
        if(result != null){
            setDefDataShow.value = result[0];
        }
    }   
}

const GetTotalRecordForEachStts = async () => {
    if(store.getters['auth/getUserPlant']){
        const data = {
            Userid: store.getters['auth/getUserId'],
            plant: store.getters['auth/getUserPlant'],
            vendorcode: store.getters['auth/getVendorcode'],
            DeptList: SuppOrDeptoptions.value,
            ProductList : Productoptions.value,
            defDataShow:setDefDataShow.value,
            formtype: Array.isArray(selectedFormType.value)
            ? selectedFormType.value.map(item => item.id)
            : selectedFormType.value?.id
        }

        const result = await store.dispatch('ifbr/GetTotalRecordForEachStts', data);
        if (isUnmounted) return; // navigated away while request was in-flight
        if(result != null){

            ttlSubmitted.value = result.submitted;
            ttlOpen.value = result.open;
            ttlPdaDecision.value = result.pdaDecision;
            ttlissued.value = result.issued;
            ttliActIssued.value = result.actIssued;
            ttlActIssuedRejecWA.value = result.actIssuedRejecWA;
            ttlAnalize.value = result.analize;
            ttlreview.value = result.review;
            ttlAnalizeMNG.value = result.analizeManagement;
            ttlComplete.value = result.complete;
        }   
    }
}

const IsvendorAllowAllDataToAcc = async () => {
    if(store.getters['auth/getUserPlant']){
        const data = {
            Userid: store.getters['auth/getUserId']
        }

        const result = await store.dispatch('ifbr/AllowAllDataToAcc', data);
        if (isUnmounted) return;
        if(result != null){
            vendorAllowAllDataToAcc.value = result.content
        }
    }
}

const onClickAction = async (status) => {
     const formType = Array.isArray(selectedFormType.value)
        ? selectedFormType.value.map(item => item.id)
        : selectedFormType.value?.id;

    store.dispatch('sendParamDashboardToReport', { paramStatus: status, formType: formType });
      localStorage.removeItem("PreviousData"); 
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
        if (isUnmounted) return; // navigated away while request was in-flight
        if(result === null){
            router.push({ name: 'unauthorized' });
        }
    }
}


const DynamicFlow = ref([]);
    const GetDynamicFlowConfiguration = async () => {

        const data = {
            search: '',
            searchADV: '',
            searchFTADV : '',
            delflag : false,
            plant: store.getters['auth/getUserPlant']
        }

    const result = await store.dispatch('dfl/GetDynamicFlowConfiguration', data);
    if (isUnmounted) return;

    if (result != null) {
        DynamicFlow.value = result.map((item) => ({
                ID: item.id,
                FormType : item.formType,
                Plant : item.plant,
                flow: item.flow ? item.flow.split(',') : [] 
            }))
        }
    };

    const hasRaiseCar = ref(true);
    const hasDisposition = ref(true);
    const hasCarIssued = ref(true);
    const hasReceiver = ref(true);
    const hasReceiverApproval = ref(true);
    const hasIssuerApproval = ref(true);
    const hasVerification = ref(true);

    const RaiseCarSeqNo = ref(1);
    const DispositionSeqNo = ref(2);
    const CarIssuedSeqNo = ref(3);
    const ReceiverSeqNo = ref(4);
    const ReceiverApprovalSeqNo = ref(5);
    const IssuerApprovalSeqNo = ref(6);
    const VerificationSeqNo = ref(8);

const hasIssuerManagement = ref(false);
const IssuerManagementSeqNo = ref(0);

if (store.getters[`auth/getUserPlant`] === 2200) {
    hasIssuerManagement.value = true;
    IssuerManagementSeqNo.value = 7;
    VerificationSeqNo.value = 8; 
} else {
    hasIssuerManagement.value = false;
    IssuerManagementSeqNo.value = 0; 
    VerificationSeqNo.value = 7; 
}

const AllFlow = async () => {

  await GetDynamicFlowConfiguration();
  if (selectedFormType.value && selectedFormType.value?.id?.length > 0) {
    let currentFormTypeId = selectedFormType.value.id;

    // If the ID is "NCR/QFR", change it to "NCR"
    if (currentFormTypeId === "NCR/QFR") {
      currentFormTypeId = "NCR";
    }
    hasRaiseCar.value = DynamicFlow.value.some(item =>
        selectedFormType.value && item.FormType === currentFormTypeId && item.flow.map(f => f.trim()).includes("RAISE CAR")
    );
    hasDisposition.value = DynamicFlow.value.some(item =>
      selectedFormType.value && item.FormType === currentFormTypeId && item.flow.map(f => f.trim()).includes("DISPOSITION")
    );
    hasCarIssued.value = DynamicFlow.value.some(item =>
      selectedFormType.value && item.FormType === currentFormTypeId && item.flow.map(f => f.trim()).includes("CAR ISSUED")
    );
    hasReceiver.value = DynamicFlow.value.some(item =>
      selectedFormType.value && item.FormType === currentFormTypeId && item.flow.map(f => f.trim()).includes("RECEIVER")
    );
    hasReceiverApproval.value = DynamicFlow.value.some(item =>
      selectedFormType.value && item.FormType === currentFormTypeId && item.flow.map(f => f.trim()).includes("RECEIVER APPROVAL")
    );
    hasIssuerApproval.value = DynamicFlow.value.some(item =>
      selectedFormType.value && item.FormType === currentFormTypeId && item.flow.map(f => f.trim()).includes("ISSUER APPROVAL")
    );
    hasIssuerManagement.value = DynamicFlow.value.some(item =>
      selectedFormType.value && item.FormType === currentFormTypeId && item.flow.map(f => f.trim()).includes("ISSUER MANAGEMENT")
    );
    hasVerification.value = DynamicFlow.value.some(item =>
      selectedFormType.value && item.FormType === currentFormTypeId && item.flow.map(f => f.trim()).includes("VERIFICATION")
    );

    // dynamic dashboard menu numbering based on flow
    const dynamicFlowBasedOnFormType = DynamicFlow.value.filter(item => item.FormType == currentFormTypeId);
    let dynamicFlowSeq = [];

    if(dynamicFlowBasedOnFormType != null && dynamicFlowBasedOnFormType.length > 0){
        for (let index = 0; index < dynamicFlowBasedOnFormType[0].flow.length; index++) {
            let flow = dynamicFlowBasedOnFormType[0].flow[index];

            dynamicFlowSeq.push({"id" : (index + 1), "flow" : flow.trim()});
        }

        if(hasRaiseCar.value){
            const menuData = dynamicFlowSeq.filter(item => item.flow.includes("RAISE CAR"));
            if(menuData.length > 0)
            {
                RaiseCarSeqNo.value = menuData[0].id;
            }
        }

        if(hasDisposition.value){
            const menuData = dynamicFlowSeq.filter(item => item.flow.includes("DISPOSITION"));
            if(menuData.length > 0)
            {
                DispositionSeqNo.value = menuData[0].id;
            }
        }

        if(hasCarIssued.value){
            const menuData = dynamicFlowSeq.filter(item => item.flow.includes("CAR ISSUED"));
            if(menuData.length > 0)
            {
                CarIssuedSeqNo.value = menuData[0].id;
            }
        }

        if(hasReceiver.value){
            const menuData = dynamicFlowSeq.filter(item => item.flow.includes("RECEIVER"));
            if(menuData.length > 0)
            {
                ReceiverSeqNo.value = menuData[0].id;
            }
        }

        if(hasReceiverApproval.value){
            const menuData = dynamicFlowSeq.filter(item => item.flow.includes("RECEIVER APPROVAL"));
            if(menuData.length > 0)
            {
                ReceiverApprovalSeqNo.value = menuData[0].id;
            }
        }

        if(hasIssuerApproval.value){
            const menuData = dynamicFlowSeq.filter(item => item.flow.includes("ISSUER APPROVAL"));
            if(menuData.length > 0)
            {
                IssuerApprovalSeqNo.value = menuData[0].id;
            }
        }

         if(hasIssuerManagement.value){
            const menuData = dynamicFlowSeq.filter(item => item.flow.includes("ISSUER MANAGEMENT"));
            if(menuData.length > 0)
            {
                IssuerManagementSeqNo.value = menuData[0].id;
            }
        }

        if(hasVerification.value){
            const menuData = dynamicFlowSeq.filter(item => item.flow.includes("VERIFICATION"));
            if(menuData.length > 0)
            {
                VerificationSeqNo.value = menuData[0].id;
            }
        }
    }  

  }else{
    hasRaiseCar.value = true;
    hasDisposition.value = true;
    hasCarIssued.value = true;
    hasReceiver.value = true;
    hasReceiverApproval.value = true;
    hasIssuerApproval.value = true;
    hasIssuerManagement.value = true;

    if (store.getters[`auth/getUserPlant`] == 2200) {
        hasIssuerManagement.value = true;
        hasVerification.value = true;
    } else {
        hasIssuerManagement.value = false; // or true, depending on desired default for non-plant-2200
        hasVerification.value = true;
    }

    //Default SeqNO
    RaiseCarSeqNo.value = ref(1);
    DispositionSeqNo.value = ref(2);
    CarIssuedSeqNo.value = ref(3);
    ReceiverSeqNo.value = ref(4);
    ReceiverApprovalSeqNo.value = ref(5);
    IssuerApprovalSeqNo.value = ref(6);
    
    if (store.getters[`auth/getUserPlant`] == 2200) {
            IssuerManagementSeqNo.value = 7;
            VerificationSeqNo.value = 8;
    } else {
        IssuerManagementSeqNo.value = 0; // Reset to 0 or appropriate default
        VerificationSeqNo.value = 7;
    }
  }
};

const localStorageKey = 'HomeFormTypeFilter';

const saveFormData = (formType, data) => {
    localStorage.setItem(localStorageKey, JSON.stringify(data || null)); 
};

const loadFormData = () => {
    const storedData = localStorage.getItem(localStorageKey);
    return storedData ? JSON.parse(storedData) : null; 
};

watch(
    () => selectedFormType.value,
    (newValue, oldValue) => {
        if (oldValue) {
            saveFormData(oldValue.id, null); // Save null when deselecting
        }
        if (newValue) {
            saveFormData(newValue.id, newValue); // Save new value when selecting
        }
    },
    { deep: true }
);

watch(
    () => store.getters['auth/getUserPlant'],
    (newPlant, oldPlant) => {
        if (oldPlant && newPlant && oldPlant !== newPlant) {
            selectedFormType.value = null;
        }
    }
);

onBeforeMount(async () => {
    if (!store.getters['auth/isLoggedIn']) return;
    
});

let dashboardLoaded = false;
let isUnmounted = false;

// onBeforeRouteLeave fires at navigation-guard step 2, BEFORE Vue starts any DOM
// updates or component unmounting. Setting isUnmounted here ensures that any
// in-flight async API callbacks (which resume as microtasks between guard steps)
// see the flag and bail out before touching reactive refs — preventing Vue from
// scheduling a component-update on a component that is about to be unmounted,
// which would crash inside finalizeNavigation with "uncaught error during route navigation".
onBeforeRouteLeave(() => {
    isUnmounted = true;
});

const loadDashboardData = async () => {
    if (dashboardLoaded) return;
    dashboardLoaded = true;
    const isVend = store.getters['auth/getUserDept'] === 'VEND';

    // Phase 1: fire all independent requests in parallel.
    // The form-type chain (initializeFormTypeDropdownOptions → AllFlow) runs as a unit
    // alongside the other independent calls.
    const phase1 = [
        GetFormAuthorize(),
        getUserStatusAuthorize().then(usrSttsAuth => {
            if (isUnmounted) return;
            if (usrSttsAuth) {
                if (usrSttsAuth.includes('ACTION-ISSUED')) usrSttsAuth.push('ISSUED-REJECTED (WA)');
                if (usrSttsAuth.includes('SUBMITED-EDIT')) { usrSttsAuth.push('SUBMITED-REJECT'); usrSttsAuth.push('SUBMITED-APPEAL'); }
                if (usrSttsAuth.includes('SUBMITED')) { usrSttsAuth.push('RE-SUBMIT'); usrSttsAuth.push('RE-SUBMIT-APPEAL'); }
                UserStatusAuth.value = usrSttsAuth;
            }
        }),
        initializeFormTypeDropdownOptions().then(() => {
            if (isUnmounted) return;
            return AllFlow();
        }),
    ];
    if (isVend) phase1.push(IsvendorAllowAllDataToAcc());
    await Promise.all(phase1);
    if (isUnmounted) return;

    // Phase 2: dept and product lists are independent of each other, but both need
    // vendorAllowAllDataToAcc (set in phase 1) to determine whether to run.
    if (vendorAllowAllDataToAcc.value || !isVend) {
        await Promise.all([GetSystemDeptVsUser(), getProduct()]);
    }
    if (isUnmounted) return;

    await GetDefDataShow();

    // Phase 3: stats query depends on SuppOrDeptoptions and Productoptions from phase 2.
    await GetTotalRecordForEachStts();
};

onMounted(async () => {
    if(store.getters['auth/getUserPlant']){
        await loadDashboardData();
    }
});


watch(() => store.getters['auth/getUserPlant'], async (newVal, oldVal) => {
    if (isUnmounted) return;
    if (newVal && !oldVal) {
        // Plant became available after mount (OIDC completed late) — run initialization now
        await loadDashboardData();
    }
    if (!newVal) {
        router.push({ name: 'login' });
    }
});

onBeforeUnmount(() => {
    // Set flag BEFORE Vue starts removing DOM nodes so any in-flight async
    // callbacks don't update reactive refs and trigger re-renders mid-teardown
    // (which leaves VNodes with el=null and crashes Teleport unmounting).
    isUnmounted = true;
});

onUnmounted(() => {
    isUnmounted = true; // redundant safety net
});

</script>
