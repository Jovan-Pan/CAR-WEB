<template>
    <div class="layout-px-spacing">
        <teleport to="#breadcrumb">
            <ul class="navbar-nav flex-row">
                <li>
                    <div class="page-header">
                        <nav class="breadcrumb-one" aria-label="breadcrumb">
                            <ol class="breadcrumb">
                                <li class="breadcrumb-item active" aria-current="page"><span>error Log</span></li>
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
                        <Toolbar class="toolbar-custom">
                            <template #start>
                                <div class="row">
                                    <div class="col-md-4">
                                        <div class="form-group">
                                            <label for="txtFromDate" v-text="$t('issueFeedbckRpt.fromDate')"></label>
                                            <VueDatePicker
                                                id="txtFromDate"
                                                auto-apply
                                                :placeholder="$t('global.selectDate')"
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
                                    </div>
                                    <div class="col-md-4">
                                        <div class="form-group">
                                            <label for="txtToDate" v-text="$t('issueFeedbckRpt.toDate')"></label>
                                            <VueDatePicker
                                                id="txtToDate"
                                                auto-apply
                                                :placeholder="$t('global.selectDate')"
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
                                    </div>
                                    <div class="col-md-4">
                                        <div class="form-group">
                                            <label style="color: transparent;"> - </label>
                                            <button type="button" class="btn btn-primary w-100" @click="getdata" v-text="$t('issueFeedbckRpt.loadData')"></button>
                                        </div>
                                    </div>
                                </div>
                            </template>
                        </Toolbar>
                        <Toolbar class="toolbar-custom">
                            <template #start>
                                <label class="mr-2">Show <input class="form-control form-control-sm " v-model="rowsPerPage" @input="updateRowsPerPage" value="100" style="width:80px; display:unset;" type="number" min="1"> entries</label>
                                <InputText v-model="filters['global'].value" placeholder="Filter All Columns" />
                            </template>
                            <template #end>
                                <Button label="Export" icon="pi pi-file-import" @click="exportXLSX"class="small-button ml-2"   />
                            </template>
                        </Toolbar>
                        <DataTable ref=dt :value="tableData" :filters="filters" filterDisplay="row" paginator :rows="rowsPerPage" 
                                            :paginatorTemplate="customPaginatorTemplate" class="small-input" dataKey="id"
                                            currentPageReportTemplate="Showing {first} to {last} of {totalRecords} entries" 
                                            tableStyle="min-width: 100%" :rowClass="rowClass" >
                                            <Column field="NO" header="NO." sortable style="min-width: 5rem" />
                                            <Column field="Description" header="Description" sortable>
                                                <template #body="slotProps">
                                                    <span @click="showFullDescription(slotProps.data.Description)" class="short-text">
                                                        {{ truncateText(slotProps.data.Description, 50) }}
                                                    </span>
                                                </template>
                                                <template #filter>
                                                    <InputText v-model="filters['Description'].value" placeholder="Filter Description" class="small-input"/>
                                                </template> 
                                            </Column>
                                            <Column field="UserID" header="UserID" sortable >
                                                <template #filter>
                                                    <InputText v-model="filters['UserID'].value" placeholder="Filter User ID" class="small-input"  />
                                                </template> 
                                            </Column>
                                            <Column field="DateOccured" header="DateOccured" sortable>
                                                <template #filter>
                                                    <InputText v-model="filters['DateOccured'].value"  placeholder="Filter Date Occured" class="small-input"/>
                                                </template>
                                            </Column>
                        </DataTable>
                        <Dialog v-model:visible="isDialogVisible" header="Full Description" :modal="true" :closable="false">
                            <template #header>
                                    <div class="dialog-header">
                                        <span>Full Description</span>
                                        <Button icon="pi pi-times" class="p-button-text p-dialog-close" @click="hideDialog" />
                                    </div>
                            </template>
                        <p>{{ fullDescription }}</p>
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

    const { t } = useI18n();
    useMeta({ title: t('errorlog') });

    import { ref,onBeforeMount,onMounted,onUnmounted,computed,watch } from 'vue';
    import DataTable from 'primevue/datatable';
    import Column from 'primevue/column';
    import Toolbar from 'primevue/toolbar';
    import Button from 'primevue/button';
    import InputText from 'primevue/inputtext';
    import { FilterMatchMode } from 'primevue/api';
    import { format } from 'date-fns';
    import { useConfirm } from 'primevue/useconfirm';
    import VueDatePicker from '@vuepic/vue-datepicker';
    import {exportToExcel} from '@/utils/excelUtils.js';

    const store = useStore();
    const toast = useToast();
    const route = useRoute();
    const confirm = useConfirm();

    const tableData = ref([]);
    const rowsPerPage = ref(100);
    const dt = ref();
    const isDialogVisible = ref(false);
    const fullDescription = ref('');
    const selectedFromDate = ref(null);
    const selectedToDate = ref(null);
    const components = {
    VueDatePicker
    };

    const hideDialog = () => {
        isDialogVisible.value=false;
    };

    const filters = ref({
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
        NO: { value: null, matchMode: FilterMatchMode.CONTAINS },
        Description: { value: null, matchMode: FilterMatchMode.CONTAINS },
        UserID: { value: null, matchMode: FilterMatchMode.CONTAINS },
        DateOccured: { value: null, matchMode: FilterMatchMode.CONTAINS },
    });
    
    
    const truncateText = (text, length) => {
        return text.length > length ? text.substring(0, length) + '...' : text;
    };

    const showFullDescription = (description) => {
    fullDescription.value = description;
    isDialogVisible.value = true;
    };

    const exportXLSX = () => {
        debugger
    const fileName = "ErrorLog";

    if (tableData.value.length === 0) {
        toast.warning(t('No data available'));
        return;
    }

    const globalfilter = filters.value.global.value || "";
    const Description = filters.value.Description.value || "";
    const UserID = filters.value.UserID.value || "";
    const DateOccured = filters.value.DateOccured.value || "";

    var filteredData = tableData.value.filter(val => {
        return (
            (!Description || val.Description.includes(Description)) &&
            (!UserID || val.UserID.includes(UserID)) &&
            (!DateOccured || val.DateOccured.includes(DateOccured)) &&
            (!globalfilter || val.globalfilter.includes(globalfilter))
        );
    });

    const headers = [
        { key: 'NO', label: 'NO' },
        { key: 'Description', label: 'Description' },
        { key: 'UserID', label: 'User ID' },
        { key: 'DateOccured', label: 'Date Occured' },
    ];

    const formatDataForExport = (data, headers) => {
        const headerRow = headers.map(header => header.label);
        
        const dataRows = data.map(row => headers.map(header => row[header.key]));

        return [headerRow, ...dataRows];
    };
    const formattedData = formatDataForExport(filteredData, headers);

    exportToExcel(formattedData, fileName);
};


