<template>
    <div class="layout-px-spacing">
        <teleport to="#breadcrumb">
            <ul class="navbar-nav flex-row">
                <li>
                    <div class="page-header">
                        <nav class="breadcrumb-one" aria-label="breadcrumb">
                            <ol class="breadcrumb">
                                <li class="breadcrumb-item active" aria-current="page"><span>Report > Issue Feedback Report</span></li>
                            </ol>
                        </nav>
                    </div>
                </li>
            </ul>
        </teleport>

        <div class="row">
            <div class="col-xl-12 col-lg-12 col-md-12 col-12 layout-spacing">
                <div class="panel br-4">
                    <div class="panel-body">
                        <div class="row">
                            <div class="col-md-12 text-center h2 fw-bold"><label> {{ $t('issueFeedbckRpt.formTitle') }} </label></div>
                        </div>
                        
                        <div class="row  row-space-section">
                            <!-- Tabs Navigation -->
                            <ul class="nav nav-tabs" role="tablist">
                                <li class="nav-item">
                                    <button
                                    class="nav-link"
                                    :class="{ active: activeTab === 'tab1' }"
                                    @click="activeTab = 'tab1'"
                                    >
                                    Data
                                    </button>
                                </li>
                                <li class="nav-item">
                                    <button
                                    class="nav-link"
                                    :class="{ active: activeTab === 'tab2' }"
                                    @click="activeTab = 'tab2'"
                                    >
                                    Advance Filter
                                    </button>
                                </li>
                                <li class="nav-item">
                                    <button
                                    class="nav-link"
                                    :class="{ active: activeTab === 'tab3' }"
                                    @click="activeTab = 'tab3'"
                                    >
                                    Setting
                                    </button>
                                </li>
                            </ul>

                            <!-- Tabs Content -->
                            <div class="tab-content">
                                <div v-if="activeTab === 'tab1'" class="tab-pane active">
                                    <div class="row  row-space-section"></div>
                                    <div class="col-md-12">
                                        <DataTable :value="issuFeedbackContent" showGridlines stripedRows style="font-size:12px;" 
                                                paginator :rows="tablerowsPerPage" :rowsPerPageOptions="tablerowsPerPageOption"
                                                paginatorTemplate="RowsPerPageDropdown FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink"
                                                currentPageReportTemplate="{first} to {last} of {totalRecords}">
                                            <template #header>
                                                <div>show <input type="number" class="form-control-sm showentrieInput" id="txtShowentries" v-model="tablerowsPerPage" @change="showentriesChange"/> entries</div>
                                            </template>
                                            <Column expander style="width: 2rem" />
                                            <Column header="No.">
                                                <template #body="slotProps">
                                                {{ slotProps.index + 1 }}
                                                </template>
                                            </Column>
                                            <Column field="formType" :header="$t('issueFeedbckRpt.formType')" :sortable="true">
                                                <template #filter="{ filterModel, filterCallback }">
                                                    <InputText v-model="filterModel.value" type="text" @input="filterCallback()" />
                                                </template>
                                            </Column>
                                            <Column field="formNo" :header="$t('issueFeedbckRpt.formNo')" :sortable= "true"></Column>
                                            <Column v-for="col in filteredColumns" 
                                                    :key="col.field" 
                                                    :field="col.field" 
                                                    :header="col.header" 
                                                    :sortable="col.sortable">
                                                <template v-if="col.format" #body="slotProps">
                                                    {{ col.format === 'formatDate' ? formatDate(slotProps.data[col.field]) : formatDatefull(slotProps.data[col.field]) }}
                                                </template>
                                            </Column>
                                            <Column field="status" :header="$t('issueFeedbckRpt.status')" :sortable= "true"></Column>
                                            <Column field="status" :header="$t('issueFeedbckRpt.action')">
                                                <template #body="slotProps">
                                                    <div class="d-flex justify-content-center align-items-center h-100">
                                                        <div class="dropdown">
                                                            <!-- Main button -->
                                                            <button 
                                                                class="btn btn-primary btn-sm dropdown-toggle" 
                                                                type="button" 
                                                                id="dropdownMenuButton" 
                                                                data-bs-toggle="dropdown" 
                                                                aria-expanded="false" >
                                                                {{ $t('issueFeedbckRpt.action') }} &nbsp;&nbsp;&nbsp;
                                                                <i class="bi bi-caret-down-square-fill" style="color: white;"></i>
                                                            </button>

                                                            <ul class="dropdown-menu dropdown-menu-end" aria-labelledby="dropdownMenuButton">
                                                                <!-- Preview button -->
                                                                <li>
                                                                    <a class="dropdown-item" @click="onClickAction(slotProps.data.formNo, 'PREVIEW')" >
                                                                        <i class="bi bi-eye" style="color: blue;"></i> {{$t('issueFeedbckRpt.preview')}}
                                                                    </a>
                                                                </li>

                                                                <!-- Conditionally render Edit button -->
                                                                <li v-if="isbtnActionAuthorize(slotProps.data.status, 'EDIT')">
                                                                    <a class="dropdown-item" @click="onClickAction(slotProps.data.formNo, 'EDIT')" >
                                                                        <i class="bi bi-pencil-square" style="color: orangered;"></i> {{ $t('issueFeedbckRpt.edit') }}
                                                                    </a>
                                                                </li>

                                                                <!-- Conditionally render Acknowledge button -->
                                                                <li v-if="isbtnActionAuthorize(slotProps.data.status, 'ACKNOWLEDGE')">
                                                                    <a class="dropdown-item" @click="onClickAction(slotProps.data.formNo, 'ACKNOWLEDGE')">
                                                                        <i class="bi bi-check" style="color: darkgreen;"></i> {{ $t('issueFeedbckRpt.acknowledge') }}
                                                                    </a>
                                                                </li>

                                                                <li v-if="isbtnActionAuthorize(slotProps.data.status, 'PDA-DECISION')">
                                                                    <a class="dropdown-item" @click="onClickAction(slotProps.data.formNo, 'PDA-DECISION')">
                                                                        <i class="bi bi-pencil-square" style="color: orangered;"></i> {{ $t('issueFeedbckRpt.pdaDecision') }}
                                                                    </a>
                                                                </li>

                                                                <li v-if="isbtnActionAuthorize(slotProps.data.status, 'PDA-APPROVAL')">
                                                                    <a class="dropdown-item" @click="onClickAction(slotProps.data.formNo, 'PDA-APPROVAL')">
                                                                        <i class="bi bi-check" style="color: darkgreen;"></i> {{ $t('issueFeedbckRpt.pdaApproval') }}
                                                                    </a>
                                                                </li>

                                                                <li v-if="isbtnActionAuthorize(slotProps.data.status, 'RECEIVER-ACT')">
                                                                    <a class="dropdown-item" @click="onClickAction(slotProps.data.formNo, 'RECEIVER-ACT')">
                                                                        <i class="bi bi-pencil-square" style="color: orangered;"></i> {{ $t('issueFeedbckRpt.recAction') }}
                                                                    </a>
                                                                </li>

                                                                <li v-if="isbtnActionAuthorize(slotProps.data.status, 'RECEIVER-APPROVAL')">
                                                                    <a class="dropdown-item" @click="onClickAction(slotProps.data.formNo, 'RECEIVER-APPROVAL')">
                                                                        <i class="bi bi-check" style="color: darkgreen;"></i> {{ $t('issueFeedbckRpt.recApproval') }}
                                                                    </a>
                                                                </li>

                                                                <li v-if="isbtnActionAuthorize(slotProps.data.status, 'PDA-REVIEW')">
                                                                    <a class="dropdown-item" @click="onClickAction(slotProps.data.formNo, 'PDA-REVIEW')">
                                                                        <i class="bi bi-check" style="color: darkgreen;"></i> {{ $t('issueFeedbckRpt.pdaReview') }}
                                                                    </a>
                                                                </li>

                                                                <li v-if="isbtnActionAuthorize(slotProps.data.status, 'REVIEWER-ACTION')">
                                                                    <a class="dropdown-item" @click="onClickAction(slotProps.data.formNo, 'REVIEWER-ACTION')">
                                                                        <i class="bi bi-check" style="color: darkgreen;"></i> {{ $t('issueFeedbckRpt.revAction') }}
                                                                    </a>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </template>
                                            </Column>
                                            <template #expansion="slotProps">
                                            <div class="p-4">
                                                <h5>Details for {{ slotProps.data.name }}</h5>
                                                <p>Additional details here...</p>
                                            </div>
                                            </template>
                                        </DataTable>
                                    </div>
                                </div>
                                <div v-if="activeTab === 'tab2'" class="tab-pane active">
                                    <div class="row  row-space-section"></div>
                                    <div class="row">
                                        <div class="col-md-3">
                                            <label for="ddlFormType" v-text="$t('issueFeedbckRpt.formType')"></label>
                                            <Multiselect id="ddlFormType" v-model="selectedFormType" 
                                                :options="formTypeOption" 
                                                :multiple="true"
                                                :close-on-select="true"
                                                :preserve-selection="true"
                                                noOptionsText="No options available"
                                                placeholder="Select options"
                                                selectLabel="Select"
                                                deselectLabel="remove"
                                                :showLabels="true"
                                                label="text"
                                                track-by="id"
                                                :allow-clear="true"
                                                class="custom-multiselect" 
                                                openDirection="below">
                                                <template #noResult>
                                                    Oops! No Matching Data Found.
                                                </template>
                                            </Multiselect>
                                        </div>

                                        <div class="col-md-3">
                                            <label for="ddlFormNumber" v-text="$t('issueFeedbckRpt.formNo')"></label>
                                            <Multiselect id="ddlFormNumber" v-model="selectedFormNumber" 
                                                :options="FormNumberOption" 
                                                :multiple="true"
                                                :close-on-select="true"
                                                :preserve-selection="true"
                                                noOptionsText="No options available"
                                                placeholder="Select options"
                                                selectLabel="Select"
                                                deselectLabel="remove"
                                                :showLabels="true"
                                                label="text"
                                                track-by="id"
                                                :allow-clear="true"
                                                class="custom-multiselect" 
                                                openDirection="below">
                                                <template #noResult>
                                                    Oops! No Matching Data Found.
                                                </template>
                                            </Multiselect>
                                        </div>

                                        <div class="col-md-3">
                                            <label for="ddlStatus" v-text="$t('issueFeedbckRpt.status')"></label>
                                            <Multiselect id="ddlStatus" v-model="selectedStatus" :options="statusOption"
                                            :multiple="true"
                                            :close-on-select="true"
                                            :preserve-selection="true"
                                            noOptionsText="No options available"
                                            placeholder="Select options"
                                            selectLabel="Select"
                                            deselectLabel="remove"
                                            :showLabels="true"
                                            label="text"
                                            track-by="id"
                                            :allow-clear="true"
                                            class="custom-multiselect" 
                                            openDirection="below">
                                            <template #noResult>
                                                Oops! No Matching Data Found.
                                            </template>
                                            </Multiselect>    
                                        </div>

                                        <div class="col-md-3">
                                            <label for="ddldept" v-text="$t('issueFeedbckRpt.dept')"></label>
                                            <Multiselect id="ddlFormType" v-model="selectedDept" 
                                                :options="deptOption" 
                                                :multiple="true"
                                                :close-on-select="true"
                                                :preserve-selection="true"
                                                noOptionsText="No options available"
                                                placeholder="Select options"
                                                selectLabel="Select"
                                                deselectLabel="remove"
                                                :showLabels="true"
                                                label="text"
                                                track-by="id"
                                                :allow-clear="true"
                                                class="custom-multiselect" 
                                                openDirection="below">
                                                <template #noResult>
                                                    Oops! No Matching Data Found.
                                                </template>
                                            </Multiselect>
                                        </div>

                                        <div class="col-md-3">
                                            <label for="ddlProcGrp">Process Group</label>
                                            <Multiselect id="ddlProcGrp"
                                                v-model="selectedProcGrp"
                                                :options="ProcGrpoptions"
                                                :multiple="true"
                                                :close-on-select="true"
                                                :preserve-selection="true"
                                                noOptionsText="No options available"
                                                placeholder="Select options"
                                                selectLabel="Select"
                                                deselectLabel="remove"
                                                :showLabels="true"
                                                openDirection="below"
                                                label="text"
                                                track-by="id"
                                                :allow-clear="true"
                                                class="custom-multiselect"
                                                >
                                                <template #noResult>
                                                    Oops! No Matching Data Found.
                                                </template>
                                            </Multiselect>
                                        </div>

                                        <div class="col-md-3">
                                            <label for="ddlProduc">Product</label>
                                            <Multiselect id="ddlProduc"
                                            v-model="selectedProduct"
                                            :options="Productoptions"
                                            :multiple="true"
                                            :close-on-select="true"
                                            :preserve-selection="true"
                                            noOptionsText="No options available"
                                            placeholder="Select options"
                                            selectLabel="Select"
                                            deselectLabel="remove"
                                            :showLabels="true"
                                            openDirection="below"
                                            label="text"
                                            track-by="id"
                                            :allow-clear="true"
                                            class="custom-multiselect"
                                            >
                                            <template #noResult>
                                                Oops! No Matching Data Found.
                                            </template>
                                            </Multiselect>
                                        </div>

                                        <div class="col-md-3">
                                            <label for="ddlModel">Model</label>
                                            <Multiselect id="ddlModel"
                                            v-model="selectedModel"
                                            :options="Modeloptions"
                                            :multiple="true"
                                            :close-on-select="true"
                                            :preserve-selection="true"
                                            noOptionsText="No options available"
                                            placeholder="Select options"
                                            selectLabel="Select"
                                            deselectLabel="remove"
                                            :showLabels="true"
                                            label="text"
                                            track-by="id"
                                            :allow-clear="true"
                                            class="custom-multiselect" 
                                            openDirection="below"
                                            >
                                            <template #noResult>
                                                Oops! No Matching Data Found.
                                            </template>
                                            </Multiselect>
                                        </div>

                                        <div class="col-md-3">
                                            <label for="ddlMatType">Material Type</label>
                                            <Multiselect id="ddlMatType"
                                                v-model="selectedMatType"
                                                :options="MatTypeoptions"
                                                :multiple="true"
                                                :close-on-select="true"
                                                :preserve-selection="true"
                                                noOptionsText="No options available"
                                                placeholder="Select options"
                                                selectLabel="Select"
                                                deselectLabel="remove"
                                                :showLabels="true"
                                                openDirection="below"
                                                label="text"
                                                track-by="id"
                                                :allow-clear="true"
                                                class="custom-multiselect"
                                                >
                                                <template #noResult>
                                                    Oops! No Matching Data Found.
                                                </template>
                                            </Multiselect>
                                        </div>

                                        <div class="col-md-6">
                                            <label for="txtMatCode">Material</label>
                                            <div class="custom-multiselect-wrapper">
                                                <Multiselect id="ddlMatCode"
                                                    v-model="selectedMatCode"
                                                    :options="MatCodeoptions"
                                                    :multiple="true"
                                                    :close-on-select="true"
                                                    :preserve-selection="true"
                                                    noOptionsText="No options available"
                                                    placeholder="Select options"
                                                    selectLabel="Select"
                                                    deselectLabel="remove"
                                                    :showLabels="true"
                                                    openDirection="below"
                                                    label="text"
                                                    track-by="id"
                                                    :allow-clear="true"
                                                    class="custom-multiselect"
                                                    @search-change="onSearchMatChange">
                                                    <template #noResult>
                                                        {{ searchTermMatcode.length === 0 ? '' : (searchTermMatcode.length < 3 ? 'Please enter Min 3 char' : 'Oops! No Matching Data Found.') }}
                                                    </template>
                                                    <template #noOptions>
                                                        Please enter Min 3 char
                                                    </template>
                                                    <template #singleLabel="{ option }">
                                                        {{ option.id }}
                                                    </template>
                                                </Multiselect>
                                            </div>
                                        </div>

                                        <div class="col-md-6">
                                            <label for="ddlVendor">Vendor</label>
                                            <Multiselect id="ddlVendor"
                                                v-model="selectedVendor"
                                                :options="Vendoroptions"
                                                :multiple="true"
                                                :close-on-select="true"
                                                :preserve-selection="true"
                                                noOptionsText="No options available"
                                                placeholder="Select options"
                                                selectLabel="Select"
                                                deselectLabel="remove"
                                                :showLabels="true"
                                                openDirection="below"
                                                label="text"
                                                track-by="id"
                                                :allow-clear="true"
                                                class="custom-multiselect"
                                                >
                                                <template #noResult>
                                                    Oops! No Matching Data Found.
                                                </template>
                                            </Multiselect>
                                        </div>
                                    </div>

                                    <div class="row">
                                        <div class="col-md-3">
                                            <label for="ddlDateType" v-text="$t('issueFeedbckRpt.dateType')"></label>
                                            <Multiselect id="ddlDateType" v-model="selectedDateType" 
                                                :options="DateTypeOption" 
                                                :multiple="false"
                                                :close-on-select="true"
                                                :preserve-selection="true"
                                                noOptionsText="No options available"
                                                placeholder="Select options"
                                                selectLabel="Select"
                                                deselectLabel="remove"
                                                :showLabels="true"
                                                label="text"
                                                track-by="id"
                                                :allow-clear="true"
                                                class="custom-multiselect" 
                                                >
                                                <template #noResult>
                                                    Oops! No Matching Data Found.
                                                </template>
                                            </Multiselect>
                                        </div>
                                        <div class="col-md-3">
                                            <label for="txtFromDate" v-text="$t('issueFeedbckRpt.fromDate')"></label>
                                            <VueDatePicker
                                                id="txtFromDate"
                                                auto-apply
                                                placeholder="Select Date"
                                                v-model="selectedFromDate"
                                                :enable-time-picker="false"
                                                :auto-position="true"
                                                :range="false"
                                                :clearable="true"
                                                :format="dateFormat"
                                                :class="{ 'input-dark-mode': isDarkMode }"
                                            >
                                            </VueDatePicker>
                                        </div>
                                        <div class="col-md-3">
                                            <label for="txtToDate" v-text="$t('issueFeedbckRpt.toDate')"></label>
                                            <VueDatePicker
                                                id="txtToDate"
                                                auto-apply
                                                placeholder="Select Date"
                                                v-model="selectedToDate"
                                                :enable-time-picker="false"
                                                :auto-position="true"
                                                :range="false"
                                                :clearable="true"
                                                :format="dateFormat"
                                                :class="{ 'input-dark-mode': isDarkMode }"
                                            >
                                            </VueDatePicker>
                                        </div>

                                        <div class="col-md-3">
                                            <label style="color: transparent;"> - </label>
                                            <button type="button" class="btn btn-primary w-100" @click="GetData" v-text="$t('issueFeedbckRpt.loadData')"></button>
                                        </div>
                                    </div>
                                </div>
                                <div v-if="activeTab === 'tab3'" class="tab-pane active">
                                    <div class="row  row-space-section"></div>
                                    <div class="row">
                                        <div class="col-md-12" style="padding-top:10px;">
                                            <label for="ddlColToShow" v-text="$t('issueFeedbckRpt.columnToshow')"></label>
                                            <Multiselect id="ddlColToShow" v-model="filteredColumns" 
                                                :options="columns" 
                                                :multiple="true"
                                                :close-on-select="false"
                                                noOptionsText="No options available"
                                                placeholder="Select Column To Show options"
                                                selectLabel="Select"
                                                deselectLabel="remove"
                                                :showLabels="true"
                                                label="header"
                                                track-by="field"
                                                :allow-clear="true"
                                                class="custom-multiselect" 
                                                openDirection="below"
                                                @update:modelValue="onSelectddlColToShowChange">
                                                <template #noResult>
                                                    Oops! No Matching Data Found.
                                                </template>
                                            </Multiselect>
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

