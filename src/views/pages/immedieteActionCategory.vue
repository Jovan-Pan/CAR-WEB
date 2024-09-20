<template>
    <div class="layout-px-spacing">
        <teleport to="#breadcrumb">
            <ul class="navbar-nav flex-row">
                <li>
                    <div class="page-header">
                        <nav class="breadcrumb-one" aria-label="breadcrumb">
                            <ol class="breadcrumb">
                                <li class="breadcrumb-item active" aria-current="page"><span>Immidate Action</span></li>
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
                                        <input type="file" ref="fileInput" style="display: none" @change="handleFileUpload" />
                                    </template>
                                </Toolbar>
                                <div v-if="searchTriggered" id="divResult" style="margin-left :20px;">
                                            <label style="margin-top:0;"> {{ $t('Masterdata.Searchresultfor') }}</label>
                                            <a>
                                                <b v-if="SearchValue.trim()">[{{ SearchValue }}]</b>
                                                <b v-else>{{ $t('immedieteActionCategory.immidatename') }} [{{ SearchADVValue }}]</b>
                                            </a>
                                        </div>
                                <Toolbar class="toolbar-custom">
                                    <template #start>
                                        <label class="mr-2">{{ $t('Masterdata.show') }} <input class="form-control form-control-sm " v-model="rowsPerPage" @input="updateRowsPerPage" value="100" style="width:80px; display:unset;" type="number" min="1"> {{ $t('Masterdata.entries') }}</label>
                                        <InputText v-model="filters['global'].value" :placeholder="$t('Masterdata.filterallcolumns')" />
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
                                            <Column field="NO" :header="$t('immedieteActionCategory.no')" sortable style="min-width: 5rem" />
                                            <Column field="plant" :header="$t('immedieteActionCategory.plant')" sortable  >
                                                <template #filter>
                                                    <InputText v-model="filters['plant'].value" :placeholder="$t('immedieteActionCategory.filterplant')" class="small-input"/>
                                                </template> 
                                            </Column>
                                            <Column field="ImmidateName" :header="$t('immedieteActionCategory.immidatename')" sortable >
                                                <template #filter>
                                                    <InputText v-model="filters['ImmidateName'].value" :placeholder="$t('immedieteActionCategory.filterimmidatename')" class="small-input"  />
                                                </template> 
                                            </Column>
                                            <Column field="CreatedBy" :header="$t('immedieteActionCategory.createdBy')" sortable  v-if="ShowAllColumns">
                                                <template #filter>
                                                    <InputText v-model="filters['CreatedBy'].value"  :placeholder="$t('immedieteActionCategory.filtercreatedBy')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="CreatedDate" :header="$t('immedieteActionCategory.createdDate')" sortable  v-if="ShowAllColumns">
                                                <template #filter>
                                                    <InputText v-model="filters['CreatedDate'].value"   :placeholder="$t('immedieteActionCategory.filtercreatedDate')" class="small-input" />
                                                </template>
                                            </Column>
                                            <Column field="UpdatedBy" :header="$t('immedieteActionCategory.UpdatedBy')" sortable  v-if="ShowAllColumns">
                                                <template #filter>
                                                    <InputText v-model="filters['UpdatedBy'].value"  :placeholder="$t('immedieteActionCategory.FilterUpdatedBy')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="UpdatedDate" :header="$t('immedieteActionCategory.UpdatedDate')" sortable  v-if="ShowAllColumns">
                                                <template #filter>
                                                    <InputText v-model="filters['UpdatedDate'].value"  :placeholder="$t('immedieteActionCategory.FilterUpdatedDate')" class="small-input"/>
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
                                        <label for="ImmidateName">{{ $t('immedieteActionCategory.immidatename') }}</label>
                                        <InputText id="ImmidateName" type="text" v-model="editForm.ImmidateName" />
                                    <div class="button-container">
                                        <Button :label="$t('Masterdata.cancel')" class="p-button-danger mr-2" @click="cancelEdit" />
                                        <Button :label="$t('Masterdata.save')" class="p-button-success" @click="saveEdit" />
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
                                        <span>{{ $t('Masterdata.Confirmation') }}</span>
                                        <Button icon="pi pi-times" class="p-button-text p-dialog-close" @click="hideDeleteDialog" />
                                    </div>
                                </template>
                                
                                <div class="dialog-content">
                                    <p>{{ $t('Masterdata.deletedata') }}</p>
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
                                    <p>{{ $t('Masterdata.recoverDataDialog') }}</p>
                                </div>

                                <div class="dialog-footer">
                                    <Button :label="$t('Masterdata.not')"  icon="pi pi-times" class="p-button-text" @click="hideRecoverDialog" />
                                    <Button :label="$t('Masterdata.Yes')"  icon="pi pi-check" class="p-button-text" @click="DataRecover" />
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
                                    <p>{{ $t('Masterdata.delpermDialog') }}</p>
                                </div>
                                <div class="dialog-footer">
                                    <Button :label="$t('Masterdata.not')" icon="pi pi-times" class="p-button-text" @click="hideDelPermanentDialog" />
                                    <Button :label="$t('Masterdata.Yes')" icon="pi pi-check" class="p-button-text" @click="DataPermDelete" />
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
                                        <span>{{ $t('Masterdata.advancedsearch') }}</span>
                                        <Button icon="pi pi-times" class="p-button-text p-dialog-close" @click="hideSearchADVDialog" />
                                    </div>
                                </template>
                                
                                <div class="dialog-content">
                                    <label for="ImmidateName">{{ $t('immedieteActionCategory.immidatename') }}</label>
                                    <InputText type="text" v-model="SearchADVValue" />
                                </div>
                                <div class="dialog-footer">
                                    <Button :label="$t('Masterdata.close')" icon="pi pi-times" class="p-button-text" @click="hideSearchADVDialog" />
                                    <Button :label="$t('Masterdata.search')" icon="pi pi-search" class="p-button-text" @click="SearchADVValueclick" />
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
    import { useRouter } from 'vue-router'; 
    import { useToast } from 'vue-toastification';
    import { useI18n } from 'vue-i18n';
    import * as XLSX from 'xlsx';

    const { t } = useI18n();
    useMeta({ title: t('ImmidateAction') });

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

    const store = useStore();
    const toast = useToast();
    const router = useRouter();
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
    const isviewOnly = ref(true);
    const editForm = ref({
    ImmidateName: ''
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
         await GetImmidateAction();
      }
    };

    const filters = ref({
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
        NO: { value: null, matchMode: FilterMatchMode.CONTAINS },
        plant: { value: null, matchMode: FilterMatchMode.CONTAINS },
        ImmidateName: { value: null, matchMode: FilterMatchMode.CONTAINS },
        CreatedBy: { value: null, matchMode: FilterMatchMode.CONTAINS },
        CreatedDate: { value: null, matchMode: FilterMatchMode.CONTAINS },
        UpdatedBy: { value: null, matchMode: FilterMatchMode.CONTAINS },
        UpdatedDate: { value: null, matchMode: FilterMatchMode.CONTAINS }
    });
    
    const cancelEdit = () => {
        activeTab.value = 'list';
        editForm.value = { ImmidateName: '' };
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
        GetImmidateAction();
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
        editForm.value = { ImmidateName: '' }; 
        isEditMode.value = false; 
        activeTab.value = 'edit'; 
    };

    const editRecord = (record) =>{
        debugger
        editForm.value.ImmidateName = record.ImmidateName;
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
            await UpdateImmidateAction();
            await GetImmidateAction();
        } else {
            await SendRootCauseCategory();
            await GetImmidateAction();
        }
        activeTab.value = 'list';
    };

    const handleSearch = () => {
        if (SearchValue.value.trim() !== '') {
            searchTriggered.value = true;  
            SearchADVValue.value ='';
            GetImmidateAction(); 
        } else {
            searchTriggered.value = false; 
            GetImmidateAction();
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
    // const exportXLSX = () => {
    // // Use filtered data if available, otherwise use the full tableData
    // const exportData = tableData.value;

    // const dataToExport = exportData.map(row => ({
    //     NO: row.NO,
    //     plant: row.plant,
    //     ImmidateName: row.ImmidateName,
    //     CreatedBy: row.CreatedBy,
    //     CreatedDate: row.CreatedDate,
    //     UpdatedBy: row.UpdatedBy,
    //     UpdatedDate: row.UpdatedDate,
    // }));

    // // Create the worksheet and export file
    // const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    // const workbook = XLSX.utils.book_new();
    // XLSX.utils.book_append_sheet(workbook, worksheet, "RootCauseData");
    // const fileName = "RootCauseCategory.xlsx";
    // XLSX.writeFile(workbook, fileName);
    // };

    const exportXLSX = () => {
        debugger
    const fileName = "Immediete Action Category";

    if (tableData.value.length === 0) {
        toast.warning(t('No data available'));
        return;
    }

    // const globalfilter = filters.value.global.value || "";
    // const plant = filters.value.plant.value || "";
    // const ImmidateName = filters.value.ImmidateName.value || "";
    // const CreatedBy = filters.value.CreatedBy.value || "";
    // const CreatedDate = filters.value.CreatedDate.value || "";
    // const UpdatedBy = filters.value.UpdatedBy.value || "";
    // const UpdatedDate = filters.value.UpdatedDate.value || "";

    const getFilterValue = (filter) => (filter.value ?? '').toString();
    const global = getFilterValue(filters.value.global);
    const plant = getFilterValue(filters.value.plant);
    const ImmidateName = getFilterValue(filters.value.ImmidateName);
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
            includesFilter(val.plant, plant) &&
            includesFilter(val.ImmidateName, ImmidateName) &&
            includesFilter(val.CreatedDate, CreatedDate) &&
            includesFilter(val.UpdatedBy, UpdatedBy) &&
            includesFilter(val.UpdatedDate, UpdatedDate) &&
            includesFilter(val.ImmidateName, search) &&
            includesFilter(val.ImmidateName, SearchADV) &&
            (includesFilter(val.CreatedBy, global) || 
                includesFilter(val.plant, global) || 
                includesFilter(val.ImmidateName, global) || 
                includesFilter(val.CreatedDate, global) ||
                includesFilter(val.UpdatedBy, global) ||
                includesFilter(val.UpdatedDate, global))
        );
    });

    const headers = [
        { key: 'NO', label: 'NO' },
        { key: 'plant', label: 'plant' },
        { key: 'ImmidateName', label: 'Immidate Name' },
        { key: 'CreatedBy', label: 'Created By' },
        { key: 'CreatedDate', label: 'Created Date' },
        { key: 'UpdatedBy', label: 'Updated By' },
        { key: 'UpdatedDate', label: 'Updated Date' },
    ];

    const formatDataForExport = (data, headers) => {
        const headerRow = headers.map(header => header.label);
        
        const dataRows = data.map(row => headers.map(header => row[header.key]));

        return [headerRow, ...dataRows];
    };
    const formattedData = formatDataForExport(filteredData, headers);

    exportToExcel(formattedData, fileName);
};