const getUserStatusAuthorize = async () => {
    debugger
    if(store.getters['auth/getUserPlant']){
        const data = {
            plant: store.getters['auth/getUserPlant'],
            Userid: store.getters['auth/getUserId']
        }

        return await store.dispatch('el/getUserStatusAuthorize', data);   
    }
}

    const getFormattedDate = (date) => date ? format(date, 'yyyy-MM-dd') : '';

    const getdata = async () => {
        debugger
        try {
            const usrSttsAuth= await getUserStatusAuthorize();
        if(usrSttsAuth){
          
            const fromDateFormatted = getFormattedDate(selectedFromDate.value);
            const toDateFormatted = getFormattedDate(selectedToDate.value);

            // Prepare the payload
            const data = {
                startdate: fromDateFormatted,
                enddate: toDateFormatted
            };

            const result = await store.dispatch('el/getdata',data);
            
            if (result && Array.isArray(result.content)) {
                tableData.value = result.content.map((item, index) => ({
                    NO: index + 1 + '.',
                    // ID: item.id,
                    Description: item.errDescription,
                    // errType: item.errType,
                    // errSource: item.errSource,
                    // errUrl: item.errUrl,
                    UserID: item.UserID,
                    // addedBy: item.addedBy,
                    DateOccured: item.addedOn
                        ? format(new Date(item.addedOn), 'dd-MM-yyyy HH:mm:ss')
                        : null,
                }));
            }
            } else {
                console.error('Expected an array in result.content but got:', result);
            }
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    onMounted(async () => {
        await getdata();
    });
</script>