</style>

<script setup>
import { useMeta } from '@/utils/use-meta';

import { useI18n } from 'vue-i18n';
const { t } = useI18n();

useMeta({ title: t('IssueSubmission') });

import { ref,onBeforeMount, onMounted,onUnmounted , computed,watch  } from 'vue';
import { useToast } from 'vue-toastification';

import { useStore } from 'vuex';
import { useRouter } from 'vue-router'; // Correct import

import { debounce } from 'lodash';
import moment from 'moment';
import VueDatePicker from '@vuepic/vue-datepicker';
import '@vuepic/vue-datepicker/dist/main.css';
import Swal from 'sweetalert2';
import { Modal } from 'bootstrap';

// import MultiselectPrime from 'primevue/multiselect';
// import FloatLabel from 'primevue/floatlabel';
// import 'primevue/resources/themes/saga-blue/theme.css';   
// import 'primevue/resources/primevue.min.css';            
// import 'primeicons/primeicons.css';

import Multiselect from '@suadelabs/vue3-multiselect';
import '@suadelabs/vue3-multiselect/dist/vue3-multiselect.css';
import Cookies from 'js-cookie';
import Column from 'primevue/column';

const components = {
    VueDatePicker,
    // MultiselectPrime,
    Multiselect,
    // FloatLabel,
    // Column,
};

