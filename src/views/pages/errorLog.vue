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
                                <label class="mr-2">{{ $t('Masterdata.show') }} <input class="form-control form-control-sm " v-model="rowsPerPage" @input="updateRowsPerPage" value="100" style="width:80px; display:unset;" type="number" min="1"> {{ $t('Masterdata.entries') }}</label>
                                <InputText v-model="filters['global'].value" :placeholder="$t('Masterdata.filterallcolumns')"/>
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
                                            <Column field="NO" :header="$t('errorlog.no')" sortable style="min-width: 5rem" />
                                            <Column field="Description" :header="$t('errorlog.Description')" sortable>
                                                <template #body="slotProps">
                                                    <span @click="showFullDescription(slotProps.data.Description)" class="short-text">
                                                        {{ truncateText(slotProps.data.Description, 50) }}
                                                    </span>
                                                </template>
                                                <template #filter>
                                                    <InputText v-model="filters['Description'].value" :placeholder="$t('errorlog.FilterDescription')" class="small-input"/>
                                                </template> 
                                            </Column>
                                            <Column field="UserID" :header="$t('errorlog.UserID')" sortable >
                                                <template #filter>
                                                    <InputText v-model="filters['UserID'].value" :placeholder="$t('errorlog.FilterUserID')" class="small-input"  />
                                                </template> 
                                            </Column>
                                            <Column field="DateOccured" :header="$t('errorlog.DateOccured')" sortable>
                                                <template #filter>
                                                    <InputText v-model="filters['DateOccured'].value" :placeholder="$t('errorlog.FilterDateOccured')" class="small-input"/>
                                                </template>
                                            </Column>
                        </DataTable>
                        <Dialog v-model:visible="isDialogVisible"  class="medium-dialog" header="Full Description" :modal="true" :closable="false">
                            <template #header>
                                    <div class="dialog-header">
                                        <span>{{ $t('errorlog.FullDescription') }}</span>
                                        <Button icon="pi pi-times" class="p-button-text p-dialog-close" @click="hideDialog" />
                                    </div>
                            </template>
                            <div class="dialog-content">
                                <div class="message-container">
                                    <p>{{ fullDescription }}</p>
                                </div>
                            </div>
                            <div class="dialog-footer">
                                <Button :label="$t('Masterdata.close')" icon="pi pi-times" class="p-button-text p-button-outlined p-button-danger"  @click="hideDialog" />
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
    const router = useRouter();
    const confirm = useConfirm();

    const dateFormat = ref('dd-MM-yyyy');
    const tableData = ref([]);
    const rowsPerPage = ref(100);
    const dt = ref();
    const isDialogVisible = ref(false);
    const fullDescription = ref('');
    const selectedFromDate = ref(null);
    const selectedToDate = ref(null);
    const isviewOnly = ref(true);
    const components = {
    VueDatePicker
    };

    const hideDialog = () => {
        isDialogVisible.value=false;
    };

    const customPaginatorTemplate = ref(`
        FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink 
        <span class="p-mx-3">Rows per page: </span>
        <InputText v-model="rowsPerPage" @input="updateRowsPerPage" class="p-ml-2" style="width: 50px;" />
        CurrentPageReport
    `);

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

    const fileName = "ErrorLog";

    if (tableData.value.length === 0) {
        toast.warning(t('No data available'));
        return;
    }

    const getFilterValue = (filter) => (filter.value ?? '').toString();
    const global = getFilterValue(filters.value.global);
    const Description = getFilterValue(filters.value.Description);
    const UserID = getFilterValue(filters.value.UserID);
    const DateOccured = getFilterValue(filters.value.DateOccured);

    // Helper function for filtering
    function includesFilter(dataValue, filterValue) {
        if (!filterValue) return true;
        const lowerDataValue = (dataValue ?? '').toString().toLowerCase();
        const lowerFilterValue = filterValue.toLowerCase();
        return lowerDataValue.includes(lowerFilterValue);
    }

    var filteredData = tableData.value.filter(val => {
        return (
            includesFilter(val.Description, Description) &&
            includesFilter(val.UserID, UserID) &&
            includesFilter(val.DateOccured, DateOccured) &&
            (includesFilter(val.Description, global) || 
                includesFilter(val.UserID, global) || 
                includesFilter(val.DateOccured, global)
            )
        );
    });

    const headers = [
        { key: 'NO', label: 'NO' },
        { key: 'Description', label: 'Description' },
        { key: 'UserID', label: 'User ID' },
        { key: 'DateOccured', label: 'Date Occured' },
    ];

    const formatDataForExport = (data, headers) => {
        return data.map(rowData => {
            const rowObject = {};
            headers.forEach(header => {
                rowObject[header.label] = rowData[header.key];
            });
            return rowObject;
        });
    };
    const formattedData = formatDataForExport(filteredData, headers);

    exportToExcel(formattedData, fileName);
};

    const getFormattedDate = (date) => date ? format(date, 'yyyy-MM-dd') : '';

    const getdata = async () => {
        try {
          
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
                    UserID: item.addedBy,
                    // addedBy: item.addedBy,
                    DateOccured: item.addedOn
                        ? format(new Date(item.addedOn), 'dd-MM-yyyy HH:mm:ss')
                        : null,
                }));
            } else {
                Toast.error('Expected an array in result.content but got:', result);
            }
        } catch (error) {
            Toast.error('Error fetching data:', error);
        }
    };

    const GetFormAuthorize = async () => {
    if(store.getters['auth/getUserPlant']){
        const data = {
            plant: store.getters['auth/getUserPlant'],
            userId:store.getters['auth/getUserId'],
            FormId: ['errorLog'],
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
        await getdata();
    });
</script>
