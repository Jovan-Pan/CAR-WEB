<template>
    <div class="layout-px-spacing">
        <teleport to="#breadcrumb">
            <ul class="navbar-nav flex-row">
                <li>
                    <div class="page-header">
                        <nav class="breadcrumb-one" aria-label="breadcrumb">
                            <ol class="breadcrumb">
                                <li class="breadcrumb-item active" aria-current="page"><span>root Cause Category</span></li>
                            </ol>
                        </nav>
                    </div>
                </li>
            </ul>
        </teleport>
        <div class="row layout-top-spacing">
            <div class="col-xl-12 col-lg-12 col-md-12 col-12 layout-spacing">
                <div class="panel br-4">
                    <div class="panel-body">
                        <div class="row  row-space-section">
                            <!-- Tabs Navigation -->
                            <ul class="custom-nav-tabs nav nav-tabs" role="tablist">
                                <li class="nav-item">
                                    <button
                                    class="nav-link pi pi-server"
                                    :class="{ active: activeTab === 'list' }"
                                    @click="activeTab = 'list'"
                                    >
                                    </button>
                                </li>
                                <li class="nav-item">
                                    <button
                                    class="nav-link pi pi-wrench"
                                    :class="{ active: activeTab === 'edit' }"
                                    @click="activeTab = 'edit'"
                                    >
                                    </button>
                                </li>
                            </ul>
                                <div v-if="activeTab === 'list'">
                                <Toolbar class="toolbar-custom">
                                    <template #start>
                                        <InputText :placeholder="$t('Masterdata.searchindatabase')" v-model="SearchValue" class="small-input-DBsearch" @keydown.enter="handleSearch" />
                                        <Button icon="pi pi-search" severity="info" :label="$t('Masterdata.search')" class="small-button" @click="handleSearch"/>
                                        <Button icon="pi pi-filter-fill" severity="secondary" :label="$t('Masterdata.advancedsearch')" class="small-button ml-2" @click="showSearchADVDialog" />
                                        <label class="ml-2">
                                            <input type="checkbox" v-model="includeDeleted">
                                            {{ $t('Masterdata.includedeleteddata') }}
                                        </label>
                                    </template>
                                    <template #end>
                                        <Button :label="$t('Masterdata.add')" icon="pi pi-plus" severity="info" @click="addNewRecord" class="small-button"  /> 
                                        <Button :label="$t('Masterdata.export')" icon="pi pi-file-import" @click="exportXLSX"class="small-button ml-2"   />
                                        <Button :label="$t('Masterdata.upload')" icon="pi pi-upload" severity="info"  @click="triggerFileUpload" class="small-button ml-2" />
                                        <Button :label="$t('Masterdata.downloadtemplate')" icon="pi pi-info" severity="warning" @click="Template" class="small-button ml-2" />
                                        <input type="file" ref="fileInput" style="display: none" @change="handleFileUpload" :key="fileInputKey"/>
                                    </template>
                                </Toolbar>
                                <div v-if="searchTriggered" id="divResult" style="margin-left :20px;">
                                            <label style="margin-top:0;">{{ $t('Masterdata.Searchresultfor') }} </label>
                                            <a>
                                                <b v-if="SearchValue.trim()">[{{ SearchValue }}]</b>
                                                <b v-else>{{ $t('rootcausecategory.rootcausename') }} [{{ SearchADVValue }}]</b>
                                            </a>
                                        </div>
                                <Toolbar class="toolbar-custom">
                                    <template #start>
                                        <label class="mr-2">{{ $t('Masterdata.show') }} <input class="form-control form-control-sm " v-model="rowsPerPage" @input="updateRowsPerPage" style="width:80px; display:unset;" type="number" min="1"> {{ $t('Masterdata.entries') }}</label>
                                        <InputText v-model="filters['global'].value" :placeholder="$t('Masterdata.filterallcolumns')"  />
                                        <label class="ml-2">
                                            <input type="checkbox" v-model="ShowAllColumns" @change="handleCheckboxChange">
                                            {{ $t('Masterdata.showallcolumns') }}
                                        </label>
                                    </template>
                                </Toolbar>
                                <DataTable ref=dt :value="tableData" :filters="filters" filterDisplay="row" paginator :rows="rowsPerPage" 
                                            :paginatorTemplate="customPaginatorTemplate" class="small-input" dataKey="id"
                                            :currentPageReportTemplate="
                                             $t('showing') + ' {first} ' +
                                             $t('to') + ' {last} ' +
                                             $t('of') + ' {totalRecords} ' +
                                             $t('Masterdata.entries')
                                           "
                                            tableStyle="min-width: 100%" :rowClass="rowClass" >
                                            <Column field="NO" :header="$t('rootcausecategory.no')" sortable style="min-width: 5rem" />
                                            <Column field="Plant" :header="$t('rootcausecategory.plant')" sortable  >
                                                <template #filter>
                                                    <InputText v-model="filters['Plant'].value" :placeholder="$t('rootcausecategory.filterplant')" class="small-input"/>
                                                </template> 
                                            </Column>
                                            <Column field="RootCauseName" :header="$t('rootcausecategory.rootcausename')" sortable >
                                                <template #filter>
                                                    <InputText v-model="filters['RootCauseName'].value" :placeholder="$t('rootcausecategory.filterRootcausename')" class="small-input"  />
                                                </template> 
                                            </Column>
                                            <Column field="CreatedBy" :header="$t('rootcausecategory.createdBy')" sortable  v-if="ShowAllColumns">
                                                <template #filter>
                                                    <InputText v-model="filters['CreatedBy'].value"  :placeholder="$t('rootcausecategory.filtercreatedBy')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="CreatedDate" :header="$t('rootcausecategory.createdDate')" sortable  v-if="ShowAllColumns">
                                                <template #filter>
                                                    <InputText v-model="filters['CreatedDate'].value"   :placeholder="$t('rootcausecategory.filtercreatedDate')" class="small-input" />
                                                </template>
                                            </Column>
                                            <Column field="UpdatedBy" :header="$t('rootcausecategory.UpdatedBy')" sortable  v-if="ShowAllColumns">
                                                <template #filter>
                                                    <InputText v-model="filters['UpdatedBy'].value"  :placeholder="$t('rootcausecategory.FilterUpdatedBy')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="UpdatedDate" :header="$t('rootcausecategory.UpdatedDate')" sortable  v-if="ShowAllColumns">
                                                <template #filter>
                                                    <InputText v-model="filters['UpdatedDate'].value"  :placeholder="$t('rootcausecategory.FilterUpdatedDate')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="Action" :header="$t('Masterdata.Action')" style="width:16rem" class="action-center">
                                                <template #body="slotProps">
                                                    <div class="button-container">
                                                    <Button
                                                        v-if="!slotProps.data.delFlag" 
                                                        :label="$t('Masterdata.Edit')"
                                                        icon="pi pi-pencil"  
                                                        @click="editRecord(slotProps.data)" 
                                                        raised 
                                                        class="small-button mr-2" 
                                                    />  
                                                    <Button
                                                        v-if="!slotProps.data.delFlag" 
                                                        :label="$t('Masterdata.Delete')" 
                                                        icon="pi pi-trash" 
                                                        severity="danger"
                                                        @click="showDeleteDialog(slotProps.data)" 
                                                        raised 
                                                        class="small-button" 
                                                    />
                                                    <Button 
                                                        v-if="slotProps.data.delFlag && includeDeleted"
                                                        :label="$t('Masterdata.Recover')"
                                                        icon="pi pi-replay"
                                                        severity="success"
                                                        @click="showRecoverDialog(slotProps.data)"
                                                        raised
                                                        class="small-button mr-2"
                                                    />
                                                    <Button 
                                                        v-if="slotProps.data.delFlag && includeDeleted"
                                                        :label="$t('Masterdata.deletepermanent')"
                                                        icon="pi pi-trash"
                                                        severity="danger"
                                                        @click="showDelPermanentDialog(slotProps.data)"
                                                        raised
                                                        class="small-button"
                                                    />
                                                    </div>
                                                </template>
                                            </Column>
                                </DataTable>
                                </div>
                                <div v-if="activeTab === 'edit'">
                                    <div class="edit-form">
                                        <label for="RootCauseName">{{ $t('rootcausecategory.rootcausename') }}</label>
                                        <InputText id="RootCauseName" type="text" v-model="editForm.RootCauseName" class="input-field"/>
                                    </div>
                                    <div class="dialog-footer">
                                        <Button :label="$t('Masterdata.cancel')" icon="pi pi-times" class="p-button-text p-button-outlined p-button-danger" @click="cancelEdit" />
                                        <Button :label="$t('Masterdata.save')" icon="pi pi-check" class="p-button-text p-button-outlined p-button-success" @click="saveEdit" />
                                    </div>
                                </div>
                            <Dialog 
                                v-model:visible="isDeleteDialogVisible"
                                modal
                                class="small-dialog"
                                :closable="false" 
                                :draggable="false">
                                
                                <template #header>
                                    <div class="dialog-header">
                                        <span>{{ $t('Masterdata.Confirmation') }}</span>
                                        <Button icon="pi pi-times" class="p-button-text p-dialog-close" @click="hideDeleteDialog" />
                                    </div>
                                </template>
                                
                                <div class="dialog-content">
                                    <div class="message-container">
                                        <i class="pi pi-question-circle" style="font-size: 4rem;"></i> <!-- Icon using PrimeIcons -->
                                        <p>{{ $t('Masterdata.deletedata') }}</p>
                                    </div>
                                </div>

                                <div class="dialog-footer">
                                    <Button 
                                        :label="$t('Masterdata.not')"  
                                        icon="pi pi-times" 
                                        class="p-button-text p-button-outlined p-button-danger" 
                                        @click="hideDeleteDialog" 
                                    />
                                    <Button 
                                        :label="$t('Masterdata.Yes')" 
                                        icon="pi pi-check" 
                                        class="p-button-text p-button-outlined p-button-success" 
                                        @click="confirmDelete" 
                                    />
                                </div>
                            </Dialog>
                            <Dialog 
                                v-model:visible="isRecoverDialogVisible"
                                modal
                                class="small-dialog"
                                :closable="false" 
                                :draggable="false">

                                <template #header>
                                    <div class="dialog-header">
                                        <span>{{ $t('Masterdata.RecoverData') }}</span>
                                        <Button icon="pi pi-times" class="p-button-text p-dialog-close" @click="hideRecoverDialog" />
                                    </div>
                                </template>
                                
                                <div class="dialog-content">
                                    <div class="message-container">
                                        <i class="pi pi-question-circle" style="font-size: 4rem;"></i> <!-- Icon using PrimeIcons -->
                                        <p>{{ $t('Masterdata.recoverDataDialog') }}</p>
                                    </div>
                                </div>

                                <div class="dialog-footer">
                                    <Button :label="$t('Masterdata.not')" icon="pi pi-times" class="p-button-text p-button-outlined p-button-danger" @click="hideRecoverDialog" />
                                    <Button :label="$t('Masterdata.Yes')" icon="pi pi-check" class="p-button-text p-button-outlined p-button-success" @click="DataRecover" />
                                </div>
                            </Dialog>
                            <Dialog 
                                v-model:visible="isDelPermanentDialogVisible"
                                modal
                                class="small-dialog"
                                :closable="false" 
                                :draggable="false">

                                <template #header>
                                    <div class="dialog-header">
                                        <span>{{ $t('Masterdata.DeletePermanentData') }}</span>
                                        <Button icon="pi pi-times" class="p-button-text p-dialog-close" @click="hideDelPermanentDialog" />
                                    </div>
                                </template>
                                
                                <div class="dialog-content">
                                    <div class="message-container">
                                        <i class="pi pi-question-circle" style="font-size: 4rem;"></i> <!-- Icon using PrimeIcons -->
                                        <p>{{ $t('Masterdata.delpermDialog') }}</p>
                                    </div>
                                </div>
                                <div class="dialog-footer">
                                    <Button :label="$t('Masterdata.not')" icon="pi pi-times" class="p-button-text p-button-outlined p-button-danger" @click="hideDelPermanentDialog" />
                                    <Button :label="$t('Masterdata.Yes')" icon="pi pi-check" class="p-button-text" @click="DataPermDelete" />
                                </div>
                            </Dialog>
                            <Dialog 
                                v-model:visible="isSearchADVDialogVisible"
                                modal
                                class="Custom-Dialog"
                                :closable="false" 
                                :draggable="false">

                                <template #header>
                                    <div class="dialog-header">
                                        <span>{{ $t('Masterdata.advancedsearch') }}</span>
                                        <Button icon="pi pi-times" class="p-button-text p-dialog-close" @click="hideSearchADVDialog" />
                                    </div>
                                </template>
                                
                                <div class="dialog-content">
                                    <label for="RootCauseName">{{ $t('rootcausecategory.rootcausename') }}</label>
                                    <InputText type="text" v-model="SearchADVValue" />
                                </div>
                                <div class="dialog-footer">
                                    <Button :label="$t('Masterdata.close')" icon="pi pi-times" class="p-button-text p-button-outlined p-button-danger" @click="hideSearchADVDialog" />
                                    <Button :label="$t('Masterdata.search')" icon="pi pi-search" class="p-button-text p-button-outlined p-button-success" @click="SearchADVValueclick" />
                                </div>
                            </Dialog>

                            <Dialog 
                            v-model:visible="isInvalidDataDialogVisible"
                            modal
                            class="medium-dialog"
                            :closable="false" 
                            :draggable="false">
                            
                            <template #header>
                                <div class="dialog-header">
                                    <span>{{ $t('Masterdata.ImportSummary') }}</span>
                                    <Button icon="pi pi-times" class="p-button-text p-dialog-close" @click="hideInvalidDataDialog" />
                                </div>
                            </template>
                            
                            <div class="dialog-content-Invalid">
                                <div class="row">
                                    <div class="col-md-12">
                                        <label id="totalSuccessImport">Total Success Import : [{{ dataValidCount }}]</label>
                                        <label id="totalInvalidImport">Total Invalid Import : [{{ dataInvalidCount }}]</label>
                                    </div>
                                </div>
                                <div class="row">
                                    <div class="col-md-10">
                                        <label class="mr-2">{{ $t('Masterdata.show') }} <input class="form-control form-control-sm " v-model="rowsPerPageInvaliddata" @input="updateRowsPerPageInvalidData" value="10" style="width:80px; display:unset;" type="number" min="1"> {{ $t('Masterdata.entries') }}</label>
                                        <InputText v-model="invalidDataFilters['global'].value" :placeholder="$t('Masterdata.filterallcolumns')"  />
                                    </div>
                                    <div class="col-md-2">
                                        <Button :label="$t('Masterdata.export')" icon="pi pi-file-import" @click="exportInvalidDataXLSX" class="small-button-invalid "/>
                                    </div>
                                </div>
                                <div class="row">
                                    <div class="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12 nopadding tablediv">
                                        <DataTable ref="dtInvalidData" :value="invalidDataTable" :filters="invalidDataFilters" filterDisplay="row" paginator :rows="rowsPerPageInvaliddata" 
                                                    :paginatorTemplate="customPaginatorTemplate" class="small-input" dataKey="idf"
                                                    :currentPageReportTemplate="
                                                    $t('showing') + ' {first} ' +
                                                    $t('to') + ' {last} ' +
                                                    $t('of') + ' {totalRecords} ' +
                                                    $t('Masterdata.entries')
                                                "
                                                    tableStyle="min-width: 100%" :rowClass="rowClass" >
                                            <Column field="Plant" :header="$t('rootcausecategory.plant')" sortable  >
                                                <template #filter>
                                                    <InputText v-model="invalidDataFilters['Plant'].value" :placeholder="$t('rootcausecategory.filterplant')" class="small-input"/>
                                                </template> 
                                            </Column>
                                            <Column field="Root Cause Name" :header="$t('rootcausecategory.rootcausename')" sortable >
                                                <template #filter>
                                                    <InputText v-model="invalidDataFilters['Root Cause Name'].value" :placeholder="$t('rootcausecategory.filterRootcausename')" class="small-input"  />
                                                </template> 
                                            </Column>
                                            <Column field="Issue Remark" :header="$t('Masterdata.IssueRemark')" sortable >
                                                <template #filter>
                                                    <InputText v-model="invalidDataFilters['Issue Remark'].value" :placeholder="$t('Masterdata.filterIssueRemark')" class="small-input"/>
                                                </template>
                                            </Column>
                                        </DataTable>
                                    </div>
                                </div>
                            </div>
                            <div class="dialog-footer-invalid">
                                <Button 
                                    :label="$t('Masterdata.close')"  
                                    icon="pi pi-times" 
                                    class="p-button-text p-button-outlined p-button-danger"
                                    @click="hideInvalidDataDialog" 
                                />
                            </div>
                        </Dialog>
                        </div>        
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<style scoped>
    .layout-px-spacing {
        min-height: calc(100vh - 170px) !important;
    }