const store = useStore()
const toast = useToast();
const router = useRouter();

const isDarkMode = computed(() => store.getters['isDarkMode']);
const ReportParam = computed(() => store.getters.paramStatus);
const activeTab = ref('tab2');

const UserStatusAuth = ref([]);
const formTypeOption = ref([
{ id: 'NCR', text: 'NCR' },
{ id: 'QFR', text: 'QFR' },
]);
const selectedFormType = ref(null);

const FormNumberOption = ref([]);
const selectedFormNumber = ref(null);
const getFormNumber = async () => {
    const data = {
        plant: store.getters['auth/getUserPlant'],
        deptAuthList: SuppOrDeptoptions.value,
        productAuthList: productAuthList.value
    }

    const result = await store.dispatch('ifbr/GetFormNumberListFilter', data);
    if(result != null){
        FormNumberOption.value = result.map((item, index) => ({
            id: item, 
            text: item
        }));
    }
}

const statusOption = ref([]);
const selectedStatus = ref(null);

const SuppOrDeptoptions = ref([]);
const selectedDept = ref('');
const deptOption = ref([]);
const GetSystemDeptVsUser = async () => {
    const data = {
        plant: store.getters['auth/getUserPlant'],
        Userid: store.getters['auth/getUserId']
    }

    const result = await store.dispatch('ism/GetSystemDeptVsUser', data);
    if(result != null){
        SuppOrDeptoptions.value = result.map((item) => item.dept);
    }
}
const GetDeptListFilter = async () => {
    const data = {
        plant: store.getters['auth/getUserPlant'],
        deptAuthList: SuppOrDeptoptions.value,
        productAuthList: productAuthList.value
    }

    const result = await store.dispatch('ifbr/GetDeptListFilter', data);
    if(result != null){
        deptOption.value = result.map((item, index) => ({
            id: item, 
            text: item
        }));
    }
}

