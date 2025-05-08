<template>
    <div class="layout-px-spacing">
        <teleport to="#breadcrumb">
            <ul class="navbar-nav flex-row">
                <li>
                    <div class="page-header">
                        <nav class="breadcrumb-one" aria-label="breadcrumb">
                            <ol class="breadcrumb">
                                <li class="breadcrumb-item active" aria-current="page"><span>WorkFlow History</span></li>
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
                                <li class="nav-item" v-if= false>
                                    <button
                                    class="nav-link pi pi-wrench"
                                    :class="{ active: activeTab === 'edit' }"
                                    @click="activeTab = 'edit'"
                                    >
                                    </button>
                                </li>
                            </ul>
                                <div v-if="activeTab === 'list'">
                                <Toolbar class="toolbar-custom" v-if=false>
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
                                <div v-if="searchTriggered" id="divResult" style="margin-left :20px;">
                                            <label style="margin-top:0;">{{ $t('Masterdata.Searchresultfor') }} </label>
                                            <a>
                                                <b v-if="SearchValue.trim()">[{{ SearchValue }}]</b>
                                                <b v-if="SearchADVFTValue?.text?.trim()">{{ $t('DynamicFlowConfiguration.FormType') }} [{{ SearchADVFTValue?.text }}]</b>
                                                <b v-if="flowStringADV.trim()">{{ $t('DynamicFlowConfiguration.flow') }} [{{ flowStringADV }}]</b>
                                            </a>
                                        </div>
                                <Toolbar class="toolbar-custom">
                                    <template #start>
                                        <label class="mr-2">{{ $t('Masterdata.show') }} <input class="form-control form-control-sm " v-model="rowsPerPage" @input="updateRowsPerPage" value="100" style="width:80px; display:unset;" type="number" min="1"> {{ $t('Masterdata.entries') }}</label>
                                        <InputText v-model="filters['global'].value" :placeholder="$t('Masterdata.filterallcolumns')"  />
                                        <label class="ml-2" v-if=false>
                                            <input type="checkbox" v-model="ShowAllColumns" @change="handleCheckboxChange">
                                            {{ $t('Masterdata.showallcolumns') }}
                                        </label>
                                    </template>
                                    <template #end>
                                        <Button :label="$t('Masterdata.export')" icon="pi pi-file-import" @click="exportXLSX"class="small-button ml-2"   />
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
                                            <Column field="NO" :header="$t('WorkFlowHistory.no')" sortable style="max-width: 5rem" />
                                            <Column field="plant" :header="$t('WorkFlowHistory.plant')" sortable  >
                                                <template #filter>
                                                    <InputText v-model="filters['plant'].value" :placeholder="$t('WorkFlowHistory.filterPlant')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="formno" :header="$t('WorkFlowHistory.formno')" sortable  >
                                                <template #filter>
                                                    <InputText v-model="filters['formno'].value" :placeholder="$t('WorkFlowHistory.filterformno')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="status" :header="$t('WorkFlowHistory.status')" sortable  >
                                                <template #filter>
                                                    <InputText v-model="filters['status'].value" :placeholder="$t('WorkFlowHistory.filterstatus')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <!-- <Column field="role" :header="$t('WorkFlowHistory.role')" sortable  >
                                                <template #filter>
                                                    <InputText v-model="filters['role'].value" :placeholder="$t('WorkFlowHistory.filterrole')" class="small-input"/>
                                                </template>
                                            </Column> -->
                                            <Column field="performedBy" :header="$t('WorkFlowHistory.performedBy')" sortable  >
                                                <template #filter>
                                                    <InputText v-model="filters['performedBy'].value" :placeholder="$t('WorkFlowHistory.filterperformedBy')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="performedon" :header="$t('WorkFlowHistory.performedOn')" sortable  >
                                                <template #filter>
                                                    <InputText v-model="filters['performedon'].value" :placeholder="$t('WorkFlowHistory.filterperformedon')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="decision" :header="$t('WorkFlowHistory.Decision')" sortable  >
                                                <template #filter>
                                                    <InputText v-model="filters['decision'].value" :placeholder="$t('WorkFlowHistory.filterdecision')" class="small-input"/>
                                                </template>
                                            </Column> 
                                            <Column field="comment" :header="$t('WorkFlowHistory.Comment')" sortable  >
                                                <template #filter>
                                                    <InputText v-model="filters['comment'].value" :placeholder="$t('WorkFlowHistory.filtercomment')" class="small-input"/>
                                                </template>
                                            </Column>
                                </DataTable>
                            </div>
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
    useMeta({ title: t('DynamicFlowConfiguration') });

    import { ref,onBeforeMount,onMounted,onUnmounted,computed,watch } from 'vue';
    import DataTable from 'primevue/datatable';
    import Column from 'primevue/column';
    import Toolbar from 'primevue/toolbar';
    import Button from 'primevue/button';
    import InputText from 'primevue/inputtext';
    import Multiselect from '@suadelabs/vue3-multiselect';
    import { FilterMatchMode } from 'primevue/api';
    import { format } from 'date-fns';
    import { useConfirm } from 'primevue/useconfirm';
    import {exportToExcel} from '@/utils/excelUtils.js';
    import 'primeicons/primeicons.css'
    import * as XLSX from 'xlsx';

    const store = useStore();
    const toast = useToast();
    const router = useRouter();
    const confirm = useConfirm();

    const tableData = ref([]);
    const rowsPerPage = ref(100);
    const activeTab = ref('list');
    const dt = ref();
    const isviewOnly = ref(true);

    const filters = ref({
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
        plant: { value: null, matchMode: FilterMatchMode.CONTAINS },
        formno : { value: null, matchMode: FilterMatchMode.CONTAINS },
        status: { value: null, matchMode: FilterMatchMode.CONTAINS },
        role: { value: null, matchMode: FilterMatchMode.CONTAINS },
        performedBy: { value: null, matchMode: FilterMatchMode.CONTAINS },
        performedon: { value: null, matchMode: FilterMatchMode.CONTAINS },
        decision: { value: null, matchMode: FilterMatchMode.CONTAINS },
        comment: { value: null, matchMode: FilterMatchMode.CONTAINS }
    });

    const rowClass = (data) => {
        if (data.delFlag === true && includeDeleted.value) {
            return 'red-background';
        }
            return '';
    };

    const updateRowsPerPage = (event) => {
    const value = parseInt(event.target.value);
    if (value > 0) {
        rowsPerPage.value = value;
    }
    else {
        rowsPerPage.value = 1;
    }
    };

    const customPaginatorTemplate = ref(`
        FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink
        <span class="p-mx-3">Rows per page: </span>
        <InputText v-model="rowsPerPage" @input="updateRowsPerPage" class="p-ml-2" style="width: 50px;" />
        CurrentPageReport
    `);

    const exportXLSX = async () => {
    const ExcelJS = require('exceljs');
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Sheet1');

    const fileName = "WorkFlow History.xlsx";

    if (tableData.value.length === 0) {
        toast.warning(t('No data available'));
        return;
    }

    const getFilterValue = (filter) => (filter.value ?? '').toString();
    const global = getFilterValue(filters.value.global);
    const plant = getFilterValue(filters.value.plant);
    const status = getFilterValue(filters.value.status);
    const formno = getFilterValue(filters.value.formno);
    const performedBy = getFilterValue(filters.value.performedBy);
    const performedon = getFilterValue(filters.value.performedon);
    const decision = getFilterValue(filters.value.decision);
    const comment = getFilterValue(filters.value.comment);
    const role = getFilterValue(filters.value.role);

    // Helper function for filtering
    function includesFilter(dataValue, filterValue) {
        if (!filterValue) return true;
        const lowerDataValue = (dataValue ?? '').toString().toLowerCase();
        const lowerFilterValue = filterValue.toLowerCase();
        return lowerDataValue.includes(lowerFilterValue);
    }

    var filteredData = tableData.value.filter(val => {
        return (
            includesFilter(val.plant, plant) &&
            includesFilter(val.status, status) &&
            includesFilter(val.formno, formno) &&
            includesFilter(val.performedBy, performedBy) &&
            includesFilter(val.performedon, performedon) &&
            includesFilter(val.decision, decision) &&
            includesFilter(val.comment, comment) &&
            includesFilter(val.role, role) &&
            (includesFilter(val.plant, global) ||
            includesFilter(val.status, global) ||
            includesFilter(val.formno, global) ||
            includesFilter(val.performedBy, global) ||
            includesFilter(val.performedon, global) ||
            includesFilter(val.decision, global) ||
            includesFilter(val.comment, global) ||
            includesFilter(val.role, global))
        );
    });

  const rowsToExport = filteredData.slice(0, rowsPerPage.value);

    // Prepare data rows
    const excelRows = [
        ['NO','Plant','FormNo', 'Status', 'Role','PerformedBy','PerformedOn','Decision','Comment'],
        ...rowsToExport.map(row => [
            row['NO'] || '',
            row['plant'] || '',
            row['formno'] || '',
            row['status'] || '',
            row['role'] || '',
            row['performedBy'] || '',
            row['performedon'] || '',
            row['decision'] || '',
            row['comment'] || ''
        ])
    ];
   // Add rows to the worksheet
    excelRows.forEach((row, rowIndex) => {
        const newRow = worksheet.addRow(row);3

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

    const GetWorkFlowHistory = async () => {
        
    const data = {
        plant: store.getters['auth/getUserPlant']
    }

    const result = await store.dispatch('wlh/GetWorkFlowHistory', data);

    if (result != null) {
        tableData.value = result.map((item) => ({
                ID: item.id,
                plant : item.plant,
                status: item.status,
                role: item.role,
                formno: item.formNo,
                performedBy:item.performedBy,
                performedon: item.performedOn
                    ? format(new Date(item.performedOn), 'dd-MM-yyyy HH:mm:ss.SSS')
                    : null,
                decision: item.decision,
                comment: item.comment
            }))
            .map((item, index) => ({
                ...item,
                NO: index + 1 +'.'
            }));
        }
    };

    const GetFormAuthorize = async () => {
        if(store.getters['auth/getUserPlant']){
            const data = {
                plant: store.getters['auth/getUserPlant'],
                userId:store.getters['auth/getUserId'],
                FormId: ['WORKFLOWHISTORY'],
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
        await GetWorkFlowHistory();
    });
</script>