const GetImmidateAction = async () => {
    debugger
        const search = SearchValue.value;
        const searchADV = SearchADVValue.value;
    const data = {
        search: search,
        searchADV:searchADV
    }
    const result = await store.dispatch('iac/GetImmidateAction', data);
    if (result != null) {
        tableData.value = result
        .filter(item => includeDeleted.value || !item.delFlag)
        .map((item) => ({
                ID: item.id,
                plant: item.plant,
                ImmidateName: item.immidateName,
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
        const ImmidateName = editForm.value.ImmidateName;
        const data = {
            userid: store.getters['auth/getUserId'],
            ImmidateName: ImmidateName,
            plant: store.getters['auth/getUserPlant'],
        }
        const response  = await store.dispatch('iac/InsertNewImmidateAction', data);
        if (response && response.success) {
                toast.success('Root Cause Category saved successfully');
                
        }
    }

    const UpdateImmidateAction = async () => {
    const ImmidateName = editForm.value.ImmidateName;
    const ID = selectedID.value 
    const data = {
        id: ID, 
        ImmidateName: ImmidateName,
        userid: store.getters['auth/getUserId']
    }
    const response  = await store.dispatch('iac/UpdateImmidateAction', data);
    if (response && response.success) {
            toast.success('Immidate Action Update successfully');
        }
    }

    const confirmDelete = async () => {
        if (selectedRecord) {
            const data = { 
                id: selectedRecord.ID,
                userid: store.getters['auth/getUserId']
             };
            const response = await store.dispatch('iac/DataDelete', data);
                hideDeleteDialog();
                await GetImmidateAction(); 
        }
    };

    const DataRecover = async () => {
        if (selectedRecord) {
            const data = {
                 id: selectedRecord.ID,
                 userid: store.getters['auth/getUserId']
             };
            const response = await store.dispatch('iac/DataRecover', data);
                hideRecoverDialog();
                await GetImmidateAction(); 
        }
    };

    const DataPermDelete = async () => {
        if (selectedRecord) {
            const data = { id: selectedRecord.ID };
            const response = await store.dispatch('iac/DataPermDelete', data);
                hideDelPermanentDialog();
                await GetImmidateAction(); 
        }
    };
  
    const Template = async () => {
        const response = await store.dispatch('iac/Template');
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
        const response = await store.dispatch('iac/Import', data);

    };

    const GetFormAuthorize = async () => {
    if(store.getters['auth/getUserPlant']){
        const data = {
            plant: store.getters['auth/getUserPlant'],
            userId:store.getters['auth/getUserId'],
            FormId: ['immedieteActionCategory'],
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
        await GetImmidateAction();
    });

    watch(includeDeleted, async (newVal) => {
    await GetImmidateAction();
    });
</script>