const selectedProcGrp = ref('');
const ProcGrpoptions = ref([]);
const getProcGrp = async () => {
    const data = {
        plant: store.getters['auth/getUserPlant'],
        deptAuthList: SuppOrDeptoptions.value,
        productAuthList: productAuthList.value
    }

    const result = await store.dispatch('ifbr/GetprocecessGrpCodeFilter', data);
    console.log(result)
    if(result != null){
        ProcGrpoptions.value = result.map((item, index) => ({
            id: item.procecessGrpCode == null ? 'NA' : item.procecessGrpCode, 
            text: item.procecessGrpDesc == null ? 'NA' : (item.procecessGrpCode + ' - ' + item.procecessGrpDesc),
            procGrpDesc: item.procecessGrpDesc,
        }));
    }
}

const productAuthList = ref([]);
const selectedProduct = ref('');
const Productoptions = ref([]);
const getProductAuth = async () => {
    const data = {
        plant: store.getters['auth/getUserPlant'],
        Userid: store.getters['auth/getUserId']
    }

    const result = await store.dispatch('ism/GetProduct', data);
    if(result != null){
        productAuthList.value = result.map((item) => item.product);
    }
}
const getProduct = async () => {
    const data = {
        plant: store.getters['auth/getUserPlant'],
        deptAuthList: SuppOrDeptoptions.value,
        productAuthList: productAuthList.value
    }

    const result = await store.dispatch('ifbr/GetproductListFilter', data);
    if(result != null){
        Productoptions.value = result.map((item, index) => ({
            id: item, 
            text: item
        }));
    }
}