</style>
<script setup>
    import { useMeta } from '@/utils/use-meta';
    import { useStore } from 'vuex';
    import { useRouter } from 'vue-router'; 
    import { useToast } from 'vue-toastification';
    import { useI18n } from 'vue-i18n';

    const { t } = useI18n();
    useMeta({ title: t('rootCauseCategory') });

    import { ref,onBeforeMount,onMounted,onUnmounted,computed,watch } from 'vue';
    import DataTable from 'primevue/datatable';
    import Column from 'primevue/column';
    import Toolbar from 'primevue/toolbar';
    import Button from 'primevue/button';
    import InputText from 'primevue/inputtext';
    import { FilterMatchMode } from 'primevue/api';
    import { format } from 'date-fns';
    import { useConfirm } from 'primevue/useconfirm';
    import {exportToExcel} from '@/utils/excelUtils.js';
    import * as XLSX from 'xlsx';

    const store = useStore();
    const toast = useToast();
    const router = useRouter();
    const confirm = useConfirm();

    const tableData = ref([]);
    const rowsPerPage = ref(100);
    const rowsPerPageInvaliddata = ref(10);
    const activeTab = ref('list');
    const dt = ref();
    let selectedRecord = ref(null);
    const isDeleteDialogVisible = ref(false);
    const isRecoverDialogVisible = ref(false);
    const isDelPermanentDialogVisible = ref(false);
    const isSearchADVDialogVisible = ref(false);
    const isInvalidDataDialogVisible = ref(false);

    const invalidDataTable = ref([]);
    const dataValidCount = ref(0);
    const dataInvalidCount = ref(0);

    const selectedID =ref(null);
    const isEditMode = ref(false);
    const ShowAllColumns =ref(false);
    const includeDeleted = ref(false); 
    const fileInput = ref(null); 
    const file = ref(null);
    const searchTriggered = ref(false);
    const editForm = ref({
    RootCauseName: ''
    });
    const isviewOnly = ref(true);
    const SearchValue = ref('');
    const SearchADVValue = ref('');

    const triggerFileUpload = () => {
        fileInput.value.click();  
    };

    const handleFileUpload = async (event) => {
        file.value = event.target.files[0];  

      if (file) {
         await Import();  
         await GetRootCauseCategory();
      }
    };

    const filters = ref({
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
        NO: { value: null, matchMode: FilterMatchMode.CONTAINS },
        Plant: { value: null, matchMode: FilterMatchMode.CONTAINS },
        RootCauseName: { value: null, matchMode: FilterMatchMode.CONTAINS },
        CreatedBy: { value: null, matchMode: FilterMatchMode.CONTAINS },
        CreatedDate: { value: null, matchMode: FilterMatchMode.CONTAINS },
        UpdatedBy: { value: null, matchMode: FilterMatchMode.CONTAINS },
        UpdatedDate: { value: null, matchMode: FilterMatchMode.CONTAINS }
    });

    const invalidDataFilters = ref({
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
        Plant: { value: null, matchMode: FilterMatchMode.CONTAINS },
        ['Root Cause Name']: { value: null, matchMode: FilterMatchMode.CONTAINS },
        ['Issue Remark']: { value: null, matchMode: FilterMatchMode.CONTAINS },
    });

    const hideInvalidDataDialog = () => {
        isInvalidDataDialogVisible.value = false;
        invalidDataTable.value = [];
        dataValidCount.value = 0;
        dataInvalidCount.value = 0;
    };

    const updateRowsPerPageInvalidData = (event) => {
        const value = parseInt(event.target.value, 10);
        if (value > 0) {
            rowsPerPageInvaliddata.value = value;
        }
        else
        {
            rowsPerPageInvaliddata.value = 1;
        }
    };
    
    const cancelEdit = () => {
        activeTab.value = 'list';
        editForm.value = { RootCauseName: '' };
    };

    const showDeleteDialog = (record) => {
    selectedRecord = record;
    isDeleteDialogVisible.value = true;
    };

    const showRecoverDialog = (record) => {
    selectedRecord = record;
    isRecoverDialogVisible.value = true;
    };

    const showDelPermanentDialog = (record) => {
    selectedRecord = record;
    isDelPermanentDialogVisible.value = true;
    };

    const showSearchADVDialog = (record) => {
    selectedRecord = record;
    isSearchADVDialogVisible.value = true;
    };

    const hideDeleteDialog = () => {
    isDeleteDialogVisible.value = false;
    };

    const hideRecoverDialog = () => {
    isRecoverDialogVisible.value = false;
    };

    const hideDelPermanentDialog = () => {
    isDelPermanentDialogVisible.value = false;
    };

    const hideSearchADVDialog = () => {
    isSearchADVDialogVisible.value = false;
    };
    const handleCheckboxChange = () => {
      if (ShowAllColumns.value) {
        store.commit('triggerLoading', true);

        setTimeout(() => {
        store.commit('triggerLoading', false);
        }, 500); 
      } else {
        store.commit('triggerLoading', true);

        setTimeout(() => {
        store.commit('triggerLoading', false);
            }, 500);
        }
    };

    const SearchADVValueclick = () => {
        SearchValue.value='';
        GetRootCauseCategory();
        if (SearchADVValue.value.trim() !== '') {
         searchTriggered.value = true;
        }
        else
        {
            searchTriggered.value = false;
        }
        hideSearchADVDialog();
    }

    const addNewRecord = () => {
        editForm.value = { RootCauseName: '' }; 
        isEditMode.value = false; 
        activeTab.value = 'edit'; 
    };

    const editRecord = (record) =>{
        editForm.value.RootCauseName = record.RootCauseName;
        selectedID.value = record.ID;
        isEditMode.value = true; 
        activeTab.value = 'edit'; 
    };

    const rowClass = (data) => {
        if (data.delFlag === true && includeDeleted.value) {
            return 'red-background';
        }
            return '';  
    };
    const saveEdit = async () => {
        if (isEditMode.value) {
            await UpdateNewRootCauseCategory();
            await GetRootCauseCategory();
        } else {
            await SendRootCauseCategory();
            await GetRootCauseCategory();
        }
        activeTab.value = 'list';
    };

    const handleSearch = () => {
        if (SearchValue.value.trim() !== '') {
            searchTriggered.value = true;  
            SearchADVValue.value ='';
            GetRootCauseCategory(); 
        } else {
            searchTriggered.value = false; 
            GetRootCauseCategory();
        }
    };

    const updateRowsPerPage = (event) => {
    const value = parseInt(event.target.value);
    if (value > 0) {
        rowsPerPage.value = value;
    }
    else
    {
        rowsPerPage.value = 1;
    }
    };


    const customPaginatorTemplate = ref(`
        FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink 
        <span class="p-mx-3">Rows per page: </span>
        <InputText v-model="rowsPerPage" @input="updateRowsPerPage" class="p-ml-2" style="width: 50px;" />
        CurrentPageReport
    `);
    const selectItem = async (item) => {
        selectedID.value = item.ID;
    }

