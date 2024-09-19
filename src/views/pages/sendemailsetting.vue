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
                            <div class="tab-buttons">
                                <Button :class="{ 'active-tab': activeTab === 'list' }" 
                                        icon="pi pi-server" 
                                        @click="activeTab = 'list'"
                                        severity="secondary" />
                                <Button :class="{ 'active-tab': activeTab === 'edit' }" 
                                        icon="pi pi-wrench" 
                                        @click="activeTab = 'edit'"
                                        style="margin-left: 0.5rem;" 
                                        severity="secondary" />
                            </div>
                                <div v-if="activeTab === 'list'">
                                <Toolbar class="toolbar-custom">
                                    <template #start>
                                        <InputText placeholder="Search in Database" v-model="SearchValue" class="small-input-DBsearch" @keydown.enter="handleSearch" />
                                        <Button icon="pi pi-search" severity="info" label="Search" class="small-button" @click="handleSearch"/>
                                        <Button icon="pi pi-filter-fill" severity="secondary" label="Advanced Search" class="small-button ml-2" @click="showSearchADVDialog" />
                                        <label class="ml-2">
                                            <input type="checkbox" v-model="includeDeleted">
                                            Include Deleted Data
                                        </label>
                                    </template>
                                    <template #end>
                                        <Button label="Add" icon="pi pi-plus" severity="info" @click="addNewRecord" class="small-button"  /> 
                                        <Button label="Export" icon="pi pi-file-import" @click="exportXLSX"class="small-button ml-2"   />
                                        <Button label="Upload" icon="pi pi-upload" severity="info"  @click="triggerFileUpload" class="small-button ml-2" />
                                        <Button label="Download Template" icon="pi pi-info" severity="warning" @click="Template" class="small-button ml-2" />
                                        <input type="file" ref="fileInput" style="display: none" @change="handleFileUpload" />
                                    </template>
                                </Toolbar>
                                <div v-if="searchTriggered && (SearchValue.trim() || ATSearchADVValue.trim() || ATDSearchADVValue.trim())" id="divResult" style="margin-left :20px;">
                                    <label style="margin-top:0;">Search Result For: </label>
                                    <a>
                                        <!-- Show SearchValue if it's not empty -->
                                        <b v-if="SearchValue.trim()">[{{ SearchValue }}]</b>

                                        <!-- Show Action Type if ATSearchADVValue is not empty -->
                                        <b v-if="ATSearchADVValue.trim()">Action Type [{{ ATSearchADVValue }}];</b>

                                        <!-- Show Action Type Desc if ATDSearchADVValue is not empty -->
                                        <b v-if="ATDSearchADVValue.trim()">Action Type Desc [{{ ATDSearchADVValue }}];</b>
                                    </a>
                                </div>
                                <Toolbar class="toolbar-custom">
                                    <template #start>
                                        <label class="mr-2">Show <input class="form-control form-control-sm " v-model="rowsPerPage" @input="updateRowsPerPage" value="100" style="width:80px; display:unset;" type="number" min="1"> entries</label>
                                        <InputText v-model="filters['global'].value" placeholder="Filter All Columns"  />
                                        <label class="ml-2">
                                            <input type="checkbox" v-model="ShowAllColumns" @change="handleCheckboxChange">
                                            Show All Columns
                                        </label>
                                    </template>
                                </Toolbar>
                                <DataTable :value="tableData" ref="dt" v-model:filters="filters" filterDisplay="row" paginator :rows="rowsPerPage" 
                                            :paginatorTemplate="customPaginatorTemplate" class="small-input" dataKey="id"
                                            currentPageReportTemplate="Showing {first} to {last} of {totalRecords} entries" 
                                            tableStyle="min-width: 100%" :rowClass="rowClass" >
                                            <Column field="NO" header="NO." sortable style="min-width: 5rem" />
                                            <Column field="Plant" header="Plant" sortable  >
                                                <template #filter>
                                                    <InputText v-model="filters['Plant'].value" placeholder="Filter Plant" class="small-input"/>
                                                </template> 
                                            </Column>
                                            <Column field="actionType" header="actionType" sortable >
                                                <template #filter>
                                                    <InputText v-model="filters['actionType'].value" placeholder="Filter actionType" class="small-input"  />
                                                </template> 
                                            </Column>
                                            <Column field="actionTypeDesc" header="actionTypeDesc" sortable >
                                                <template #filter>
                                                    <InputText v-model="filters['actionTypeDesc'].value"  placeholder="Filter actionTypeDesc" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="isSendEmail" header="isSendEmail" sortable >
                                                <template #body="slotProps">
                                                    <div class="text-center">
                                                        <input type="checkbox" v-model="slotProps.data.isSendEmail" :true-value="true" :false-value="false"  disabled />
                                                    </div>
                                                </template>
                                            </Column>
                                            <Column field="CreatedBy" header="CreatedBy" sortable  v-if="ShowAllColumns">
                                                <template #filter>
                                                    <InputText v-model="filters['CreatedBy'].value"  placeholder="Filter Created By" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="CreatedByName" header="CreatedByName" sortable  v-if="ShowAllColumns">
                                                <template #filter>
                                                    <InputText v-model="filters['CreatedByName'].value"  placeholder="Filter Created By Name" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="CreatedDate" header="CreatedDate" sortable  v-if="ShowAllColumns">
                                                <template #filter>
                                                    <InputText v-model="filters['CreatedDate'].value"  placeholder="Filter Created Date" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="UpdatedBy" header="UpdatedBy" sortable  v-if="ShowAllColumns">
                                                <template #filter>
                                                    <InputText v-model="filters['UpdatedBy'].value"  placeholder="Filter Updated By" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="updatedByName" header="updatedByName" sortable  v-if="ShowAllColumns">
                                                <template #filter>
                                                    <InputText v-model="filters['updatedByName'].value"  placeholder="Filter updated By Name" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="UpdatedDate" header="UpdatedDate" sortable  v-if="ShowAllColumns">
                                                <template #filter>
                                                    <InputText v-model="filters['UpdatedDate'].value"  placeholder="Filter Updated Date" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="Action" header="Action" style="width:16rem" class="action-center">
                                                <template #body="slotProps">
                                                    <div class="button-container">
                                                    <Button
                                                        v-if="!slotProps.data.isDeleted" 
                                                        label="Edit" 
                                                        icon="pi pi-pencil"  
                                                        @click="editRecord(slotProps.data)" 
                                                        raised 
                                                        class="small-button mr-2" 
                                                    />  
                                                    <Button
                                                        v-if="!slotProps.data.isDeleted" 
                                                        label="Delete" 
                                                        icon="pi pi-trash" 
                                                        severity="danger"
                                                        @click="showDeleteDialog(slotProps.data)" 
                                                        raised 
                                                        class="small-button" 
                                                    />
                                                    <Button 
                                                        v-if="slotProps.data.isDeleted && includeDeleted"
                                                        label="Recover"
                                                        icon="pi pi-replay"
                                                        severity="success"
                                                        @click="showRecoverDialog(slotProps.data)"
                                                        raised
                                                        class="small-button mr-2"
                                                    />
                                                    <Button 
                                                        v-if="slotProps.data.isDeleted && includeDeleted"
                                                        label="Del. Perm."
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
                                        <label for="ActionType">Action Type</label>
                                        <InputText id="ActionType" type="text" v-model="editForm.ActionType "  :disabled="isEditMode"/>
                                        <label for="ActionTypeDesc">Action Type Desc</label>
                                        <InputText id="ActionTypeDesc" type="text" v-model="editForm.ActionTypeDesc " />
                                        <label class="ml-2">
                                            <input type="checkbox" v-model="editForm.issendemail"  :true-value="true" :false-value="false" >
                                            Is Send Email
                                        </label>
                                    <div class="button-container">
                                        <Button label="Cancel" class="p-button-danger mr-2" @click="cancelEdit" />
                                        <Button label="Save" class="p-button-success" @click="saveEdit" />
                                    </div>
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
                                        <span>Confirmation</span>
                                        <Button icon="pi pi-times" class="p-button-text p-dialog-close" @click="hideDeleteDialog" />
                                    </div>
                                </template>
                                
                                <div class="dialog-content">
                                    <p>Are you sure you want to delete this Data?</p>
                                </div>

                                <div class="dialog-footer">
                                    <Button 
                                        label="No" 
                                        icon="pi pi-times" 
                                        class="p-button-text p-button-outlined p-button-danger" 
                                        @click="hideDeleteDialog" 
                                    />
                                    <Button 
                                        label="Yes" 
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
                                        <span>Recover Data</span>
                                        <Button icon="pi pi-times" class="p-button-text p-dialog-close" @click="hideRecoverDialog" />
                                    </div>
                                </template>
                                
                                <div class="dialog-content">
                                    <p>Are you sure want to recover this data?</p>
                                </div>

                                <div class="dialog-footer">
                                    <Button label="No" icon="pi pi-times" class="p-button-text" @click="hideRecoverDialog" />
                                    <Button label="Yes" icon="pi pi-check" class="p-button-text" @click="DataRecover" />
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
                                        <span>Delete Permanent Data</span>
                                        <Button icon="pi pi-times" class="p-button-text p-dialog-close" @click="hideDelPermanentDialog" />
                                    </div>
                                </template>
                                
                                <div class="dialog-content">
                                    <p>Are you sure to permanently delete this data?</p>
                                </div>
                                <div class="dialog-footer">
                                    <Button label="No" icon="pi pi-times" class="p-button-text" @click="hideDelPermanentDialog" />
                                    <Button label="Yes" icon="pi pi-check" class="p-button-text" @click="DataPermDelete" />
                                </div>
                            </Dialog>
                            <Dialog 
                                v-model:visible="isSearchADVDialogVisible"
                                modal
                                class="medium-dialog"
                                :closable="false" 
                                :draggable="false">

                                <template #header>
                                    <div class="dialog-header">
                                        <span>Advanced Search</span>
                                        <Button icon="pi pi-times" class="p-button-text p-dialog-close" @click="hideSearchADVDialog" />
                                    </div>
                                </template>
                                
                                <div class="dialog-content-row">
                                    <div class="field">
                                        <label>Action Type</label>
                                        <InputText class="dialog-input mr-2" type="text" v-model="ATSearchADVValue" />
                                    </div>
                                    <div class="field">
                                        <label>Action Type Desc</label>
                                        <InputText class="dialog-input mr-2" type="text" v-model="ATDSearchADVValue" />
                                    </div>
                                </div>
                                <div class="dialog-footer">
                                    <Button label="Close" icon="pi pi-times" class="p-button-text" @click="hideSearchADVDialog" />
                                    <Button label="Search" icon="pi pi-search" class="p-button-text" @click="SearchADVValueclick" />
                                </div>
                            </Dialog>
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
    import { useRoute } from 'vue-router'; 
    import { useToast } from 'vue-toastification';
    import { useI18n } from 'vue-i18n';
    import * as XLSX from 'xlsx';

    const { t } = useI18n();
    useMeta({ title: t('Sendemailsetting') });

    import { ref,onBeforeMount,onMounted,onUnmounted,computed,watch } from 'vue';
    import DataTable from 'primevue/datatable';
    import Column from 'primevue/column';
    import Toolbar from 'primevue/toolbar';
    import Button from 'primevue/button';
    import InputText from 'primevue/inputtext';
    import Checkbox from 'primevue/checkbox';
    import { FilterMatchMode } from 'primevue/api';
    import { format } from 'date-fns';
    import { useConfirm } from 'primevue/useconfirm';
    import {exportToExcel} from '@/utils/excelUtils.js';

    const store = useStore();
    const toast = useToast();
    const route = useRoute();
    const confirm = useConfirm();

    const tableData = ref([]);
    const rowsPerPage = ref(100);
    const activeTab = ref('list');
    const dt = ref(null);
    const filteredTableData = ref(null);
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
    issendemail:false
    });
    const SearchValue = ref('');
    const ATSearchADVValue = ref('');
    const ATDSearchADVValue = ref('');
    const triggerFileUpload = () => {
        fileInput.value.click();  
    };

    const handleFileUpload = async (event) => {
        file.value = event.target.files[0];  

      if (file) {
         await Import();  
         await GetSendMailSetting();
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
    
    const cancelEdit = () => {
        activeTab.value = 'list';
        editForm.value = {  ActionType: '',
                            ActionTypeDesc:'',
                            issendemail:''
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
                            issendemail:''
                         }; 
        isEditMode.value = false; 
        activeTab.value = 'edit'; 
    };

    const editRecord = (record) =>{
        editForm.value.ActionType = record.actionType;
        editForm.value.ActionTypeDesc = record.actionTypeDesc;
        editForm.value.issendemail = record.isSendEmail;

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
    const value = parseInt(event.target.value, 100);
    if (value > 0) {
        rowsPerPage.value = value;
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
//     const exportXLSX = function() {
//     const dataTable = dt.value;

//     // Check if the DataTable reference is properly assigned
//     if (!dataTable) {
//         console.error('DataTable reference not found.');
//         return;
//     }

//     // Get the filtered and paginated data from tableData manually
//     const filters = dataTable.filters|| tableData.value;
//     let filteredData = tableData.value;

//     // Apply filters manually if applicable
//     if (filters) {
//         // Implement filter logic here
//         // Example: Assuming filters is an object with key-value pairs
//         for (const key in filters) {
//             if (filters.hasOwnProperty(key)) {
//                 const filter = filters[key];
//                 if (filter && filter.value) {
//                     filteredData = filteredData.filter(row => row[key].toString().includes(filter.value));
//                 }
//             }
//         }
//     }

//     // Get data for the current page
//     const startIndex = dataTable.first;
//     const endIndex = startIndex + dataTable.rows;
//     const pageData = filteredData.slice(startIndex, endIndex);

//     // Define headers based on your data structure
//     const headers = Object.keys(pageData[0] || {}).map(key => key);

//     // Convert data to an array of arrays format with headers
//     const aoaData = [headers, ...pageData.map(row => Object.values(row))]; // Add headers as the first row

//     // Create the worksheet and export file
//     const worksheet = XLSX.utils.aoa_to_sheet(aoaData);
//     const workbook = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(workbook, worksheet, "SendEmailSetting");
//     const fileName = "SendEmailSetting.xlsx";
//     XLSX.writeFile(workbook, fileName);
// };

const getUserStatusAuthorize = async () => {
    debugger
    if(store.getters['auth/getUserPlant']){
        const data = {
            plant: store.getters['auth/getUserPlant'],
            Userid: store.getters['auth/getUserId']
        }

        return await store.dispatch('sms/getUserStatusAuthorize', data);   
    }
}

const exportXLSX = () => {
    const fileName = "SendEmailSetting.xlsx";

    // Check if tableData is empty
    if (tableData.value.length === 0) {
        toast.warning(t('No data available'));
        return;
    }

    // Retrieve filter values
    const globalfilter = filters.value.global.value || "";
    const Plant = filters.value.Plant.value || "";
    const actionType = filters.value.actionType.value || "";
    const actionTypeDesc = filters.value.actionTypeDesc.value || "";
    const CreatedBy = filters.value.CreatedBy.value || "";
    const CreatedByName = filters.value.CreatedByName.value || "";
    const CreatedDate = filters.value.CreatedDate.value || "";
    const UpdatedBy = filters.value.UpdatedBy.value || "";
    const updatedByName = filters.value.updatedByName.value || "";
    const UpdatedDate = filters.value.UpdatedDate.value || "";
    const search = SearchValue.value || "";
    const ATsearchADV = ATSearchADVValue.value || "";
    const ATDsearchADV = ATDSearchADVValue.value || "";

    // Filter data based on active filters
    var filteredData = tableData.value.filter(val => {
        return (
            (!CreatedBy || val.CreatedBy.includes(CreatedBy)) &&
            (!Plant || val.Plant.includes(Plant)) &&
            (!actionType || val.actionType.includes(actionType)) &&
            (!actionTypeDesc || val.actionTypeDesc.includes(actionTypeDesc)) &&
            (!CreatedByName || val.CreatedByName.includes(CreatedByName)) &&
            (!CreatedDate || val.CreatedDate.includes(CreatedDate)) &&
            (!UpdatedBy || val.UpdatedBy.includes(UpdatedBy)) &&
            (!updatedByName || val.updatedByName.includes(updatedByName)) &&
            (!UpdatedDate || val.UpdatedDate.includes(UpdatedDate)) &&
            (!search || val.search.includes(search)) &&
            (!ATsearchADV || val.ATsearchADV.includes(ATsearchADV)) &&
            (!ATDsearchADV || val.ATDsearchADV.includes(ATDsearchADV)) &&
            (!globalfilter || val.globalfilter.includes(globalfilter))
        );
    });

    // Define custom headers
    const headers = [
        { key: 'NO', label: 'NO' },
        { key: 'Plant', label: 'Plant' },
        { key: 'actionType', label: 'Action Type' },
        { key: 'actionTypeDesc', label: 'Action Type Description' },
        { key: 'CreatedBy', label: 'Created By' },
        { key: 'CreatedByName', label: 'Created By Name' },
        { key: 'CreatedDate', label: 'Created Date' },
        { key: 'UpdatedBy', label: 'Updated By' },
        { key: 'updatedByName', label: 'Updated By Name' },
        { key: 'UpdatedDate', label: 'Updated Date' },
    ];

    // Function to format data with headers
    const formatDataForExport = (data, headers) => {
        const headerRow = headers.map(header => header.label);

        const dataRows = data.map(row => headers.map(header => row[header.key]));

        return [headerRow, ...dataRows];
    };
    // Format data with headers
    const formattedData = formatDataForExport(filteredData, headers);

    // Export to Excel
    exportToExcel(formattedData, fileName);
};

    const GetSendMailSetting = async () => {
        debugger
        const usrSttsAuth= await getUserStatusAuthorize();
        if(usrSttsAuth){
          
        const search = SearchValue.value;
        const ATsearchADV = ATSearchADVValue.value;
        const ATDsearchADV =ATDSearchADVValue.value;
    const data = {
        search: search,
        ATsearchADV:ATsearchADV,
        ATDsearchADV:ATDsearchADV
    }
    const result = await store.dispatch('sms/GetSendMailSetting', data);
    if (result != null) {
        tableData.value = result
        .filter(item => includeDeleted.value || !item.isDeleted)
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
    }}
    };

    const InsertNewSendMailSetting = async () => {
        debugger
        const ActionType =  editForm.value.ActionType;
        const ActionTypeDesc = editForm.value.ActionTypeDesc;
        const issendemail = editForm.value.isSendEmail;
        const data = {
            plant: store.getters['auth/getUserPlant'],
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
        issendemail:issendemail
    }
    const response  = await store.dispatch('sms/UpdateSendMailSetting', data);
    if (response && response.success) {
            toast.success('Root Cause Category Update successfully');
        }
    }

    const DataDelete = async () => {
        if (selectedRecord) {
            const data = { actionType: selectedRecord.actionType };
            const response = await store.dispatch('sms/DataDelete', data);
                hideDeleteDialog();
                await GetSendMailSetting(); 
        }
    };

    const DataRecover = async () => {
        if (selectedRecord) {
            const data = { actionType: selectedRecord.actionType };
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

    const Import = async () => {
        const formData = new FormData();
        formData.append('file', file.value);
        
        if (!file.value) {
            toast.error('Please select a file to import');
            return;
        }
        
        const fileType = file.value.type;
        if (fileType !== 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet') {
            toast.error('Please Select Only Excel file');
            return;
        }

        const data = {
            file:file.value,
            Userid: store.getters['auth/getUserId']
        }
        const response = await store.dispatch('sms/Import', data);

    };


    const Export = async () => {
    debugger
     const globalfilter =filters.value.global.value;
     const Plantfilter = filters.value.Plant.value;
     const actionTypefilter = filters.value.actionType.value;
     const actionTypeDescfilter = filters.value.actionTypeDesc.value;
     const CreatedByfilter = filters.value.CreatedBy.value;
     const CreatedByNamefilter = filters.value.CreatedByName.value;
     const CreatedDatefilter = filters.value.CreatedDate.value;
     const UpdatedByfilter = filters.value.UpdatedBy.value;
     const updatedByNamefilter = filters.value.updatedByName.value;
     const UpdatedDatefilter = filters.value.UpdatedDate.value;
     const search = SearchValue.value;
     const ATsearchADV = ATSearchADVValue.value;
     const ATDsearchADV =ATDSearchADVValue.value;
        const data = {
        globalfilter: globalfilter,
        Plant: Plantfilter,
        actionType: actionTypefilter,
        actionTypeDesc: actionTypeDescfilter,
        CreatedBy: CreatedByfilter,
        CreatedByName: CreatedByNamefilter,
        CreatedDate: CreatedDatefilter,
        UpdatedBy: UpdatedByfilter,
        updatedByName: updatedByNamefilter,
        UpdatedDate: UpdatedDatefilter,
        search: search,
        ATsearchADV: ATsearchADV,
        ATDsearchADV: ATDsearchADV
        }
        const response = await store.dispatch('sms/Export', data);
    };

    onMounted(async () => {
      await GetSendMailSetting();

    });

    watch(includeDeleted, async (newVal) => {
    await GetSendMailSetting();
    });

</script>