const selectedModel = ref('');
const Modeloptions = ref([]);
const getModel = async () => {
    const data = {
        plant: store.getters['auth/getUserPlant'],
        deptAuthList: SuppOrDeptoptions.value,
        productAuthList: productAuthList.value
    }

    const result = await store.dispatch('ifbr/GetModelListFilter', data);
    if(result != null){
        Modeloptions.value = result.map((item, index) => ({
            id: item, 
            text: item
        }));
    }
}

const selectedMatType = ref('');
const MatTypeoptions = ref([]);
const getMatType = async () => {
    const data = {
        plant: store.getters['auth/getUserPlant'],
        deptAuthList: SuppOrDeptoptions.value,
        productAuthList: productAuthList.value
    }

    const result = await store.dispatch('ifbr/GetMatTypeListFilter', data);
    if(result != null){
        MatTypeoptions.value = result.map((item, index) => ({
            id: item, 
            text: item
        }));
    }
}

const selectedMatCode = ref(null);
const MatCodeoptions = ref([]);
const searchTermMatcode = ref('');
const onSearchMatChange = debounce(async (searchText) => {
    searchTermMatcode.value = searchText;
    if (searchTermMatcode.value.length < 3) {
        MatCodeoptions.value = []; // Clear options if less than 3 chars
    } else {
        await GetMaterial();
    }
}, 500);
const GetMaterial = async () => {
    const data = {
        plant: store.getters['auth/getUserPlant'],
        deptAuthList: SuppOrDeptoptions.value,
        productAuthList: productAuthList.value,
        searchTerm: searchTermMatcode.value
    }

    const result = await store.dispatch('ifbr/GetMaterialListFilter', data);
    if(result != null){
        MatCodeoptions.value = result.map((item, index) => ({
            id: item.material, 
            text: item.material + ' - ' + item.materialDesc,
            desc: item.materialDesc, 
            product: item.product, 
            matgrp: item.matgrp, 
            materialType: item.materialType
        }));
    }
}

const selectedVendor = ref('');
const Vendoroptions = ref([]);
const getVendor = async () => {
    const data = {
        plant: store.getters['auth/getUserPlant'],
        deptAuthList: SuppOrDeptoptions.value,
        productAuthList: productAuthList.value
    }

    const result = await store.dispatch('ifbr/GetVendorListFilter', data);
    if(result != null){
        Vendoroptions.value = result.map((item, index) => ({
            id: item.vendorCode == null ? 'NA' : item.vendorCode, 
            text: item.vendorCode == null ? 'NA' : (item.vendorCode + ' - ' + item.vendDesc),
            vendDesc: item.vendDesc,
        }));
    }
}

const dateFormat = ref('dd-MM-yyyy');
const selectedDateType = ref(null);
const DateTypeOption = ref([]);
const selectedFromDate = ref(null);
const selectedToDate = ref(null);