const exportInvalidDataXLSX = async () => {
    const ExcelJS = require('exceljs');
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Sheet1');

    const fileName = "Root Cause Category.xlsx";

    const getFilterValue = (filter) => (filter?.value ?? '').toString();
    const global = getFilterValue(invalidDataFilters.value.global);
    const Plant = getFilterValue(invalidDataFilters.value.Plant);
    const RootCauseName = getFilterValue(invalidDataFilters.value['Root Cause Name']);
    const IssueRemark = getFilterValue(invalidDataFilters.value['Issue Remark']);

    const includesFilter = (dataValue, filterValue) => {
        if (!filterValue) return true;
        const lowerDataValue = (dataValue ?? '').toString().toLowerCase();
        const lowerFilterValue = filterValue.toLowerCase();
        return lowerDataValue.includes(lowerFilterValue);
    };

    const filteredData = invalidDataTable.value.filter(val => {
        return (
            includesFilter(val.Plant, Plant) &&
            includesFilter(val['Root Cause Name'], RootCauseName) &&
            includesFilter(val['Issue Remark'], IssueRemark) &&
            (includesFilter(val.Plant, global) || 
             includesFilter(val['Root Cause Name'], global) || 
             includesFilter(val['Issue Remark'], global))
        );
    });
    const rowsToExport = filteredData.slice(0, rowsPerPageInvaliddata.value);
    // Persiapkan data untuk Excel dengan header yang benar
    const worksheetColumns = ['Plant', 'Root Cause Name', 'Issue Remark'];

    // Buat array dari rows untuk Excel
    const excelRows = [
        // Row 1
        [
            "(Please Don't Delete Highlighted Row)",
            "",
            ""
        ],
        // Row 2
        [
            "Mandatory",
            "Mandatory",
            ""
        ],
        // Row 3
        [
            "int",
            "nvarchar(50)",
            ""
        ],
        // Row 4 (Header)
        worksheetColumns,
        // Data rows
        ...rowsToExport.map(row => [
            row['Plant'] || '',
            row['Root Cause Name'] || '',
            row['Issue Remark'] || ''
        ])
    ];

   // Add rows to the worksheet
    excelRows.forEach((row, rowIndex) => {
        const newRow = worksheet.addRow(row);

        // Apply styles to the first 4 rows
        if (rowIndex < 4) {
            newRow.font = { bold: true }; // Make first four rows bold
        }

        // Apply background color to the first 3 rows
        if (rowIndex < 3) {
            newRow.eachCell((cell, colNumber) => {
                cell.fill = {
                    type: 'pattern',
                    pattern: 'solid',
                    fgColor: { argb: '5CA6D3' } // Blue background
                };
            });
        }
    });

    // Adjust column widths
    worksheet.columns.forEach(column => {
        let maxLength = 0;
        column.eachCell({ includeEmpty: true }, cell => {
            const cellLength = cell.value ? cell.value.toString().length : 0;
            if (cellLength > maxLength) {
                maxLength = cellLength;
            }
        });
        column.width = maxLength + 2;
    });

    // Generate buffer and trigger download
    try {
        const buffer = await workbook.xlsx.writeBuffer();

        // Create a Blob from the buffer and trigger download
        const blob = new Blob([buffer], { type: 'application/octet-stream' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = fileName;
        link.click();
    } catch (error) {
        console.error('Error generating Excel file:', error);
    }
};
    const exportXLSX = async () => {
    const ExcelJS = require('exceljs');
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Sheet1');

    const fileName = "Root Cause Category.xlsx";

    if (tableData.value.length === 0) {
        toast.warning(t('No data available'));
        return;
    }

    const getFilterValue = (filter) => (filter.value ?? '').toString();
    const global = getFilterValue(filters.value.global);
    const Plant = getFilterValue(filters.value.Plant);
    const RootCauseName = getFilterValue(filters.value.RootCauseName);
    const CreatedBy = getFilterValue(filters.value.CreatedBy);
    const CreatedDate = getFilterValue(filters.value.CreatedDate);
    const UpdatedBy = getFilterValue(filters.value.UpdatedBy);
    const UpdatedDate = getFilterValue(filters.value.UpdatedDate);
    const search = (SearchValue.value ?? '').toString();
    const SearchADV = (SearchADVValue.value ?? '').toString();

    // Helper function for filtering
    function includesFilter(dataValue, filterValue) {
        if (!filterValue) return true;
        const lowerDataValue = (dataValue ?? '').toString().toLowerCase();
        const lowerFilterValue = filterValue.toLowerCase();
        return lowerDataValue.includes(lowerFilterValue);
    }

    var filteredData = tableData.value.filter(val => {
        return (
            includesFilter(val.CreatedBy, CreatedBy) &&
            includesFilter(val.Plant, Plant) &&
            includesFilter(val.RootCauseName, RootCauseName) &&
            includesFilter(val.CreatedDate, CreatedDate) &&
            includesFilter(val.UpdatedBy, UpdatedBy) &&
            includesFilter(val.UpdatedDate, UpdatedDate) &&
            includesFilter(val.RootCauseName, search) &&
            includesFilter(val.RootCauseName, SearchADV) &&
            (includesFilter(val.CreatedBy, global) || 
                includesFilter(val.Plant, global) || 
                includesFilter(val.RootCauseName, global) || 
                includesFilter(val.CreatedDate, global) ||
                includesFilter(val.UpdatedBy, global) ||
                includesFilter(val.UpdatedDate, global))
        );
    });

    const rowsToExport = filteredData.slice(0, rowsPerPage.value);

   // Prepare data rows
   const excelRows = [
        ['NO','Plant', 'RootCauseName','CreatedBy','CreatedDate','UpdatedBy','UpdatedDate' ],
        ...rowsToExport.map(row => [
            row['NO'] || '',
            row['Plant'] || '',
            row['RootCauseName'] ,
            row['CreatedBy'] || '',
            row['CreatedDate'] || '',
            row['UpdatedBy'] || '',
            row['UpdatedDate'] || ''
        ])
    ];
   // Add rows to the worksheet
    excelRows.forEach((row, rowIndex) => {
        const newRow = worksheet.addRow(row);

        // Apply styles to the first 4 rows
        if (rowIndex < 1) {
            newRow.font = { bold: true }; // Make first four rows bold
        }
    });

    // Adjust column widths
    worksheet.columns.forEach(column => {
        let maxLength = 0;
        column.eachCell({ includeEmpty: true }, cell => {
            const cellLength = cell.value ? cell.value.toString().length : 0;
            if (cellLength > maxLength) {
                maxLength = cellLength;
            }
        });
        column.width = maxLength + 2;
    });

    // Generate buffer and trigger download
    try {
        const buffer = await workbook.xlsx.writeBuffer();

        // Create a Blob from the buffer and trigger download
        const blob = new Blob([buffer], { type: 'application/octet-stream' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = fileName;
        link.click();
    } catch (error) {
        console.error('Error generating Excel file:', error);
    }
    };


    const GetRootCauseCategory = async () => {
        const search = SearchValue.value;
        const searchADV = SearchADVValue.value;
        const delflag = includeDeleted.value;
    const data = {
        search: search,
        searchADV:searchADV,
        delflag:delflag,
        plant: store.getters['auth/getUserPlant']
    }
    const result = await store.dispatch('msd/GetRootCauseCategory', data);
    if (result != null) {
        tableData.value = result
        .map((item) => ({
                ID: item.id,
                Plant: item.plant,
                RootCauseName: item.rootCauseName,
                CreatedBy: item.createdBy,
                CreatedDate: item.createdDate
                    ? format(new Date(item.createdDate), 'dd-MM-yyyy HH:mm:ss.SSS')
                    : null,
                UpdatedBy: item.updatedBy,
                UpdatedDate: item.updatedDate
                    ? format(new Date(item.updatedDate), 'dd-MM-yyyy HH:mm:ss.SSS')
                    : null,
                delFlag: item.delFlag
            }))
            .sort((a, b) => {
                if (includeDeleted.value) {
                    return b.delFlag - a.delFlag;
                }
                return 0; 
            })
            .map((item, index) => ({
                ...item,
                NO: index + 1 +'.' 
            }));
        }
    };

    const SendRootCauseCategory = async () => {
        const RootCauseName = editForm.value.RootCauseName;
        const data = {
            rootCauseName: RootCauseName,
            userid: store.getters['auth/getUserId'],
            plant: store.getters['auth/getUserPlant']
        }
        const response  = await store.dispatch('msd/InsertNewRootCauseCategory', data);
        if (response && response.success) {
                toast.success('Root Cause Category saved successfully');
                
            }
    }

    const UpdateNewRootCauseCategory = async () => {
    const RootCauseName = editForm.value.RootCauseName;
    const ID = selectedID.value 
    const data = {
        id: ID, 
        RootCauseName: RootCauseName,
        userid: store.getters['auth/getUserId']
    }
    const response  = await store.dispatch('msd/UpdateNewRootCauseCategory', data);
    if (response && response.success) {
            toast.success('Root Cause Category Update successfully');
        }
    }

    const confirmDelete = async () => {
        if (selectedRecord) {
            const data = { 
                userid: store.getters['auth/getUserId'],
                id: selectedRecord.ID 
            };
            const response = await store.dispatch('msd/DataDelete', data);
                hideDeleteDialog();
                await GetRootCauseCategory(); 
        }
    };

    const DataRecover = async () => {
        if (selectedRecord) {
            const data = {
                 userid: store.getters['auth/getUserId'],
                 id: selectedRecord.ID 
                };
            const response = await store.dispatch('msd/DataRecover', data);
                hideRecoverDialog();
                await GetRootCauseCategory(); 
        }
    };

    const DataPermDelete = async () => {
        if (selectedRecord) {
            const data = { id: selectedRecord.ID };
            const response = await store.dispatch('msd/DataPermDelete', data);
                hideDelPermanentDialog();
                await GetRootCauseCategory(); 
        }
    };
  
    const Template = async () => {
        const response = await store.dispatch('msd/Template');
        if (response && response.success) {
            toast.success('Root Cause Category saved successfully');
            
        }
    };

    const fileInputKey = ref(0);
    const Import = async () => {
        const formData = new FormData();
        formData.append('file', file.value);

        if (!file.value) {
            toast.error('Please select a file to import');
            return;
        }

        const fileType = file.value.type;
        const allowedTypes = [
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            'application/vnd.ms-excel',
            'text/plain'
        ];

        if (!allowedTypes.includes(fileType)) {
            toast.error('Please select an Excel or TXT file');
            return;
        }

        const data = {
            file: file.value,
            Userid: store.getters['auth/getUserId']
        };

        const importResult = await store.dispatch('msd/Import', data);

        file.value = null; // Reset the file input
        fileInputKey.value++

        if (importResult && importResult.success) {
            if (importResult.dataInvalid && importResult.dataInvalid.length > 0)
            {
                invalidDataTable.value = importResult.dataInvalid;
                dataValidCount.value = importResult.dataValidCount;
                dataInvalidCount.value = importResult.dataInvalidCount;
                isInvalidDataDialogVisible.value = true;
                toast.warning(importResult.message);
            } 
            else 
            {
                toast.success('Root Cause Category uploaded successfully');
            }
        }
        else {
            // toast.error(importResult.message || 'An error occurred during import');
        }
    };

    const GetFormAuthorize = async () => {
    if(store.getters['auth/getUserPlant']){
        const data = {
            plant: store.getters['auth/getUserPlant'],
            userId:store.getters['auth/getUserId'],
            FormId: ['RootCauseCategory'],
        }

        const result = await store.dispatch('common/GetFormAuthorize', data);
        if(result === null){
            router.push({ name: 'unauthorized' }); 
        } 
        else{
            isviewOnly.value = result.isuserAuViewOnly;
        }
    }
}

onBeforeMount(async () => {
    try {
        //prevent calling api for menu before login
        if (!store.getters['auth/isLoggedIn']) return;
        await GetFormAuthorize();
    }
    catch (e) {
        toast.error(e.message)
    }
});

    onMounted(async () => {
    await GetRootCauseCategory();
    });

    watch(includeDeleted, async (newVal) => {
    await GetRootCauseCategory();
    });
</script>
