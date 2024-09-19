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
                                        <Button label="Export" icon="pi pi-file-import" @click="exportXLSX($event)"class="small-button ml-2"   />
                                        <Button label="Upload" icon="pi pi-upload" severity="info"  @click="triggerFileUpload" class="small-button ml-2" />
                                        <Button label="Download Template" icon="pi pi-info" severity="warning" @click="Template" class="small-button ml-2" />
                                        <input type="file" ref="fileInput" style="display: none" @change="handleFileUpload" />
                                    </template>
                                </Toolbar>
                                <div v-if="searchTriggered" id="divResult" style="margin-left :20px;">
                                            <label style="margin-top:0;">Search Result For: </label>
                                            <a>
                                                <b v-if="SearchValue.trim()">[{{ SearchValue }}]</b>
                                                <b v-else>Root Cause Name [{{ SearchADVValue }}]</b>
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
                                <DataTable ref=dt :value="tableData" :filters="filters" filterDisplay="row" paginator :rows="rowsPerPage" 
                                            :paginatorTemplate="customPaginatorTemplate" class="small-input" dataKey="id"
                                            currentPageReportTemplate="Showing {first} to {last} of {totalRecords} entries" 
                                            tableStyle="min-width: 100%" :rowClass="rowClass" >
                                            <Column field="NO" header="NO." sortable style="min-width: 5rem" />
                                            <Column field="Plant" header="Plant" sortable  >
                                                <template #filter>
                                                    <InputText v-model="filters['Plant'].value" placeholder="Filter Plant" class="small-input"/>
                                                </template> 
                                            </Column>
                                            <Column field="RootCauseName" header="RootCauseName" sortable >
                                                <template #filter>
                                                    <InputText v-model="filters['RootCauseName'].value" placeholder="Filter RootCauseName" class="small-input"  />
                                                </template> 
                                            </Column>
                                            <Column field="CreatedBy" header="CreatedBy" sortable  v-if="ShowAllColumns">
                                                <template #filter>
                                                    <InputText v-model="filters['CreatedBy'].value"  placeholder="Filter Created By" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="CreatedDate" header="CreatedDate" sortable  v-if="ShowAllColumns">
                                                <template #filter>
                                                    <InputText v-model="filters['CreatedDate'].value"   placeholder="Filter CreatedDate" class="small-input" />
                                                </template>
                                            </Column>
                                            <Column field="UpdatedBy" header="UpdatedBy" sortable  v-if="ShowAllColumns">
                                                <template #filter>
                                                    <InputText v-model="filters['UpdatedBy'].value"  placeholder="Filter Updated By" class="small-input"/>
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
                                                        v-if="!slotProps.data.delFlag" 
                                                        label="Edit" 
                                                        icon="pi pi-pencil"  
                                                        @click="editRecord(slotProps.data)" 
                                                        raised 
                                                        class="small-button mr-2" 
                                                    />  
                                                    <Button
                                                        v-if="!slotProps.data.delFlag" 
                                                        label="Delete" 
                                                        icon="pi pi-trash" 
                                                        severity="danger"
                                                        @click="showDeleteDialog(slotProps.data)" 
                                                        raised 
                                                        class="small-button" 
                                                    />
                                                    <Button 
                                                        v-if="slotProps.data.delFlag && includeDeleted"
                                                        label="Recover"
                                                        icon="pi pi-replay"
                                                        severity="success"
                                                        @click="showRecoverDialog(slotProps.data)"
                                                        raised
                                                        class="small-button mr-2"
                                                    />
                                                    <Button 
                                                        v-if="slotProps.data.delFlag && includeDeleted"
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
                                        <label for="RootCauseName">Root Cause Name</label>
                                        <InputText id="RootCauseName" type="text" v-model="editForm.RootCauseName" />
                                    <div class="button-container">
                                        <Button label="Cancel" class="p-button-danger mr-2" @click="cancelEdit" />
                                        <Button label="Save" class="p-button-success" @click="saveEdit" />
                                    </div>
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
                                class="small-dialog"
                                :closable="false" 
                                :draggable="false">

                                <template #header>
                                    <div class="dialog-header">
                                        <span>Advanced Search</span>
                                        <Button icon="pi pi-times" class="p-button-text p-dialog-close" @click="hideSearchADVDialog" />
                                    </div>
                                </template>
                                
                                <div class="dialog-content">
                                    <label for="RootCauseName">Root Cause Name</label>
                                    <InputText type="text" v-model="SearchADVValue" />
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

    const store = useStore();
    const toast = useToast();
    const route = useRoute();
    const confirm = useConfirm();

    const tableData = ref([]);
    const rowsPerPage = ref(100);
    const activeTab = ref('list');
    const dt = ref();
    const filteredTableData = ref(null);
    let selectedRecord = ref(null);
    const isDeleteDialogVisible = ref(false);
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
    RootCauseName: ''
    });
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
        debugger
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
    const exportXLSX = () => {
    // Use filtered data if available, otherwise use the full tableData
    const exportData = tableData.value;

    const dataToExport = exportData.map(row => ({
        NO: row.NO,
        Plant: row.Plant,
        RootCauseName: row.RootCauseName,
        CreatedBy: row.CreatedBy,
        CreatedDate: row.CreatedDate,
        UpdatedBy: row.UpdatedBy,
        UpdatedDate: row.UpdatedDate,
    }));

    // Create the worksheet and export file
    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "RootCauseData");
    const fileName = "RootCauseCategory.xlsx";
    XLSX.writeFile(workbook, fileName);
};

    const getUserStatusAuthorize = async () => {
        debugger
        if(store.getters['auth/getUserPlant']){
            const data = {
                plant: store.getters['auth/getUserPlant'],
                Userid: store.getters['auth/getUserId']
            }

            return await store.dispatch('msd/getUserStatusAuthorize', data);   
        }
    }

    const GetRootCauseCategory = async () => {
        debugger
        const usrSttsAuth= await getUserStatusAuthorize();
        if(usrSttsAuth){
          
        const search = SearchValue.value;
        const searchADV = SearchADVValue.value;
    const data = {
        search: search,
        searchADV:searchADV
    }
    const result = await store.dispatch('msd/GetRootCauseCategory', data);
    if (result != null) {
        tableData.value = result
        .filter(item => includeDeleted.value || !item.delFlag)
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
        }}
    };

    const SendRootCauseCategory = async () => {
        const RootCauseName = editForm.value.RootCauseName;
        const data = {
            rootCauseName: RootCauseName,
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
    }
    const response  = await store.dispatch('msd/UpdateNewRootCauseCategory', data);
    if (response && response.success) {
            toast.success('Root Cause Category Update successfully');
        }
    }

    const confirmDelete = async () => {
        if (selectedRecord) {
            const data = { id: selectedRecord.ID };
            const response = await store.dispatch('msd/DataDelete', data);
                hideDeleteDialog();
                await GetRootCauseCategory(); 
        }
    };

    const DataRecover = async () => {
        if (selectedRecord) {
            const data = { id: selectedRecord.ID };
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
        const response = await store.dispatch('msd/Import', data);

    };

    onMounted(async () => {
        await GetRootCauseCategory();
    });

    watch(includeDeleted, async (newVal) => {
    await GetRootCauseCategory();
    });
</script>