const issuFeedbackContent = ref([]);
const tablerowsPerPage = ref(5);
const tablerowsPerPageOption = ref([5]);
const issuFeedbackContentDet = ref([]);

const showentriesChange = async () => {
    tablerowsPerPageOption.value = [tablerowsPerPage];
}
const getUserStatusAuthorize = async () => {
    const data = {
        plant: store.getters['auth/getUserPlant'],
        Userid: store.getters['auth/getUserId']
    }

    return await store.dispatch('ism/getUserStatusAuthorize', data);
}

const isbtnActionAuthorize = (status, useraction) => {
    if(status === 'SUBMITED' && UserStatusAuth.value.includes(status) && useraction === "EDIT"){
        return true;
    }
    else if(status === 'SUBMITED' && UserStatusAuth.value.includes(status) && useraction === "ACKNOWLEDGE"){
        return true;
    }
    else if( (status === 'OPEN' || status === 'PDA-DECISION') && UserStatusAuth.value.includes(status) && useraction === "PDA-DECISION"){
        return true;
    }
    else if(status === 'PDA-DECISION' && UserStatusAuth.value.includes(status) && useraction === "PDA-APPROVAL"){
        return true;
    }
    else if( (status === 'ISSUED' || status === 'ISSUED-REJECTED (WA)' || status === 'ACTION-ISSUED') 
    && UserStatusAuth.value.includes(status) && useraction === "RECEIVER-ACT"){
        return true;
    }
    else if( (status === 'ISSUED-REJECTED (WA)' || status === 'ACTION-ISSUED') 
    && UserStatusAuth.value.includes(status) && useraction === "RECEIVER-APPROVAL"){
        return true;
    }
    else if(status === 'ANALYZE' && UserStatusAuth.value.includes(status) && useraction === "PDA-REVIEW"){
        return true;
    }
    else if(status === 'REVIEW' && UserStatusAuth.value.includes(status) && useraction === "REVIEWER-ACTION"){
        return true;
    }
    else{
        return false;
    }
};


const onClickAction = async (formNumber,useraction) => {
    store.dispatch('updateIssueData', { FormNumber: formNumber, userAction: useraction });
    router.push({ name: 'issueSubmission' });
};

const formatDate = (date) => {
    return moment(date).format('DD-MM-YYYY'); // Customize the format as needed
};

const formatDatefull = (date) => {
    return moment(date).format('DD-MM-YYYY HH:mm:ss'); // Customize the format as needed
};

