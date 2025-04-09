<template>
    <div class="layout-px-spacing">
        <teleport to="#breadcrumb">
            <ul class="navbar-nav flex-row">
                <li>
                    <div class="page-header">
                        <nav class="breadcrumb-one" aria-label="breadcrumb">
                            <ol class="breadcrumb">
                                <li class="breadcrumb-item active" aria-current="page"><span>Send Email Setting</span></li>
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
                                        <input type="file" ref="fileInput" style="display: none" @change="handleFileUpload" :key="fileInputKey" />
                                    </template>
                                </Toolbar>
                            <div v-if="searchTriggered && (SearchValue.trim() || ATSearchADVValue.trim() || ATDSearchADVValue.trim())" id="divResult" style="margin-left :20px;">
                                <label style="margin-top:0;">{{ $t('Masterdata.Searchresultfor') }} </label>
                                <a>
                                    <!-- Show SearchValue if it's not empty -->
                                    <b v-if="SearchValue.trim()">[{{ SearchValue }}]</b>

                                    <!-- Show Action Type if ATSearchADVValue is not empty -->
                                    <b v-if="ATSearchADVValue.trim()">{{ $t('sendemailsetting.ActionType') }}  [{{ ATSearchADVValue }}];</b>

                                    <!-- Show Action Type Desc if ATDSearchADVValue is not empty -->
                                    <b v-if="ATDSearchADVValue.trim()">{{ $t('sendemailsetting.ActionTypeDesc') }} [{{ ATDSearchADVValue }}];</b>
                                </a>
                            </div>
                            <Toolbar class="toolbar-custom">
                                <template #start>
                                    <label class="mr-2">{{ $t('Masterdata.show') }} <input class="form-control form-control-sm " v-model="rowsPerPage" @input="updateRowsPerPage" value="100" style="width:80px; display:unset;" type="number" min="1"> {{ $t('Masterdata.entries') }}</label>
                                    <InputText v-model="filters['global'].value" :placeholder="$t('Masterdata.filterallcolumns')"  />
                                    <label class="ml-2">
                                        <input type="checkbox" v-model="ShowAllColumns" @change="handleCheckboxChange">
                                        {{ $t('Masterdata.showallcolumns') }}
                                    </label>
                                </template>
                            </Toolbar>  
                            <DataTable :value="tableData" ref="dt" v-model:filters="filters" filterDisplay="row" paginator :rows="rowsPerPage" 
                                        :paginatorTemplate="customPaginatorTemplate" class="small-input" dataKey="id"
                                        :currentPageReportTemplate="
                                            $t('showing') + ' {first} ' +
                                            $t('to') + ' {last} ' +
                                            $t('of') + ' {totalRecords} ' +
                                            $t('Masterdata.entries')
                                        "
                                        tableStyle="min-width: 100%" :rowClass="rowClass" >
                                        <Column field="NO" :header="$t('sendemailsetting.no')"  sortable style="min-width: 5rem" />
                                        <Column field="Plant" :header="$t('sendemailsetting.plant')" sortable  >
                                            <template #filter>
                                                <InputText v-model="filters['Plant'].value" :placeholder="$t('sendemailsetting.filterplant')" class="small-input"/>
                                            </template> 
                                        </Column>
                                        <Column field="actionType" :header="$t('sendemailsetting.ActionType')" sortable >
                                            <template #filter>
                                                <InputText v-model="filters['actionType'].value" :placeholder="$t('sendemailsetting.filterActionType')" class="small-input"  />
                                            </template> 
                                        </Column>
                                        <Column field="actionTypeDesc" :header="$t('sendemailsetting.ActionTypeDesc')" sortable >
                                            <template #filter>
                                                <InputText v-model="filters['actionTypeDesc'].value" :placeholder="$t('sendemailsetting.filterActionTypeDesc')" class="small-input"/>
                                            </template>
                                        </Column>
                                        <Column field="isSendEmail" :header="$t('sendemailsetting.issendemail')" sortable >
                                            <template #body="slotProps">
                                                <div class="text-center">
                                                    <input type="checkbox" v-model="slotProps.data.isSendEmail" :true-value="true" :false-value="false"  disabled />
                                                </div>
                                            </template>
                                        </Column>
                                        <Column field="CreatedBy" :header="$t('sendemailsetting.createdBy')" sortable  v-if="ShowAllColumns">
                                            <template #filter>
                                                <InputText v-model="filters['CreatedBy'].value" :placeholder="$t('sendemailsetting.filtercreatedBy')" class="small-input"/>
                                            </template>
                                        </Column>
                                        <Column field="CreatedByName" :header="$t('sendemailsetting.CreatedByName')" sortable  v-if="ShowAllColumns">
                                            <template #filter>
                                                <InputText v-model="filters['CreatedByName'].value"  :placeholder="$t('sendemailsetting.filterCreatedByName')" class="small-input"/>
                                            </template>
                                        </Column>
                                        <Column field="CreatedDate" :header="$t('sendemailsetting.createdDate')" sortable  v-if="ShowAllColumns">
                                            <template #filter>
                                                <InputText v-model="filters['CreatedDate'].value"  :placeholder="$t('sendemailsetting.filtercreatedDate')" class="small-input"/>
                                            </template>
                                        </Column>
                                        <Column field="UpdatedBy" :header="$t('sendemailsetting.UpdatedBy')" sortable  v-if="ShowAllColumns">
                                            <template #filter>
                                                <InputText v-model="filters['UpdatedBy'].value" :placeholder="$t('sendemailsetting.FilterUpdatedBy')" class="small-input"/>
                                            </template>
                                        </Column>
                                        <Column field="updatedByName"  :header="$t('sendemailsetting.updatedByName')" sortable  v-if="ShowAllColumns">
                                            <template #filter>
                                                <InputText v-model="filters['updatedByName'].value"  :placeholder="$t('sendemailsetting.filterupdatedByName')" class="small-input"/>
                                            </template>
                                        </Column>
                                        <Column field="UpdatedDate"  :header="$t('sendemailsetting.UpdatedDate')" sortable  v-if="ShowAllColumns">
                                            <template #filter>
                                                <InputText v-model="filters['UpdatedDate'].value"  :placeholder="$t('sendemailsetting.FilterUpdatedDate')" class="small-input"/>
                                            </template>
                                        </Column>
                                        <Column field="Action" :header="$t('Masterdata.Action')" style="width:16rem" class="action-center">
                                            <template #body="slotProps">
                                                <div class="button-container">
                                                <Button
                                                    v-if="!slotProps.data.isDeleted" 
                                                    :label="$t('Masterdata.Edit')" 
                                                    icon="pi pi-pencil"  
                                                    @click="editRecord(slotProps.data)" 
                                                    raised 
                                                    class="small-button mr-2" 
                                                />  
                                                <Button
                                                    v-if="!slotProps.data.isDeleted" 
                                                    :label="$t('Masterdata.Delete')"
                                                    icon="pi pi-trash" 
                                                    severity="danger"
                                                    @click="showDeleteDialog(slotProps.data)" 
                                                    raised 
                                                    class="small-button" 
                                                />
                                                <Button 
                                                    v-if="slotProps.data.isDeleted && includeDeleted"
                                                    :label="$t('Masterdata.Recover')"
                                                    icon="pi pi-replay"
                                                    severity="success"
                                                    @click="showRecoverDialog(slotProps.data)"
                                                    raised
                                                    class="small-button mr-2"
                                                />
                                                <Button 
                                                    v-if="slotProps.data.isDeleted && includeDeleted"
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
                                        <label for="ActionType">{{ $t('sendemailsetting.ActionType') }}</label>
                                        <InputText id="ActionType" type="text" v-model="editForm.ActionType "  :disabled="isEditMode" class="input-field"/>
                                        <label for="ActionTypeDesc">{{ $t('sendemailsetting.ActionTypeDesc') }}</label>
                                        <InputText id="ActionTypeDesc" type="text" v-model="editForm.ActionTypeDesc " class="input-field"/>
                                        <label class="large-checkbox-label">
                                            <input type="checkbox" v-model="editForm.isSendEmail"  :true-value="true" :false-value="false"  class="large-checkbox" >
                                            {{ $t('sendemailsetting.issendemail') }}
                                        </label>
                                    </div>
                                        <div class="dialog-footer">
                                            <Button :label="$t('Masterdata.cancel')" icon="pi pi-times" class="p-button-text p-button-outlined p-button-danger" @click="cancelEdit" />
                                            <Button :label="$t('Masterdata.save')" icon="pi pi-check" class="p-button-text p-button-outlined p-button-success" @click="saveEdit" />
                                        </div>
                                    </div>
                            <Dialog 
                                v-model:visible="isDeletedialogVisible"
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
                                        @click="DataDelete" 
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
                                    <Button :label="$t('Masterdata.not')" icon="pi pi-times"  class="p-button-text p-button-outlined p-button-danger" @click="hideRecoverDialog" />
                                    <Button :label="$t('Masterdata.Yes')" icon="pi pi-check" class="p-button-text p-button-outlined p-button-danger" @click="DataRecover" />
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
                                    <Button :label="$t('Masterdata.not')" icon="pi pi-times"  class="p-button-text p-button-outlined p-button-danger" @click="hideDelPermanentDialog" />
                                    <Button :label="$t('Masterdata.Yes')" icon="pi pi-check" class="p-button-text p-button-outlined p-button-success" @click="DataPermDelete" />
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
                                
                                <div class="dialog-content-row">
                                    <div class="field">
                                        <label>{{ $t('sendemailsetting.ActionType') }}</label>
                                        <InputText class="dialog-input mr-2" type="text" v-model="ATSearchADVValue" />
                                    </div>
                                    <div class="field">
                                        <label>{{ $t('sendemailsetting.ActionTypeDesc') }}</label>
                                        <InputText class="dialog-input mr-2" type="text" v-model="ATDSearchADVValue" />
                                    </div>
                                </div>
                                <div class="dialog-footer">
                                    <Button :label="$t('Masterdata.close')" icon="pi pi-times"  class="p-button-text p-button-outlined p-button-danger" @click="hideSearchADVDialog" />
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
                                            <Column field="Plant" :header="$t('sendemailsetting.plant')" sortable  >
                                                <template #filter>
                                                    <InputText v-model="invalidDataFilters['Plant'].value" :placeholder="$t('sendemailsetting.filterplant')" class="small-input"/>
                                                </template> 
                                            </Column>
                                            <Column field="Action Type" :header="$t('sendemailsetting.ActionType')" sortable >
                                                <template #filter>
                                                    <InputText v-model="invalidDataFilters['Action Type'].value" :placeholder="$t('sendemailsetting.filterActionType')" class="small-input"  />
                                                </template> 
                                            </Column>
                                            <Column field="Action Type Desc" :header="$t('sendemailsetting.ActionTypeDesc')" sortable >
                                                <template #filter>
                                                    <InputText v-model="invalidDataFilters['Action Type Desc'].value" :placeholder="$t('sendemailsetting.filterActionTypeDesc')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="IsSendEmail" :header="$t('sendemailsetting.issendemail')" sortable >
                                                <template #body="slotProps">
                                                    <div class="text-center">
                                                        <input type="checkbox" v-model="slotProps.data.IsSendEmail" :true-value="'Y'" :false-value="'F'"  disabled />
                                                    </div>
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
    useMeta({ title: t('Sendemailsetting') });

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
    const activeTab = ref('list');
    const dt = ref(null);
    let selectedRecord = ref(null);
    const isDeletedialogVisible = ref(false);
    const isRecoverDialogVisible = ref(false);
    const isDelPermanentDialogVisible = ref(false);
    const isSearchADVDialogVisible = ref(false);
    const selectedID =ref(null);
    const isEditMode = ref(false);
    const ShowAllColumns =ref(false);
    const includeDeleted = ref(false); 
    const fileInput = ref(null); 
    const file = ref(null);
    const searchTriggered = ref(false);
    const editForm = ref({
    ActionType: '',
    ActionTypeDesc:'',
    isSendEmail:null
    });
    const isviewOnly = ref(true);
    const SearchValue = ref('');
    const ATSearchADVValue = ref('');
    const ATDSearchADVValue = ref('');
    const triggerFileUpload = () => {
        fileInput.value.click();  
    };

    const invalidDataTable = ref([]);
    const dataValidCount = ref(0);
    const dataInvalidCount = ref(0);
    const rowsPerPageInvaliddata = ref(10);
    const isInvalidDataDialogVisible = ref(false);
    
    const handleFileUpload = async (event) => {
        file.value = event.target.files[0];  

      if (file) {
         await Import();  
         await GetSendMailSetting();
      }
    };

    const hideInvalidDataDialog = () => {
        isInvalidDataDialogVisible.value = false;
        invalidDataTable.value = [];
        dataValidCount.value = 0;
        dataInvalidCount.value = 0;
    };

    const updateRowsPerPageInvalidData = (event) => {
        const value = parseInt(event.target.value);
        if (value > 0) {
            rowsPerPageInvaliddata.value = value;
        }
        else
        {
            rowsPerPageInvaliddata.value = 1; 
        }
    };

    const filters = ref({
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
        NO: { value: null, matchMode: FilterMatchMode.CONTAINS },
        Plant: { value: null, matchMode: FilterMatchMode.CONTAINS },
        actionType: { value: null, matchMode: FilterMatchMode.CONTAINS },
        actionTypeDesc: { value: null, matchMode: FilterMatchMode.CONTAINS },
        isSendEmail: { value: null, matchMode: FilterMatchMode.CONTAINS },
        CreatedBy: { value: null, matchMode: FilterMatchMode.CONTAINS },
        CreatedByName: { value: null, matchMode: FilterMatchMode.CONTAINS },
        CreatedDate: { value: null, matchMode: FilterMatchMode.CONTAINS },
        UpdatedBy: { value: null, matchMode: FilterMatchMode.CONTAINS },
        updatedByName: { value: null, matchMode: FilterMatchMode.CONTAINS },
        UpdatedDate: { value: null, matchMode: FilterMatchMode.CONTAINS }
        
    });

    const invalidDataFilters = ref({
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
        Plant: { value: null, matchMode: FilterMatchMode.CONTAINS },
        ['Action Type']: { value: null, matchMode: FilterMatchMode.CONTAINS },
        ['Action Type Desc']: { value: null, matchMode: FilterMatchMode.CONTAINS },
        ['Issue Remark']: { value: null, matchMode: FilterMatchMode.CONTAINS }
    });
    
    const cancelEdit = () => {
        activeTab.value = 'list';
        editForm.value = {  ActionType: '',
                            ActionTypeDesc:'',
                            isSendEmail:null
                        };
    };

    const showDeleteDialog = (record) => {
    selectedRecord = record;
    isDeletedialogVisible.value = true;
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
    isDeletedialogVisible.value = false;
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
        GetSendMailSetting();
        if (ATSearchADVValue.value.trim() !== '' || ATDSearchADVValue.value.trim() !== '' ) {
         searchTriggered.value = true;
        }
        else
        {
            searchTriggered.value = false;
        }
        hideSearchADVDialog();
    }

    const addNewRecord = () => {
        editForm.value = {  ActionType: '',
                            ActionTypeDesc:'',
                            isSendEmail:null
                         }; 
        isEditMode.value = false; 
        activeTab.value = 'edit'; 
    };

    const editRecord = (record) =>{
        editForm.value.ActionType = record.actionType;
        editForm.value.ActionTypeDesc = record.actionTypeDesc;
        editForm.value.isSendEmail = record.isSendEmail;

        isEditMode.value = true; 
        activeTab.value = 'edit'; 
    };

    const rowClass = (data) => {
        if (data.isDeleted === true && includeDeleted.value) {
            return 'red-background';
        }
            return '';  
    };
    const saveEdit = async () => {
        if (isEditMode.value) {
            await UpdateSendMailSetting();
            await GetSendMailSetting();
        } else {
            await InsertNewSendMailSetting();
            await GetSendMailSetting();
        }
        activeTab.value = 'list';
    };

    const handleSearch = () => {
        if (SearchValue.value.trim() !== '' || ATDSearchADVValue.value.trim() !=='') {
            searchTriggered.value = true;  
            ATSearchADVValue.value ='';
            ATDSearchADVValue.value='';
            GetSendMailSetting(); 
        } else {
            searchTriggered.value = false; 
            GetSendMailSetting();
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


    const fileName = "SendEmailSetting.xlsx";

    const getFilterValue = (filter) => (filter?.value ?? '').toString();
    const global = getFilterValue(invalidDataFilters.value.global);
    const Plant = getFilterValue(invalidDataFilters.value.Plant);
    const actionType = getFilterValue(invalidDataFilters.value['Action Type']);
    const actionTypeDesc = getFilterValue(invalidDataFilters.value['Action Type Desc']);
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
            includesFilter(val['Action Type'], actionType) &&
            includesFilter(val['Action Type Desc'], actionTypeDesc) &&
            includesFilter(val['Issue Remark'], IssueRemark) &&
            (includesFilter(val.Plant, global) || 
             includesFilter(val['Action Type'], global) ||
             includesFilter(val['Action Type Desc'], global) || 
             includesFilter(val['Issue Remark'], global))
        );
    });

    const rowsToExport = filteredData.slice(0, rowsPerPageInvaliddata.value);
    // Persiapkan data untuk Excel dengan header yang benar
    const worksheetColumns = ['Plant', 'Action Type','Action Type Desc','IsSendEmail', 'Issue Remark'];

    // Buat array dari rows untuk Excel
    const excelRows = [
        // Row 1
        [
            "(Please Don't Delete Highlighted Row)",
            "",
            "",
            "",
            ""
        ],
        // Row 2
        [
            "Mandatory",
            "Mandatory",
            "Mandatory",
            "Mandatory",
            ""
        ],
        // Row 3
        [
            "int",
            "nvarchar(50)",
            "nvarchar(150)",
            "Bit(Y/N)",
            ""
        ],
        // Row 4 (Header)
        worksheetColumns,
        // Data rows
        ...rowsToExport.map(row => [
            row['Plant'] || '',
            row['Action Type'] || '',
            row['Action Type Desc'] || '',
            row['IsSendEmail'] || '',
            row['Issue Remark'] || ''
        ])
    ];

