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
                                        :multiple="true"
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
                                <h5 class="text-center" v-html="$t('homePage.boxaRowGrpIssueCar') + '<br />' + $t('homePage.boxaRowGrpIssueCarDet')"></h5>
                            </div>
                            <div class="col-md-11">
                                <div class="row">
                                    <!-- SUBMITED -->
                                    <div class="col-md-3 row-space" @click="onClickAction('SUBMITED')" v-show="hasRaiseCar" >
                                        <div class="card custom-shadow">
                                            <div class="d-flex flex-column cb-home1">
                                                <div class="card-title d-flex align-items-center justify-content-between w-100">
                                                    <h5 class="card-title-font mb-0 me-2">1</h5>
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
                                    <div class="col-md-3 row-space" @click="onClickAction('OPEN')" v-show="hasDisposition">
                                        <div class="card custom-shadow">
                                            <div class="d-flex flex-column cb-home1">
                                                <div class="card-title d-flex align-items-center justify-content-between w-100">
                                                    <h5 class="card-title-font mb-0 me-2">2</h5>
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
                                    <div class="col-md-3 row-space" @click="onClickAction('PDA-DECISION')" v-show="hasCarIssued">
                                        <div class="card custom-shadow">
                                            <div class="d-flex flex-column cb-home1">
                                                <div class="card-title d-flex align-items-center justify-content-between w-100">
                                                    <h5 class="card-title-font mb-0 me-2">3</h5>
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
                                <h5 class="text-center" v-html="$t('homePage.boxaRowGrpReceiver') + '<br />' + $t('homePage.boxaRowGrpReceiverDet')"></h5>
                            </div>
                            <div class="col-md-11">
                                <div class="row">
                                    <!-- ISSUED -->
                                    <div class="col-md-3 row-space" @click="onClickAction('ISSUED')" v-show="hasReceiver">
                                        <div class="card custom-shadow">
                                            <div class="d-flex flex-column cb-home2">
                                                <div class="card-title d-flex align-items-center justify-content-between w-100">
                                                    <h5 class="card-title-font mb-0 me-2">4</h5>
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
                                                    <h5 class="card-title-font mb-0 me-2">5</h5>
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
                                <h5 class="text-center" v-html="$t('homePage.boxaRowGrpIssueApprove') + '<br />' + $t('homePage.boxaRowGrpIssueApproveDet')"></h5>
                            </div>
                            
                            <div class="col-md-11">
                                <div class="row">
                                    <!-- ANALYZE	 -->
                                    <div class="col-md-3 row-space" @click="onClickAction('ANALYZE')" v-show ="hasIssuerApproval">
                                        <div class="card custom-shadow">
                                            <div class="d-flex flex-column cb-home3">
                                                <div class="card-title d-flex align-items-center justify-content-between w-100">
                                                    <h5 class="card-title-font mb-0 me-2">6</h5>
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

                                    <!-- REVIEW	 -->
                                    <div class="col-md-3 row-space" @click="onClickAction('REVIEW')" v-show ="hasVerification">
                                        <div class="card custom-shadow">
                                            <div class="d-flex flex-column cb-home3">
                                                <div class="card-title d-flex align-items-center justify-content-between w-100">
                                                    <h5 class="card-title-font mb-0 me-2">7</h5>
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

import { ref,onBeforeMount, onMounted,onUnmounted , computed,watch  } from 'vue';
import { useToast } from 'vue-toastification';

import { useStore } from 'vuex';
import { useRouter } from 'vue-router'; // Correct import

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
    const allFieldNamesSetting = await getGlobalsetting('CARDynamicFormTypeOption');
    console.log(allFieldNamesSetting);
        if (allFieldNamesSetting != null) {
            const allFieldNames = allFieldNamesSetting.map((item) => item.settingValue.trim());

            formTypeOption.value = allFieldNames.map((settingValue) => ({
            text: settingValue,
            id: settingValue
        }));
    }
};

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
            formtype:selectedFormType.value?.map(item => item.id),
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

const DynamicFlow = ref([]);
    const GetDynamicFlowConfiguration = async () => {

        const data = {
            search: '',
            searchADV: '',
            searchFTADV : '',
            delflag : false
        }

    const result = await store.dispatch('dfl/GetDynamicFlowConfiguration', data);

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

const AllFlow = async () => {
  await GetDynamicFlowConfiguration();
  if (selectedFormType.value && selectedFormType.value.length > 0) {
    hasRaiseCar.value = DynamicFlow.value.some(item =>
      selectedFormType.value.some(form => 
         item.FormType === form.id && item.flow.map(f => f.trim()).includes("RAISE CAR")
      )
    );
    hasDisposition.value = DynamicFlow.value.some(item =>
      selectedFormType.value.some(form => 
         item.FormType === form.id && item.flow.map(f => f.trim()).includes("DISPOSITION")
      )
    );
    hasCarIssued.value = DynamicFlow.value.some(item =>
      selectedFormType.value.some(form => 
         item.FormType === form.id && item.flow.map(f => f.trim()).includes("CAR ISSUED")
      )
    );
    hasReceiver.value = DynamicFlow.value.some(item =>
      selectedFormType.value.some(form => 
         item.FormType === form.id && item.flow.map(f => f.trim()).includes("RECEIVER")
      )
    );
    hasReceiverApproval.value = DynamicFlow.value.some(item =>
      selectedFormType.value.some(form => 
         item.FormType === form.id && item.flow.map(f => f.trim()).includes("RECEIVER APPROVAL")
      )
    );
    hasIssuerApproval.value = DynamicFlow.value.some(item =>
      selectedFormType.value.some(form => 
         item.FormType === form.id && item.flow.map(f => f.trim()).includes("ISSUER APPROVAL")
      )
    );
    hasVerification.value = DynamicFlow.value.some(item =>
      selectedFormType.value.some(form => 
         item.FormType === form.id && item.flow.map(f => f.trim()).includes("VERIFICATION")
      )
    );
  }else{
    hasRaiseCar.value = true;
    hasDisposition.value = true;
    hasCarIssued.value = true;
    hasReceiver.value = true;
    hasReceiverApproval.value = true;
    hasIssuerApproval.value = true;
    hasVerification.value = true;
  }
};
onBeforeMount(async () => {
    if (!store.getters['auth/isLoggedIn']) return;
    
});

onMounted(async () => {
    if(store.getters['auth/getUserPlant']){
        await GetFormAuthorize();
        await initializeFormTypeDropdownOptions();
        await AllFlow();
        const usrSttsAuth= await getUserStatusAuthorize();
        if(usrSttsAuth){
            if (usrSttsAuth.includes('ACTION-ISSUED')) {
                usrSttsAuth.push('ISSUED-REJECTED (WA)');
            }
            if (usrSttsAuth.includes('SUBMITED-EDIT')) {
                usrSttsAuth.push('SUBMITED-REJECT');
                usrSttsAuth.push('SUBMITED-APPEAL');
            }
            if (usrSttsAuth.includes('SUBMITED')) {
                usrSttsAuth.push('RE-SUBMIT');
                usrSttsAuth.push('RE-SUBMIT-APPEAL');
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

// watch(
//     () => selectedFormType.value,
//     (newFields) => {
//         GetTotalRecordForEachStts
//     }
// );

onUnmounted(() => {
});



</script>