const columns = computed(() =>[
    { field: 'plant', header: t('issueFeedbckRpt.plant'),sortable: true },
    //{ field: 'formType', header: t('issueFeedbckRpt.formType'), sortable: true },
    //{ field: 'formNo', header: t('issueFeedbckRpt.formNo'), sortable: true },
    { field: 'detectionDate', header: t('issueFeedbckRpt.detectionDate'), format: 'formatDate', sortable: true },
    { field: 'product', header: t('issueFeedbckRpt.product'), sortable: true },
    { field: 'model', header: t('issueFeedbckRpt.model'), sortable: true },
    { field: 'materialType', header: t('issueFeedbckRpt.materialType'), sortable: true },
    { field: 'materialCode', header: t('issueFeedbckRpt.materialCode'), sortable: true },
    { field: 'samplingCheck', header: t('issueFeedbckRpt.samplingCheck'), sortable: true },
    { field: 'dept', header: t('issueFeedbckRpt.dept'), sortable: true },
    { field: 'vendorCode', header: t('issueFeedbckRpt.vendorCode'), sortable: true },
    { field: 'vendorDesc', header: t('issueFeedbckRpt.vendorDesc'), sortable: true },
    { field: 'tttlQty', header: t('issueFeedbckRpt.tttlQty'), sortable: true },
    { field: 'tttlQtyUOM', header: t('issueFeedbckRpt.tttlQtyUOM'), sortable: true },
    { field: 'affectedCavity', header: t('issueFeedbckRpt.affectedCavity'), sortable: true },
    { field: 'issueType', header: t('issueFeedbckRpt.issueType'), sortable: true },
    { field: 'nCCategory', header: t('issueFeedbckRpt.nCCategory'), sortable: true },
    { field: 'nCReason', header: t('issueFeedbckRpt.nCReason'), sortable: true },
    { field: 'nCDescription', header: t('issueFeedbckRpt.nCDescription'), sortable: true },
    // { field: 'status', header: t('issueFeedbckRpt.status'), sortable: true },
    { field: 'issueBy', header: t('issueFeedbckRpt.issueBy'), sortable: true },
    { field: 'isssueByName', header: t('issueFeedbckRpt.issueByName'), sortable: true },
    { field: 'issueDate', header: t('issueFeedbckRpt.issueDate'), format: 'formatDatefull', sortable: true },
    { field: 'issueByComment', header: t('issueFeedbckRpt.issueByComment'), sortable: true },
    { field: 'issueUpdatedBy', header: t('issueFeedbckRpt.issueUpdatedBy'), sortable: true },
    { field: 'issueUpdatedByName', header: t('issueFeedbckRpt.issueUpdatedByName'), sortable: true },
    { field: 'issueUpdatedDate', header: t('issueFeedbckRpt.issueUpdatedDate'), format: 'formatDatefull', sortable: true },
    { field: 'acknowledgeBy', header: t('issueFeedbckRpt.acknowledgeBy'), sortable: true },
    { field: 'acknowledgeByname', header: t('issueFeedbckRpt.acknowledgeByname'), sortable: true },
    { field: 'acknowledgeByDate', header: t('issueFeedbckRpt.acknowledgeByDate'), format: 'formatDatefull', sortable: true },
    { field: 'acknowledgeByComment', header: t('issueFeedbckRpt.acknowledgeByComment'), sortable: true },
    { field: 'pDAActionBy', header: t('issueFeedbckRpt.pDAActionBy'), sortable: true },
    { field: 'pDAActionByName', header: t('issueFeedbckRpt.pDAActionByName'), sortable: true },
    { field: 'pDAActionDate', header: t('issueFeedbckRpt.pDAActionDate'), format: 'formatDatefull', sortable: true },
    { field: 'pDAActionImmAct', header: t('issueFeedbckRpt.pDAActionImmAct'), sortable: true },
    { field: 'pDAActionComment', header: t('issueFeedbckRpt.pDAActionComment'), sortable: true },
    { field: 'pDAActionUpdatedBy', header: t('issueFeedbckRpt.pDAActionUpdatedBy'), sortable: true },
    { field: 'pDAActionUpdatedByName', header: t('issueFeedbckRpt.pDAActionUpdatedByName'), sortable: true },
    { field: 'pDAActionUpdatedDate', header: t('issueFeedbckRpt.pDAActionUpdatedDate'), format: 'formatDatefull', sortable: true },
    { field: 'pDAAprovalBy', header: t('issueFeedbckRpt.pDAAprovalBy'), sortable: true },
    { field: 'pDAAprovalByName', header: t('issueFeedbckRpt.pDAAprovalByName'), sortable: true },
    { field: 'pDAAprovalDate', header: t('issueFeedbckRpt.pDAAprovalDate'), format: 'formatDatefull', sortable: true },
    { field: 'immActRecDetail', header: t('issueFeedbckRpt.immActRecDetail'), sortable: true },
    { field: 'costPC', header: t('issueFeedbckRpt.costPC'), sortable: true },
    { field: 'curency', header: t('issueFeedbckRpt.curency'), sortable: true },
    { field: 'actionResult', header: t('issueFeedbckRpt.actionResult'), sortable: true },
    { field: 'receiveActionRootCause', header: t('issueFeedbckRpt.receiveActionRootCause'), sortable: true },
    { field: 'rootCauseDetail', header: t('issueFeedbckRpt.rootCauseDetail'), sortable: true },
    { field: 'procecessGrpCode', header: t('issueFeedbckRpt.procecessGrpCode'), sortable: true },
    { field: 'receiveCorrectiveAct', header: t('issueFeedbckRpt.receiveCorrectiveAct'), sortable: true },
    { field: 'effectivedate', header: t('issueFeedbckRpt.effectivedate'), format: 'formatDate', sortable: true },
    { field: 'receiveActionComment', header: t('issueFeedbckRpt.receiveActionComment'), sortable: true },
    { field: 'receiveActionRejectReason', header: t('issueFeedbckRpt.receiveActionRejectReason'), sortable: true },
    { field: 'receiveActionBy', header: t('issueFeedbckRpt.receiveActionBy'), sortable: true },
    { field: 'receiveActionByName', header: t('issueFeedbckRpt.receiveActionByName'), sortable: true },
    { field: 'receiveActionDate', header: t('issueFeedbckRpt.receiveActionDate'), format: 'formatDatefull', sortable: true },
    { field: 'reviewDate', header: t('issueFeedbckRpt.reviewDate'), format: 'formatDate', sortable: true },
    { field: 'receiveActionUpdatedBy', header: t('issueFeedbckRpt.receiveActionUpdatedBy'), sortable: true },
    { field: 'receiveActionUpdatedByName', header: t('issueFeedbckRpt.receiveActionUpdatedByName'), sortable: true },
    { field: 'receiveActionUpdatedDate', header: t('issueFeedbckRpt.receiveActionUpdatedDate'), format: 'formatDatefull', sortable: true },
    { field: 'receiveAprovalBy', header: t('issueFeedbckRpt.receiveAprovalBy'), sortable: true },
    { field: 'receiveAprovalByName', header: t('issueFeedbckRpt.receiveAprovalByName'), sortable: true },
    { field: 'receiveAprovalDate', header: t('issueFeedbckRpt.receiveAprovalDate'), format: 'formatDatefull', sortable: true },
    { field: 'pDAReviewBy', header: t('issueFeedbckRpt.pDAReviewBy'), sortable: true },
    { field: 'pDAReviewByName', header: t('issueFeedbckRpt.pDAReviewByName'), sortable: true },
    { field: 'pDAReviewDate', header: t('issueFeedbckRpt.pDAReviewDate'), format: 'formatDatefull', sortable: true },
    { field: 'pDAReviewComment', header: t('issueFeedbckRpt.pDAReviewComment'), sortable: true },
    { field: 'reviewBy', header: t('issueFeedbckRpt.reviewBy'), sortable: true },
    { field: 'reviewByName', header: t('issueFeedbckRpt.reviewByName'), sortable: true },
    { field: 'reviewMethod', header: t('issueFeedbckRpt.reviewMethod'), sortable: true }
]);

const selectedColumns = computed(() => {
    return columns.value.map(col => col.field);
});
const filteredColumns = ref([]);
const onSelectddlColToShowChange = computed(() => {
    const colmselectd = JSON.stringify(filteredColumns.value);
    
    Cookies.set('ColToShow', colmselectd, {
        secure: true,             // Ensures the cookie is sent only over HTTPS
        sameSite: 'Strict',       // Prevents cross-site request forgery (CSRF) attacks
        expires: 365 * 100,       // Set expiration (in days)
        path: '/',                // Path for which the cookie is valid
      });
});