//     // Add rows to the worksheet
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
    const exportXLSX =async () => {
        const ExcelJS = require('exceljs');
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Sheet1');

    const fileName = "SendEmailSetting.xlsx";

    // Check if tableData is empty
    if (tableData.value.length === 0) {
        toast.warning(t('No data available'));
        return;
    }

    // Retrieve and convert filter values
    const getFilterValue = (filter) => (filter.value ?? '').toString();
    const global = getFilterValue(filters.value.global);
    const Plant = getFilterValue(filters.value.Plant);
    const actionType = getFilterValue(filters.value.actionType);
    const actionTypeDesc = getFilterValue(filters.value.actionTypeDesc);
    const CreatedBy = getFilterValue(filters.value.CreatedBy);
    const CreatedByName = getFilterValue(filters.value.CreatedByName);
    const CreatedDate = getFilterValue(filters.value.CreatedDate);
    const UpdatedBy = getFilterValue(filters.value.UpdatedBy);
    const updatedByName = getFilterValue(filters.value.updatedByName);
    const UpdatedDate = getFilterValue(filters.value.UpdatedDate);
    const search = (SearchValue.value ?? '').toString();
    const ATsearchADV = (ATSearchADVValue.value ?? '').toString();
    const ATDsearchADV = (ATDSearchADVValue.value ?? '').toString();

    // Helper function for filtering
    function includesFilter(dataValue, filterValue) {
        if (!filterValue) return true;
        const lowerDataValue = (dataValue ?? '').toString().toLowerCase();
        const lowerFilterValue = filterValue.toLowerCase();
        return lowerDataValue.includes(lowerFilterValue);
    }

    // Filter data based on active filters
    var filteredData = tableData.value.filter(val => {
        return (
            includesFilter(val.CreatedBy, CreatedBy) &&
            includesFilter(val.Plant, Plant) &&
            includesFilter(val.actionType, actionType) &&
            includesFilter(val.actionTypeDesc, actionTypeDesc) &&
            includesFilter(val.CreatedByName, CreatedByName) &&
            includesFilter(val.CreatedDate, CreatedDate) &&
            includesFilter(val.UpdatedBy, UpdatedBy) &&
            includesFilter(val.updatedByName, updatedByName) &&
            includesFilter(val.UpdatedDate, UpdatedDate) &&
            (includesFilter(val.actionType, search) ||
             includesFilter(val.actionTypeDesc, search)
            ) &&
            includesFilter(val.actionType, ATsearchADV) &&
            includesFilter(val.actionTypeDesc, ATDsearchADV) &&
            (includesFilter(val.CreatedBy, global) || 
                includesFilter(val.Plant, global) || 
                includesFilter(val.actionType, global) || 
                includesFilter(val.actionTypeDesc, global) ||
                includesFilter(val.CreatedByName, global) ||
                includesFilter(val.CreatedDate, global) ||
                includesFilter(val.UpdatedBy, global) ||
                includesFilter(val.updatedByName, global) ||
                includesFilter(val.UpdatedDate, global))
            );
        });

    // Export to Excel
    const rowsToExport = filteredData.slice(0, rowsPerPage.value);

// Prepare data rows
const excelRows = [
    ['NO','Plant', 'actionType', 'actionTypeDesc', 'CreatedBy','CreatedByName','CreatedDate','UpdatedBy','updatedByName','UpdatedDate' ],
    ...rowsToExport.map(row => [
        row['NO'] || '',
        row['Plant'] || '',
        row['actionType'] ,
        row['actionTypeDesc'] ,
        row['CreatedBy'] || '',
        row['CreatedByName'] || '',
        row['CreatedDate'] || '',
        row['UpdatedBy'] || '',
        row['updatedByName'] || '',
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

    const GetSendMailSetting = async () => {
        const search = SearchValue.value;
        const ATsearchADV = ATSearchADVValue.value;
        const ATDsearchADV =ATDSearchADVValue.value;
        const delflag = includeDeleted.value
    const data = {
        search: search,
        ATsearchADV:ATsearchADV,
        ATDsearchADV:ATDsearchADV,
        DelFlag : delflag,
        plant: store.getters['auth/getUserPlant']
    }
    const result = await store.dispatch('sms/GetSendMailSetting', data);
    if (result != null) {
        tableData.value = result
        .map((item) => ({
                ID: item.id,
                Plant: item.plant,
                actionType: item.actionType,
                actionTypeDesc: item.actionTypeDesc,
                isSendEmail: item.isSendEmail,
                isDeleted: item.isDeleted,
                CreatedBy: item.createdBy,
                CreatedByName: item.createdByName,
                CreatedDate: item.createdDate
                    ? format(new Date(item.createdDate), 'dd-MM-yyyy HH:mm:ss.SSS')
                    : null,
                UpdatedBy: item.updatedBy,
                updatedByName: item.updatedByName,
                UpdatedDate: item.updatedDate
                    ? format(new Date(item.updatedDate), 'dd-MM-yyyy HH:mm:ss.SSS')
                    : null
            }))
            .sort((a, b) => {
                if (includeDeleted.value) {
                    return b.isDeleted - a.isDeleted;
                }
                return 0; 
            })
            .map((item, index) => ({
                ...item,
                NO: index + 1 +'.' 
            }));
        }
    };

    const InsertNewSendMailSetting = async () => {
        const ActionType =  editForm.value.ActionType;
        const ActionTypeDesc = editForm.value.ActionTypeDesc;
        const issendemail = editForm.value.isSendEmail;
        const data = {
            plant: store.getters['auth/getUserPlant'],
            userid: store.getters['auth/getUserId'],
            actionType: ActionType,
            actionTypeDesc:ActionTypeDesc,
            issendemail:issendemail
        }
        const response  = await store.dispatch('sms/InsertNewSendMailSetting', data);
        if (response && response.success) {
                toast.success('Root Cause Category saved successfully');
                
            }
    }

    const UpdateSendMailSetting = async () => {
        const ActionType =  editForm.value.ActionType;
        const ActionTypeDesc = editForm.value.ActionTypeDesc;
        const issendemail = editForm.value.isSendEmail;
    const data = {
        actionType: ActionType,
        actionTypeDesc:ActionTypeDesc,
        issendemail:issendemail,
        userid: store.getters['auth/getUserId']
    }
    const response  = await store.dispatch('sms/UpdateSendMailSetting', data);
    if (response && response.success) {
            toast.success('Root Cause Category Update successfully');
        }
    }

    const DataDelete = async () => {
        if (selectedRecord) {
            const data = {
                 actionType: selectedRecord.actionType,
                 userid: store.getters['auth/getUserId']
                 };
            const response = await store.dispatch('sms/DataDelete', data);
                hideDeleteDialog();
                await GetSendMailSetting(); 
        }
    };

    const DataRecover = async () => {
        if (selectedRecord) {
            const data = {
                 actionType: selectedRecord.actionType,
                 userid: store.getters['auth/getUserId']
                 };
            const response = await store.dispatch('sms/DataRecover', data);
                hideRecoverDialog();
                await GetSendMailSetting(); 
        }
    };

    const DataPermDelete = async () => {
        if (selectedRecord) {
            const data = { actionType: selectedRecord.actionType };
            const response = await store.dispatch('sms/DataPermDelete', data);
                hideDelPermanentDialog();
                await GetSendMailSetting(); 
        }
    };
  
    const Template = async () => {
        const response = await store.dispatch('sms/Template');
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

        const importResult = await store.dispatch('sms/Import', data);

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
                toast.success('SendEmailSetting uploaded successfully');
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
            FormId: ['sendemailsetting'],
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
        if(store.getters['auth/getUserPlant']){
        await GetSendMailSetting();
        }
    });

    watch(includeDeleted, async (newVal) => {
    await GetSendMailSetting();
    });

</script>