const getDefToShow = async () => {
    const cookieValue = Cookies.get('ColToShow');
    if(cookieValue != null){
        if(cookieValue.length > 0){
            filteredColumns.value = JSON.parse(cookieValue);
        }
    }
}

onBeforeMount(async () => {
    try {
        //prevent calling api for menu before login
        if (!store.getters['auth/isLoggedIn']) return;
    }
    catch (e) {
        toast.error(e.message)
    }
});

onMounted(async () => {
    
    const usrSttsAuth= await getUserStatusAuthorize();
    if(usrSttsAuth){
        if (usrSttsAuth.includes('ACTION-ISSUED')) {
            usrSttsAuth.push('ISSUED-REJECTED (WA)');
        }
        UserStatusAuth.value = usrSttsAuth;
    }

    await GetSystemDeptVsUser();
    await getProductAuth();
    await GetDeptListFilter();
    await getFormNumber();
    await getProcGrp();
    await getProduct();
    await getModel();
    await getMatType();
    await getVendor();

    selectedStatus.value = [];
    statusOption.value = [
    { id: 'SUBMITED', text: 'SUBMITED' },
    { id: 'OPEN', text: 'OPEN' },
    { id: 'PDA-DECISION', text: 'PDA-DECISION' },
    { id: 'ISSUED-REJECTED (WA)', text: 'ISSUED-REJECTED (WA)' },
    { id: 'ACTION-ISSUED', text: 'ACTION-ISSUED' },
    { id: 'ISSUED-REJECTED', text: 'ISSUED-REJECTED' },
    { id: 'ANALYZE', text: 'ANALYZE' },
    { id: 'VOID', text: 'VOID' },
    { id: 'REJECT', text: 'REJECT' },
    { id: 'REVIEW', text: 'REVIEW' },
    { id: 'NOT EFFECTIVE', text: 'NOT EFFECTIVE' },
    { id: 'COMPLETE', text: 'COMPLETE' },
    ];

    DateTypeOption.value = [
    { id: 'DetectionDate', text: t('issueFeedbckRpt.detectionDate') },
    { id: 'EffectiveDate', text: t('issueFeedbckRpt.effectivedate') },
    ];

    await getDefToShow();

    if(ReportParam.value){
        const sttsID = ReportParam.value?.paramStatus;
        const sttsOpt = statusOption.value.find(option => option.id === sttsID);
        console.log(sttsOpt)
        if(sttsID){
            if (!sttsOpt) {
                const newOpt = { id: sttsID, text: `${sttsID}` };
                statusOption.value.push(newOpt);
                selectedStatus.value = [newOpt];
            } else {
                selectedStatus.value = [sttsOpt];
            }
            await GetData();
        }
    }
});


watch(
  [selectedColumns],
  async ([newSelection], [oldSelection]) => {

    
  }
);


onUnmounted(() => {
});


const GetData = async () => {
    var colmn = [{
        data: 'FormNo',
        name: null,
        searchable: true,
        orderable: true,
        search: {
            value: '',
            regex: 'false',
        },
    }];
    var order = [{
        column: 0,
        dir: 'asc',
    }];

    let _formType,_formNumber,_status,_dept,_processGrp,_product,_model,_mattype,_material,_vendor,_datetype,_fromdate,_todate;
    if(selectedFormType.value){
        _formType = selectedFormType.value.map(option => option.id);
    }
    if(selectedFormNumber.value){
        _formNumber = selectedFormNumber.value.map(option => option.id);
    }
    if(selectedStatus.value){
        _status = selectedStatus.value.map(option => option.id);
    }
    if(selectedDept.value){
        _dept = selectedDept.value.map(option => option.id);
    }
    if(selectedProcGrp.value){
        _processGrp = selectedProcGrp.value.map(option => option.id);
    }
    if(selectedProduct.value){
        _product = selectedProduct.value.map(option => option.id);
    }
    if(selectedModel.value){
        _model = selectedModel.value.map(option => option.id);
    }
    if(selectedMatType.value){
        _mattype = selectedMatType.value.map(option => option.id);
    }
    if(selectedMatCode.value){
        _material = selectedMatCode.value.map(option => option.id);
    }
    if(selectedVendor.value){
        _vendor = selectedVendor.value.map(option => option.id);
    }
    if(selectedDateType.value){
        _datetype = selectedDateType.value?.id;
    }
    if(selectedFromDate.value){
        const formattedDate = selectedFromDate.value.toISOString();
        _fromdate = formattedDate;
    }
    if(selectedToDate.value){
        const formattedDate = selectedToDate.value.toISOString();
        _todate = formattedDate;
    }
    var payload = {
        Plant: store.getters['auth/getUserPlant'],
        formType: _formType,
        formNumber: _formNumber,
        status: _status,
        dept: _dept,
        processGrp: _processGrp,
        product: _product,
        model: _model,
        mattype: _mattype,
        material: _material,
        vendor: _vendor,
        datetype: _datetype,
        fromdate: _fromdate,
        todate: _todate,
        deptAuthList: SuppOrDeptoptions.value,
        productAuthList: productAuthList.value,
        columns: colmn,
        order: order,
        PageSize:100,
    };
    var result = await store.dispatch('ism/GetDataReport', payload);
    if(result){
        result = JSON.parse(result.data);
        if(result.success ==true){
            result = result.content;
            issuFeedbackContent.value = result.maindata;
            issuFeedbackContentDet.value = result.dataAtch;
            activeTab.value = 'tab1'
        }
        else{
            toast.success(result.message);
        }
    }
}

</script>