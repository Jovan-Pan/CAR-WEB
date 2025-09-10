<template>
    <div class="layout-px-spacing">
        <teleport to="#breadcrumb">
            <ul class="navbar-nav flex-row">
                <li>
                    <div class="page-header">
                        <nav class="breadcrumb-one" aria-label="breadcrumb">
                            <ol class="breadcrumb">
                                <li class="breadcrumb-item active" aria-current="page">
                                    <span>Report > Draft and Upload CAR</span>
                                </li>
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
                        <div class="row align-items-center">
                            <div class="col text-center">
                                <h2 class="fw-bold mb-0" style="font-size: 13pt">
                                    {{ $t('DraftCAR.formTitle') }}
                                </h2>
                            </div>
                        </div>

                        <!-- Tabs Navigation -->
                        <ul class="nav nav-tabs" role="tablist">
                            <li class="nav-item">
                                <button class="nav-link" :class="{ active: activeTab === 'tab1' }" @click="activeTab = 'tab1'">
                                    {{ $t('issueFeedbckRpt.data') }}
                                </button>
                            </li>
                            <li class="nav-item">
                                <button class="nav-link" :class="{ active: activeTab === 'tab2' }" @click="activeTab = 'tab2'">
                                    {{ $t('issueFeedbckRpt.advancefilter') }}
                                </button>
                            </li>
                            <li class="nav-item">
                                <button class="nav-link" :class="{ active: activeTab === 'tab3' }" @click="activeTab = 'tab3'">
                                    {{ $t('menu.menu_Setting') }}
                                </button>
                            </li>
                        </ul>

                        <div class="row row-space-section">
                            <!-- Tabs Content -->
                            <div class="tab-content">
                                <div v-if="activeTab === 'tab1'" class="tab-pane active">
                                    <div class="row row-space-section"></div>
                                    <div class="col-md-12">
                                        <DataTable
                                            dataKey="formNo"
                                            :value="issuFeedbackContent"
                                            showGridlines
                                            stripedRows
                                            style="font-size: 12px"
                                            paginator
                                            :rows="tablerowsPerPage"
                                            :rowsPerPageOptions="tablerowsPerPageOption"
                                            :totalRecords="totalRecords"
                                            paginatorTemplate="RowsPerPageDropdown FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink"
                                            currentPageReportTemplate="{first} to {last} of {totalRecords}"
                                            v-model:expandedRows="expandedRows"
                                            @row-expand="onRowExpand"
                                            @row-collapse="onRowCollapse"
                                            v-model:sortField="sortField"
                                            v-model:sortOrder="sortOrder"
                                            @sort="onSort"
                                            :rowClass="rowClassMethod"
                                            @page="onPage"
                                            lazy="true"
                                            tableStyle="width:100%!important"
                                        >
                                            <template #header>
                                                <div class="col-md-3 mb-3">
                                                    <label for="ddlFormType" v-text="$t('issueFeedbckRpt.formType')"></label>
                                                </div>
                                                <div class="d-flex justify-content-between">
                                                    <div>
                                                        {{ $t('issueFeedbckRpt.show') }}
                                                        <input type="number" class="form-control-sm showentrieInput" id="txtShowentries" v-model="tablerowsPerPage" @change="showentriesChange" />
                                                        {{ $t('issueFeedbckRpt.entries') }}
                                                    </div>
                                                    <div>
                                                        <button @click="openModalImport" class="btn btn-primary btn-sm">{{ $t('Masterdata.upload') }}</button>
                                                        &nbsp;
                                                        <button @click="fetchDataAndExport" class="btn btn-success btn-sm">{{ $t('export_to_excel') }}</button>
                                                    </div>
                                                </div>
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
                                            <Column field="formNo" :header="$t('issueFeedbckRpt.formNo')" :sortable="true"></Column>
                                            <!-- <Column field="status" :header="$t('DraftCAR.status')" :sortable="true"></Column> -->

                                            <Column v-for="col in filteredColumns" :key="col.field" :field="col.field" :header="col.header" :sortable="col.sortable">
                                                <template v-if="col.format" #body="slotProps">
                                                    {{
                                                        slotProps.data[col.field] !== null
                                                            ? col.format === 'formatDate'
                                                                ? formatDate(slotProps.data[col.field])
                                                                : formatDatefull(slotProps.data[col.field])
                                                            : ''
                                                    }}
                                                </template>

                                                <template v-else #body="slotProps">
                                                    {{
                                                        col.header === 'Status Detail'
                                                            ? slotProps.data[col.field] === 'PDA-DECISION'
                                                                ? 'CAR ISSUING'
                                                                : slotProps.data[col.field] === 'PDA-DECISION-APPEAL'
                                                                ? 'DECISION-APPEAL'
                                                                : slotProps.data[col.field]
                                                            : slotProps.data[col.field]
                                                    }}
                                                </template>
                                            </Column>

                                            <Column field="status" :header="$t('issueFeedbckRpt.action')" :frozen="true">
                                                <template #body="slotProps">
                                                    <div class="btn-group d-flex justify-content-between align-items-center gap-2" role="group" aria-label="Basic example">
                                                        <button type="button" class="btn btn-outline-primary btn-sm" @click="onClickAction(slotProps.data.formNo, slotProps.data.formType, 'PREVIEW')">
                                                            <i class="bi bi-eye" style="color: blue"></i>
                                                            {{ $t('issueFeedbckRpt.preview') }}
                                                        </button>
                                                        <button
                                                            type="button"
                                                            class="btn btn-outline-primary btn-sm"
                                                            v-if="isbtnActionAuthorize(slotProps.data, 'DRAFT-SUBMIT')"
                                                            @click="onClickAction(slotProps.data.formNo, slotProps.data.formType, 'DRAFT-SUBMIT')"
                                                        >
                                                            <i class="bi bi-check" style="color: darkgreen"></i>
                                                            {{ $t('DraftCAR.submission') }}
                                                        </button>
                                                    </div>
                                                </template>
                                            </Column>
                                        </DataTable>
                                        <Column field="status" :header="$t('issueFeedbckRpt.formNo')" :sortable="true"> </Column>
                                    </div>
                                </div>
                                <div v-if="activeTab === 'tab2'" class="tab-pane active">
                                    <div class="row row-space-section"></div>
                                    <div class="row">
                                        <div class="col-md-3">
                                            <label for="ddlFormType" v-text="$t('issueFeedbckRpt.formType')"></label>
                                            <Multiselect
                                                id="ddlFormType"
                                                v-model="selectedFormType"
                                                :options="formTypeOption"
                                                :multiple="false"
                                                :close-on-select="true"
                                                :preserve-selection="true"
                                                :noOptionsText="$t('global.nooptions')"
                                                :placeholder="$t('global.selectoptions')"
                                                selectLabel="Select"
                                                deselectLabel="remove"
                                                :showLabels="true"
                                                label="text"
                                                track-by="id"
                                                :allow-clear="true"
                                                class="custom-multiselect"
                                                openDirection="below"
                                                @select="setLastActive('ddlFormType')"
                                                @remove="setLastActive('ddlFormType')"
                                                @close="resetActiveDropdown"
                                            >
                                                <template #noResult>
                                                    {{ $t('global.nomatchingData') }}
                                                </template>
                                            </Multiselect>
                                        </div>
                                        <div class="col-md-3" v-show="!isUserVendor">
                                            <label for="ddldept" v-text="$t('issueFeedbckRpt.dept')"></label>
                                            <Multiselect
                                                id="ddlFormType"
                                                v-model="selectedDept"
                                                :options="deptOption"
                                                :multiple="true"
                                                :close-on-select="true"
                                                :preserve-selection="true"
                                                :noOptionsText="$t('global.nooptions')"
                                                :placeholder="$t('global.selectoptions')"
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
                                                    {{ $t('global.nomatchingData') }}
                                                </template>
                                            </Multiselect>
                                        </div>
                                        <div class="col-md-3">
                                            <label for="ddlProduc" v-text="$t('issueFeedbckRpt.product')"></label>
                                            <Multiselect
                                                id="ddlProduc"
                                                v-model="selectedProduct"
                                                :options="Productoptions"
                                                :multiple="true"
                                                :close-on-select="true"
                                                :preserve-selection="true"
                                                :noOptionsText="$t('global.nooptions')"
                                                :placeholder="$t('global.selectoptions')"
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
                                                    {{ $t('global.nomatchingData') }}
                                                </template>
                                            </Multiselect>
                                        </div>

                                        <div class="col-md-3">
                                            <label for="ddlModel" v-text="$t('issueFeedbckRpt.model')"></label>
                                            <Multiselect
                                                id="ddlModel"
                                                v-model="selectedModel"
                                                :options="Modeloptions"
                                                :multiple="true"
                                                :close-on-select="true"
                                                :preserve-selection="true"
                                                :noOptionsText="$t('global.nooptions')"
                                                :placeholder="$t('global.selectoptions')"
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
                                                    {{ $t('global.nomatchingData') }}
                                                </template>
                                            </Multiselect>
                                        </div>

                                        <div class="col-md-3">
                                            <label for="ddlMatType" v-text="$t('issueFeedbckRpt.materialType')"></label>
                                            <Multiselect
                                                id="ddlMatType"
                                                v-model="selectedMatType"
                                                :options="MatTypeoptions"
                                                :multiple="true"
                                                :close-on-select="true"
                                                :preserve-selection="true"
                                                :noOptionsText="$t('global.nooptions')"
                                                :placeholder="$t('global.selectoptions')"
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
                                                    {{ $t('global.nomatchingData') }}
                                                </template>
                                            </Multiselect>
                                        </div>

                                        <div class="col-md-6">
                                            <label for="txtMatCode" v-text="$t('issueFeedbckRpt.material')"></label>
                                            <div class="custom-multiselect-wrapper">
                                                <Multiselect
                                                    id="ddlMatCode"
                                                    v-model="selectedMatCode"
                                                    :options="MatCodeoptions"
                                                    :multiple="true"
                                                    :close-on-select="true"
                                                    :preserve-selection="true"
                                                    :noOptionsText="$t('global.nooptions')"
                                                    :placeholder="$t('global.selectoptions')"
                                                    selectLabel="Select"
                                                    deselectLabel="remove"
                                                    :showLabels="true"
                                                    openDirection="below"
                                                    label="text"
                                                    track-by="id"
                                                    :allow-clear="true"
                                                    class="custom-multiselect"
                                                    @search-change="onSearchMatChange"
                                                >
                                                    <template #noResult>
                                                        {{ searchTermMatcode.length === 0 ? '' : searchTermMatcode.length < 3 ? 'Please enter Min 3 char' : 'Oops! No Matching Data Found.' }}
                                                    </template>
                                                    <template #noOptions> Please enter Min 3 char </template>
                                                    <template #singleLabel="{ option }">
                                                        {{ option.id }}
                                                    </template>
                                                </Multiselect>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="row">
                                        <div class="col-md-3">
                                            <label for="ddlDateType" v-text="$t('issueFeedbckRpt.dateType')"></label>
                                            <Multiselect
                                                id="ddlDateType"
                                                v-model="selectedDateType"
                                                :options="DateTypeOption"
                                                :multiple="false"
                                                :close-on-select="true"
                                                :preserve-selection="true"
                                                :noOptionsText="$t('global.nooptions')"
                                                :placeholder="$t('global.selectoptions')"
                                                selectLabel="Select"
                                                deselectLabel="remove"
                                                :showLabels="true"
                                                label="text"
                                                track-by="id"
                                                :allow-clear="true"
                                                class="custom-multiselect"
                                            >
                                                <template #noResult>
                                                    {{ $t('global.nomatchingData') }}
                                                </template>
                                            </Multiselect>
                                        </div>
                                        <div class="col-md-3">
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
                                        <div class="col-md-3">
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

                                        <div class="col-md-3 d-flex justify-content-end align-items-end">
                                            <div class="col-md-6" style="padding: 5px">
                                                <button type="button" class="btn btn-warning w-100" @click="ResetData" v-text="$t('issueFeedbckRpt.ResetData')"></button>
                                            </div>
                                            <div class="col-md-6" style="padding: 5px">
                                                <button type="button" class="btn btn-primary w-100" @click="GetData(1)" v-text="$t('issueFeedbckRpt.loadData')"></button>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div v-if="activeTab === 'tab3'" class="tab-pane active">
                                    <div class="row row-space-section"></div>
                                    <div class="row">
                                        <div class="col-md-12" style="padding-top: 10px">
                                            <label for="ddlColToShow" v-text="$t('issueFeedbckRpt.columnToshow')"></label>
                                            <Multiselect
                                                id="ddlColToShow"
                                                v-model="filteredColumns"
                                                :options="columns"
                                                :multiple="true"
                                                :close-on-select="false"
                                                :noOptionsText="$t('global.nooptions')"
                                                placeholder="Select Column To Show options"
                                                selectLabel="Select"
                                                deselectLabel="remove"
                                                :showLabels="true"
                                                label="header"
                                                track-by="field"
                                                :allow-clear="true"
                                                class="custom-multiselect"
                                                openDirection="below"
                                                @update:modelValue="onSelectddlColToShowChange"
                                            >
                                                <template #noResult>
                                                    {{ $t('global.nomatchingData') }}
                                                </template>
                                            </Multiselect>

                                            <draggable v-model="filteredColumns" item-key="field" class="mt-2">
                                                <template #item="{ element, index }">
                                                    <div class="p-2 border mb-1 bg-light">{{ index + 1 }}.{{ element.header }}</div>
                                                </template>
                                            </draggable>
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

    <!-- Modal Import -->
    <div class="modal fade" id="modalImport" tabindex="-10">
        <div class="modal-dialog modal-lg modal-dialog-centered" role="document">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">{{ $t('DraftCAR.UploadData') }}</h5>
                    <button type="button" class="close" data-bs-dismiss="modal" aria-label="Close" style="border: none; background: none; color: red">
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>

                <div class="modal-body">
                    <form ref="dropzoneForm" class="dropzone" id="myDropzone" enctype="multipart/form-data" @submit.prevent="uploadFile">
                        <!-- Dropzone Area -->
                        <div class="dz-default dz-message box__input dropzone" @drop.prevent="handleDrop" @dragover.prevent style="cursor: pointer; text-align: center">
                            <img src="@/assets/images/upload-file.gif" alt="Upload" />
                            <br /><br />
                            <span>{{ $t('DraftCAR.DragNDropUrFileHere') }}</span>
                        </div>

                        <!-- Hidden File Input -->
                        <input type="file" ref="fileInput" @change="fileInputOnChg" hidden accept=".xls,.xlsx" />

                        <!-- Info and Template Button -->
                        <div class="row pt-3">
                            <div class="col-md-9">{{ $t('DraftCAR.AcceptedFileXls') }}</div>
                            <div class="col-md-3 text-end">
                                <button type="button" class="btn btn-primary btn-sm" @click="downloadTemplate"><i class="ni ni-download"></i>&nbsp;{{ $t('Masterdata.downloadtemplate') }}</button>
                            </div>
                        </div>

                        <!-- File Preview -->
                        <div id="previewFiles" class="pt-3" v-if="selectedFile">
                            <div class="d-flex justify-content-between align-items-center">
                                <span>{{ selectedFile.name }}</span>
                                <button type="button" class="btn btn-sm btn-danger" @click="removeFile"><i class="ni ni-fat-remove"></i> {{ $t('DraftCAR.Delete') }}</button>
                            </div>
                        </div>
                        <!-- Upload Button -->
                        <button type="submit" class="btn btn-block btn-success mt-3 w-100" @click="handleFileUpload"><i class="ni ni-upload"></i>&nbsp;{{ $t('DraftCAR.Upload') }}</button>
                    </form>
                </div>
            </div>
        </div>
    </div>

    <Dialog v-model:visible="isInvalidDataDialogVisible" modal class="medium-dialog" :closable="false" :draggable="false">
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
                    <label class="mr-2"
                        >{{ $t('Masterdata.show') }}
                        <input
                            class="form-control form-control-sm"
                            v-model="rowsPerPageInvaliddata"
                            @input="updateRowsPerPageInvalidData"
                            value="10"
                            style="width: 80px; display: unset"
                            type="number"
                            min="1"
                        />
                        {{ $t('Masterdata.entries') }}</label
                    >
                    <InputText v-model="invalidDataFilters['global'].value" :placeholder="$t('Masterdata.filterallcolumns')" />
                </div>
                <div class="col-md-2">
                    <Button :label="$t('Masterdata.export')" icon="pi pi-file-import" @click="exportInvalidDataXLSX" class="small-button-invalid" />
                </div>
            </div>
            <div class="row">
                <div class="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12 nopadding tablediv">
                    <DataTable
                        ref="dtInvalidData"
                        :value="invalidDataTable"
                        v-model:filters="invalidDataFilters"
                        filterDisplay="row"
                        paginator
                        :rows="rowsPerPageInvaliddata"
                        :paginatorTemplate="customPaginatorTemplateInvalidData"
                        class="small-input"
                        dataKey="idf"
                        :currentPageReportTemplate="$t('showing') + ' {first} ' + $t('to') + ' {last} ' + $t('of') + ' {totalRecords} ' + $t('Masterdata.entries')"
                        tableStyle="min-width: 100%"
                        :rowClass="rowClass"
                    >
                        <Column field="Plant" :header="$t('CARCategory.Plant')" sortable>
                            <template #filter>
                                <InputText v-model="invalidDataFilters['Plant'].value" :placeholder="$t('CARCategory.Plant')" class="small-input" />
                            </template>
                        </Column>
                        <Column field="Material Code" :header="$t('DraftCAR.matCode')" sortable>
                            <template #filter>
                                <InputText v-model="invalidDataFilters['Material Code'].value" :placeholder="$t('DraftCAR.matCode')" class="small-input" />
                            </template>
                        </Column>
                        <Column field="UOM" :header="$t('DraftCAR.uom')" sortable>
                            <template #filter>
                                <InputText v-model="invalidDataFilters['UOM'].value" :placeholder="$t('DraftCAR.uom')" class="small-input" />
                            </template>
                        </Column>
                        <Column field="Total Qty" :header="$t('DraftCAR.totalQty')" sortable>
                            <template #filter>
                                <InputText v-model="invalidDataFilters['Total Qty'].value" :placeholder="$t('DraftCAR.totalQty')" class="small-input" />
                            </template>
                        </Column>
                        <Column field="Supplier Dept" :header="$t('DraftCAR.supDept')" sortable>
                            <template #filter>
                                <InputText v-model="invalidDataFilters['Supplier Dept'].value" :placeholder="$t('DraftCAR.supDept')" class="small-input" />
                            </template>
                        </Column>
                        <Column field="Supplier Vendor" :header="$t('DraftCAR.supvend')" sortable>
                            <template #filter>
                                <InputText v-model="invalidDataFilters['Supplier Vendor'].value" :placeholder="$t('DraftCAR.supvend')" class="small-input" />
                            </template>
                        </Column>
                        <Column field="Supplier Name" :header="$t('DraftCAR.supname')" sortable>
                            <template #filter>
                                <InputText v-model="invalidDataFilters['Supplier Name'].value" :placeholder="$t('DraftCAR.supname')" class="small-input" />
                            </template>
                        </Column>
                        <Column field="Inspected Sample" :header="$t('DraftCAR.inspSample')" sortable>
                            <template #filter>
                                <InputText v-model="invalidDataFilters['Inspected Sample'].value" :placeholder="$t('DraftCAR.inspSample')" class="small-input" />
                            </template>
                        </Column>
                        <Column field="Nonconforming" :header="$t('DraftCAR.ncQty')" sortable>
                            <template #filter>
                                <InputText v-model="invalidDataFilters['Nonconforming'].value" :placeholder="$t('DraftCAR.ncQty')" class="small-input" />
                            </template>
                        </Column>
                        <Column field="NC Category" :header="$t('DraftCAR.ncCat')" sortable>
                            <template #filter>
                                <InputText v-model="invalidDataFilters['NC Category'].value" :placeholder="$t('DraftCAR.ncCat')" class="small-input" />
                            </template>
                        </Column>
                        <Column field="Status of finding" :header="$t('DraftCAR.statusOfFinding')" sortable>
                            <template #filter>
                                <InputText v-model="invalidDataFilters['Status of finding'].value" :placeholder="$t('DraftCAR.statusOfFinding')" class="small-input" />
                            </template>
                        </Column>
                        <Column field="Affected Cavity" :header="$t('DraftCAR.affectedCavity')" sortable>
                            <template #filter>
                                <InputText v-model="invalidDataFilters['Affected Cavity'].value" :placeholder="$t('DraftCAR.statusOfFinding')" class="small-input" />
                            </template>
                        </Column>

                        <Column field="Issue Remark" :header="$t('Masterdata.IssueRemark')" sortable>
                            <template #filter>
                                <InputText v-model="invalidDataFilters['Issue Remark'].value" :placeholder="$t('Masterdata.filterIssueRemark')" class="small-input" />
                            </template>
                        </Column>
                    </DataTable>
                </div>
            </div>
        </div>
        <div class="dialog-footer-invalid">
            <Button :label="$t('Masterdata.close')" icon="pi pi-times" class="p-button-text p-button-outlined p-button-danger" @click="hideInvalidDataDialog" />
        </div>
    </Dialog>

    <!-- Modal Import Preview -->
    <!-- <div class="modal fade" tabindex="-1" id="modalImportPreview">
        <div class="modal-dialog modal-dialog-centered modal-xl" role="document">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 id="ImportPreviewModalTitle" class="modal-title">{{ $t('ImportPreview') }}</h5>
                    <a href="#" class="close" data-dismiss="modal" aria-label="Close">
                        <em class="icon ni ni-cross"></em>
                    </a>
                </div>
                <div class="modal-body">
                    <div class="row">
                        <div class="col-sm-12 col-md-6"></div>
                        <div class="col-sm-12 col-md-6" style="text-align: right">
                            <div id="tblImportPreview_filter_custom" class="dataTables_filter" style="text-align: right; display: inline-block; white-space: nowrap">
                                <label style="text-align: left">{{ $t('search') }}:<input type="search" class="form-control form-control-sm" placeholder="" /></label>
                            </div>
                        </div>
                    </div>
                    <div class="row">
                        <div class="table-responsive">
                            <DataTable
                                dataKey="formNo"
                                :value="issuFeedbackContent"
                                showGridlines
                                stripedRows
                                style="font-size: 12px"
                                paginator
                                :rows="tablerowsPerPage"
                                :rowsPerPageOptions="tablerowsPerPageOption"
                                :totalRecords="totalRecords"
                                paginatorTemplate="RowsPerPageDropdown FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink"
                                currentPageReportTemplate="{first} to {last} of {totalRecords}"
                                v-model:expandedRows="expandedRows"
                                @row-expand="onRowExpand"
                                @row-collapse="onRowCollapse"
                                v-model:sortField="sortField"
                                v-model:sortOrder="sortOrder"
                                @sort="onSort"
                                :rowClass="rowClassMethod"
                                @page="onPage"
                                lazy="true"
                                tableStyle="width:100%!important"
                            >
                                <Column :header="$t('DraftCAR.status')"></Column>
                                <Column field="formType" :header="$t('DraftCAR.status')" :sortable="true"></Column>
                                <Column field="plant" :header="$t('issueFeedbckRpt.plant')" :sortable="true"></Column>
                                <Column field="matCode" :header="$t('DraftCAR.matCode')" :sortable="true"></Column>
                                <Column field="matName" :header="$t('DraftCAR.matName')" :sortable="true"></Column>
                                <Column field="uom" :header="$t('DraftCAR.uom')" :sortable="true"></Column>
                                <Column field="totalQty" :header="$t('DraftCAR.totalQty')" :sortable="true"></Column>
                                <Column field="supDept" :header="$t('DraftCAR.supDept')" :sortable="true"></Column>
                                <Column field="supvend" :header="$t('DraftCAR.supvend')" :sortable="true"></Column>
                                <Column field="supname" :header="$t('DraftCAR.supname')" :sortable="true"></Column>
                                <Column field="inspSample" :header="$t('DraftCAR.inspSample')" :sortable="true"></Column>
                                <Column field="ncQty" :header="$t('DraftCAR.ncQty')" :sortable="true"></Column>
                                <Column field="ncCat" :header="$t('DraftCAR.ncCat')" :sortable="true"></Column>
                                <Column field="statusOfFinding" :header="$t('DraftCAR.statusOfFinding')" :sortable="true"></Column>
                                <Column field="affectedCavity" :header="$t('DraftCAR.affectedCavity')" :sortable="true"></Column>
                            </DataTable>
                        </div>
                    </div>
                    <br />
                    <div class="pt-3 text-right">
                        <p class="text-danger" id="lblInvalid">Some data are invalid, please fix the data and try to reupload.</p>
                        <button class="btn btn-success" id="btnSaveImport" disabled @click="ImportDataToDatabase()">Import</button>
                    </div>
                </div>
            </div>
        </div>
    </div> -->
    <!-- End Modal Import Preview -->
</template>

<style scoped>
    .row-space-section,
    .tab-content,
    .tab-pane,
    .col-md-12 {
        width: 100%;
    }

    .p-datatable-table {
        width: 100% !important;
    }

    /* modal style  */
    .modal-header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        padding: 1rem 1.25rem;
        border-bottom: 1px solid #dbdfea;
        border-top-left-radius: 4px;
        border-top-right-radius: 4px;
    }
    .modal-title {
        margin-bottom: 0;
        line-height: 1.5;
    }
    .modal-header .close {
        padding: 1rem 1.25rem;
        margin: -1rem -1.25rem -1rem auto;
    }
    .close {
        float: right;
        font-size: 1.5rem;
        font-weight: 700;
        line-height: 1;
        color: #000;
        text-shadow: 0 1px 0 #fff;
        opacity: 0.5;
    }
</style>

<script setup>
    import { useMeta } from '@/utils/use-meta';

    import { useI18n } from 'vue-i18n';
    const { t } = useI18n();

    useMeta({ title: t('IssueSubmission') });

    import { ref, onBeforeMount, onMounted, onUnmounted, computed, watch } from 'vue';
    import { useToast } from 'vue-toastification';

    import { useRouter } from 'vue-router'; // Correct import
    import { useStore } from 'vuex';
    import { debounce } from 'lodash';
    import moment from 'moment';
    import VueDatePicker from '@vuepic/vue-datepicker';
    import '@vuepic/vue-datepicker/dist/main.css';
    import Multiselect from '@suadelabs/vue3-multiselect';
    import draggable from 'vuedraggable';
    import '@suadelabs/vue3-multiselect/dist/vue3-multiselect.css';
    import Column from 'primevue/column';

    import * as XLSX from 'xlsx';

    import DataTable from 'primevue/datatable';
    import Button from 'primevue/button';
    import InputText from 'primevue/inputtext';
    import 'primeicons/primeicons.css';
    import { FilterMatchMode } from 'primevue/api';

    const store = useStore();
    const toast = useToast();
    const router = useRouter();

    const isDarkMode = computed(() => store.getters['isDarkMode']);
    const ReportParam = computed(() => store.getters.paramStatus);
    const activeTab = ref('tab2');
    const isviewOnly = ref(true);
    const isSpAdmin = ref(false);
    const setDefDataShow = ref(0);

    const ListData = ref([]);
    const tablerowsPerPage = ref(5);
    const tablerowsPerPageOption = ref([5]);
    const expandedRows = ref([]);
    const totalRecords = ref(0);
    const sortField = ref('FormNo');
    const sortOrder = ref(-1);

    const fileInput = ref(null);
    const file = ref(null);

    const selectedFormType = ref(null);
    const lastActiveDropdown = ref(null);

    const issuFeedbackContent = ref([]);
    const onRowExpand = (event) => {
        // console.log('Row expanded', event.data);
    };
    const onRowCollapse = (event) => {
        // console.log('Row collapsed', event.data);
    };

    const showentriesChange = async () => {
        tablerowsPerPageOption.value = [tablerowsPerPage];
        GetData(1);
    };

    const currentPage = ref(1);
    const onPage = (event) => {
        const newPageNumber = event.page + 1; // Convert to 1-based page number for backend
        currentPage.value = newPageNumber;
        GetData(newPageNumber);
    };

    onBeforeMount(async () => {
        try {
            //prevent calling api for menu before login
            if (!store.getters['auth/isLoggedIn']) return;
            await GetFormAuthorize();
            await GetisSpAdmin();
        } catch (e) {
            toast.error(e.message);
        }
    });
    onMounted(async () => {
        if (store.getters['auth/getUserPlant']) {
            await IsvendorAllowAllDataToAcc();
            await pageinit();
            await getDefToShow();
            await loadFormData();
            await DropzoneInit();
        }
    });

    onUnmounted(() => {});

    //Dropzone
    const selectedFile = ref(null);
    const dropzoneForm = ref(null);
    const DropzoneInit = async () => {
        const dropzoneElement = dropzoneForm.value?.querySelector('.dropzone');
        if (dropzoneElement) {
            dropzoneElement.addEventListener('drop', handleDrop);
            dropzoneElement.addEventListener('dragover', (e) => e.preventDefault());
            dropzoneElement.addEventListener('click', triggerFileInput);
        }

        if (fileInput.value) {
            fileInput.value.addEventListener('change', handleFileChange);
        }
    };

    const triggerFileInput = () => {
        fileInput.value?.click();
    };

    const removeFile = () => {
        selectedFile.value = null;
        if (fileInput.value) {
            fileInput.value.value = null; // Reset input file
        }
    };

    const fileInputOnChg = (event) => {
        file.value = event.target.files[0];
    };

    const handleFileChange = async (event) => {
        file.value = event.target.files[0];
        await validateFile(file.value);
    };

    const handleDrop = async (event) => {
        file.value = event.dataTransfer.files[0];
        await validateFile(file.value);
    };

    const validateFile = async (_file) => {
        if (file && /\.(xls|xlsx)$/i.test(file.value.name)) {
            selectedFile.value = file.value;
        } else {
            toast.error('Please upload .xls or .xlsx files only.');
            selectedFile.value = null;
            file.value = null;
        }
    };

    const downloadTemplate = async () => {
        const response = await store.dispatch('DraftCAR/Template');
        if (response && response.success) {
            toast.success('Template saved successfully');
        }
    };
    // End dropzone
    const invalidDataTable = ref([]);
    const dataValidCount = ref(0);
    const dataInvalidCount = ref(0);
    const rowsPerPageInvaliddata = ref(10);
    const isInvalidDataDialogVisible = ref(false);
    const isModalImportDialogVisible = ref(false);

    const isUserVendor = computed(() => {
        if (store.getters['auth/getUserDept'] === 'VEND') {
            return true;
        } else {
            return false;
        }
    });
    const vendorAllowAllDataToAcc = ref(false);
    const IsvendorAllowAllDataToAcc = async () => {
        if (store.getters['auth/getUserPlant']) {
            const data = {
                Userid: store.getters['auth/getUserId'],
            };

            const result = await store.dispatch('ifbr/AllowAllDataToAcc', data);
            if (result != null) {
                vendorAllowAllDataToAcc.value = result.content;
            }
        }
    };

    const pageinit = async () => {
        const usrSttsAuth = await getUserStatusAuthorize();
        if (usrSttsAuth) {
            if (usrSttsAuth.includes('ACTION-ISSUED')) {
                usrSttsAuth.push('ISSUED-REJECTED (WA)');
            }
            if (usrSttsAuth.includes('SUBMITED')) {
                usrSttsAuth.push('SUBMITED-REJECT');
                usrSttsAuth.push('SUBMITED-APPEAL');
            }
            if (usrSttsAuth.includes('PDA-DECISION')) {
                usrSttsAuth.push('PDA-DECISION-APPEAL');
            }
            if (usrSttsAuth.includes('ISSUED')) {
                usrSttsAuth.push('ISSUED-APPEAL');
            }
            UserStatusAuth.value = usrSttsAuth;
        }

        if (store.getters['auth/getUserDept'] !== 'VEND') {
            await GetSystemDeptVsUser();
            await getProductAuth();
            await GetDeptListFilter();
            await getProcGrp();
            await getProduct();
            await getModel();
            await getMatType();
            await getVendor();
        } else if (vendorAllowAllDataToAcc.value) {
            if (store.getters['auth/getUserDept'] == 'VEND') {
                await GetSystemDeptVsUser();
                await getProductAuth();
                await GetDeptListFilter();
                await getProcGrp();
                await getProduct();
                await getModel();
                await getMatType();
                await getVendor();
            }
        } else {
            productAuthList.value.push('ALL');
            SuppOrDeptoptions.value.push('VEND');

            const vendorId = store.getters['auth/getVendorcode'];
            const vendordesc = store.getters['auth/getVendorname'];
            const vendorOpt = Vendoroptions.value?.find((option) => option.id === vendorId);
            if (!vendorOpt) {
                const newvendorOpt = { id: vendorId, text: `${vendorId + ` - ` + vendordesc}`, vendDesc: `${vendordesc}` };
                Vendoroptions.value.push(newvendorOpt);
                selectedVendor.value = [newvendorOpt];
            } else {
                selectedVendor.value = vendorOpt;
            }
            await getProcGrp();
            await getModel();
            await getMatType();
        }

        await initializeFormTypeDropdownOptions();

        DateTypeOption.value = [
            { id: 'DetectionDate', text: t('issueFeedbckRpt.detectionDate') },
            { id: 'EffectiveDate', text: t('issueFeedbckRpt.effectivedate') },
            { id: 'IssueDate', text: t('issueFeedbckRpt.issueDate') },
            { id: 'IssueUpdatedDate', text: t('issuesubmission.acknowledgeApprOn') },
            { id: 'ReceiveAprovalDate', text: t('issuesubmission.actionApprovedOn') },
            { id: 'PDAReviewDate', text: t('issuesubmission.approveDate') },
        ];
        selectedDateType.value = { id: 'DetectionDate', text: t('issueFeedbckRpt.detectionDate') };
        await getDefToShow();

        const DefDataShow = await getGlobalsetting('DefDataShow');
        if (DefDataShow != null) {
            setDefDataShow.value = DefDataShow[0].settingValue;
            const todaydt = new Date();
            todaydt.setMonth(todaydt.getMonth() - setDefDataShow.value);
            selectedFromDate.value = todaydt;

            selectedToDate.value = new Date();
        }

        if (ReportParam.value) {
            const sttsID = ReportParam.value?.paramStatus;
            const formTypeID = ReportParam.value?.formType;
            if (sttsID) {
                if (sttsID === 'SUBMITED' || sttsID === 'SUBMITED-REJECT' || sttsID === 'SUBMITED-APPEAL' || sttsID === 'RE-SUBMIT' || sttsID === 'DRAFT-SUBMIT') {
                    const opt = statusOption.value.filter(
                        (option) =>
                            option.id === 'SUBMITED' ||
                            option.id === 'SUBMITED-REJECT' ||
                            option.id === 'SUBMITED-APPEAL' ||
                            option.id === 'RE-SUBMIT' ||
                            option.id === 'RE-SUBMIT-APPEAL' ||
                            option.id === 'DRAFT-SUBMIT'
                    );
                    selectedStatus.value = opt;
                } else if (['OPEN', 'OPEN-REJECT', 'OPEN-APPEAL'].includes(sttsID)) {
                    const opt = statusOption.value.filter((option) => option.id === 'OPEN' || option.id === 'OPEN-REJECT' || option.id === 'OPEN-APPEAL');
                    selectedStatus.value = opt;
                } else if (['PDA-DECISION', 'PDA-DECISION-APPEAL'].includes(sttsID)) {
                    const opt = statusOption.value.filter((option) => option.id === 'PDA-DECISION' || option.id === 'PDA-DECISION-APPEAL');
                    selectedStatus.value = opt;
                } else if (['ISSUED', 'ISSUED-REJECT', 'ISSUED-APPEAL'].includes(sttsID)) {
                    const opt = statusOption.value.filter((option) => option.id === 'ISSUED' || option.id === 'ISSUED-REJECT' || option.id === 'ISSUED-APPEAL');
                    selectedStatus.value = opt;
                } else {
                    const opt = statusOption.value.find((option) => option.id === sttsID);
                    selectedStatus.value = [opt];
                }

                if (['SUBMITED', 'SUBMITED-REJECT', 'RE-SUBMIT', 'OPEN', 'OPEN-REJECT', 'OPEN-APPEAL', 'PDA-DECISION', 'PDA-DECISION-APPEAL', 'ISSUED', 'ISSUED-REJECT'].includes(sttsID)) {
                    const mainsttsopt = mainstatusOption.value.filter((option) => option.id === 'CAR RAISE');
                    selectedmainStatus.value = mainsttsopt;
                } else if (['ACTION-ISSUED', 'ANALYZE'].includes(sttsID)) {
                    const mainsttsopt = mainstatusOption.value.filter((option) => option.id === 'OPEN');
                    selectedmainStatus.value = mainsttsopt;
                } else if (['REVIEW'].includes(sttsID)) {
                    const mainsttsopt = mainstatusOption.value.filter((option) => option.id === 'PENDING APPROVAL');
                    selectedmainStatus.value = mainsttsopt;
                } else if (['COMPLETE', 'NOT EFFECTIVE'].includes(sttsID)) {
                    const mainsttsopt = mainstatusOption.value.filter((option) => option.id === 'CLOSED');
                    selectedmainStatus.value = mainsttsopt;
                }

                // add param Form Type before get data
                if (formTypeID) {
                    const _formType = formTypeOption.value.filter((option) => option.id === formTypeID);
                    selectedFormType.value = _formType;
                }

                await GetData(1);
                store.dispatch('sendParamDashboardToReport', { paramStatus: null });
            }
        }
    };

    const UserStatusAuth = ref([]);
    const getUserStatusAuthorize = async () => {
        if (store.getters['auth/getUserPlant']) {
            const data = {
                plant: store.getters['auth/getUserPlant'],
                Userid: store.getters['auth/getUserId'],
            };
            return await store.dispatch('ism/getUserStatusAuthorize', data);
        }
    };

    const isbtnActionAuthorize = (data, useraction) => {
        if (data.formType !== 'NCR' && data.formType !== 'QFR' && data.formType !== 'PNR' && data.formType !== 'CAR') {
            const userid = store.getters['auth/getUserId'];
            if (!data.emailRecipientsList.some((recipient) => recipient.useID === userid && recipient.userLevel === 'MailToCC')) {
                if (isviewOnly.value === false && data.status === 'DRAFT-SUBMIT' && UserStatusAuth.value.includes('SUBMITED') && useraction === 'DRAFT-SUBMIT' && data.issueBy === userid) {
                    return true;
                } else if (isviewOnly.value === false && data.status === 'SUBMITED-REJECT' && UserStatusAuth.value.includes('NEW') && useraction === 'EDIT') {
                    return true;
                } else if (
                    isviewOnly.value === false &&
                    data.status === 'SUBMITED-APPEAL' &&
                    UserStatusAuth.value.includes('NEW') &&
                    useraction === 'EDIT' &&
                    data.issueBy === userid &&
                    data.formType !== 'NCR'
                ) {
                    return true;
                } else if (
                    isviewOnly.value === false &&
                    ['SUBMITED', 'RE-SUBMIT', 'RE-SUBMIT-APPEAL'].includes(data.status) &&
                    UserStatusAuth.value.includes('SUBMITED') &&
                    useraction === 'ACKNOWLEDGE'
                ) {
                    return true;
                } else if (isviewOnly.value === false && ['OPEN', 'OPEN-REJECT', 'OPEN-APPEAL'].includes(data.status) && UserStatusAuth.value.includes('OPEN') && useraction === 'PDA-DECISION') {
                    return true;
                } else if (isviewOnly.value === false && ['PDA-DECISION', 'PDA-DECISION-APPEAL'].includes(data.status) && UserStatusAuth.value.includes(data.status) && useraction === 'PDA-APPROVAL') {
                    return true;
                } else if (
                    isviewOnly.value === false &&
                    ['ISSUED', 'ISSUED-REJECT', 'ISSUED-APPEAL'].includes(data.status) &&
                    UserStatusAuth.value.includes('ISSUED') &&
                    useraction === 'RECEIVER-ACT' &&
                    data.emailRecipientsList.some((recipient) => recipient.useID === userid && ['IssueUser', 'IssueUserVendor'].includes(recipient.userLevel)) &&
                    data.formType !== 'NCR'
                ) {
                    return true;
                } else if (
                    isviewOnly.value === false &&
                    (data.status === 'ISSUED-REJECTED (WA)' || data.status === 'ACTION-ISSUED') &&
                    UserStatusAuth.value.includes(data.status) &&
                    useraction === 'RECEIVER-APPROVAL' &&
                    data.emailRecipientsList.some((recipient) => recipient.useID === userid && recipient.userLevel === 'PIC')
                ) {
                    return true;
                } else if (
                    isviewOnly.value === false &&
                    data.status === 'ANALYZE' &&
                    UserStatusAuth.value.includes(data.status) &&
                    useraction === 'PDA-REVIEW' &&
                    data.issueBy === userid &&
                    data.formType !== 'NCR'
                ) {
                    return true;
                } else if (
                    isviewOnly.value === false &&
                    data.status === 'REVIEW' &&
                    UserStatusAuth.value.includes(data.status) &&
                    useraction === 'REVIEWER-ACTION' &&
                    data.emailRecipientsList.some((recipient) => recipient.useID === userid && recipient.userLevel === 'Approval') &&
                    data.formType !== 'NCR'
                ) {
                    return true;
                } else if (isviewOnly.value === false && isSpAdmin.value === true && useraction === 'ADMIN-EDIT') {
                    return true;
                } else {
                    return false;
                }
            } else {
                return false;
            }
        } else {
            if (isviewOnly.value === false && data.status === 'DRAFT-SUBMIT' && UserStatusAuth.value.includes('SUBMITED') && useraction === 'DRAFT-SUBMIT') {
                return true;
            } else if (isviewOnly.value === false && data.status === 'SUBMITED-REJECT' && UserStatusAuth.value.includes('NEW') && useraction === 'EDIT') {
                return true;
            } else if (isviewOnly.value === false && data.status === 'SUBMITED-APPEAL' && UserStatusAuth.value.includes('NEW') && useraction === 'EDIT') {
                return true;
            } else if (isviewOnly.value === false && ['SUBMITED', 'RE-SUBMIT', 'RE-SUBMIT-APPEAL'].includes(data.status) && UserStatusAuth.value.includes('SUBMITED') && useraction === 'ACKNOWLEDGE') {
                return true;
            } else if (isviewOnly.value === false && ['OPEN', 'OPEN-REJECT', 'OPEN-APPEAL'].includes(data.status) && UserStatusAuth.value.includes('OPEN') && useraction === 'PDA-DECISION') {
                return true;
            } else if (isviewOnly.value === false && ['PDA-DECISION', 'PDA-DECISION-APPEAL'].includes(data.status) && UserStatusAuth.value.includes(data.status) && useraction === 'PDA-APPROVAL') {
                return true;
            } else if (isviewOnly.value === false && ['ISSUED', 'ISSUED-REJECT', 'ISSUED-APPEAL'].includes(data.status) && UserStatusAuth.value.includes('ISSUED') && useraction === 'RECEIVER-ACT') {
                return true;
            } else if (
                isviewOnly.value === false &&
                (data.status === 'ISSUED-REJECTED (WA)' || data.status === 'ACTION-ISSUED') &&
                UserStatusAuth.value.includes(data.status) &&
                useraction === 'RECEIVER-APPROVAL'
            ) {
                return true;
            } else if (isviewOnly.value === false && data.status === 'ANALYZE' && UserStatusAuth.value.includes(data.status) && useraction === 'PDA-REVIEW') {
                return true;
            } else if (isviewOnly.value === false && data.status === 'REVIEW' && UserStatusAuth.value.includes(data.status) && useraction === 'REVIEWER-ACTION') {
                return true;
            } else if (isviewOnly.value === false && isSpAdmin.value === true && useraction === 'ADMIN-EDIT') {
                return true;
            } else {
                return false;
            }
        }
    };

    const onClicEditSpAdmin = async (formNumber, useraction) => {
        selectedFormNo.value = formNumber;
        const jsonArray = issuFeedbackContent.value.filter((item) => item.formNo === formNumber);
        if (jsonArray) {
            const sttsFnd = jsonArray[0].statusOfFinding;
            if (sttsFnd) {
                const cartype = StatusOfFindingoptions.value.find((option) => option.id === sttsFnd);
                if (!cartype) {
                    const opt = { id: sttsFnd, text: `${sttsFnd}` };
                    StatusOfFindingoptions.value.push(opt);
                    selectedStatusOfFinding.value = opt;
                } else {
                    selectedStatusOfFinding.value = cartype;
                }
            }
        }
        modalEdit.value.show();
    };
    const onClickAction = async (formNumber, formType, useraction) => {
        store.dispatch('updateIssueData', { FormNumber: formNumber, userAction: useraction });
        if (formType == 'NCR' || formType == 'QFR' || formType == 'PNR' || formType == 'CAR') {
            router.push({ name: 'issueSubmission' });
        } else {
            router.push({ name: 'DynamicNewForm' });
        }
    };

    const formatDate = (date) => {
        return moment(date).format('DD-MM-YYYY'); // Customize the format as needed
    };

    const formatDatefull = (date) => {
        return moment(date).format('DD-MM-YYYY HH:mm:ss'); // Customize the format as needed
    };

    const columns = computed(() => [
        { field: 'plant', header: t('issueFeedbckRpt.plant'), sortable: true },
        //{ field: 'formType', header: t('issueFeedbckRpt.formType'), sortable: true },
        //{ field: 'formNo', header: t('issueFeedbckRpt.formNo'), sortable: true },
        { field: 'mainStatus', header: t('issueFeedbckRpt.mainstatus'), sortable: true },
        { field: 'status', header: t('issueFeedbckRpt.status'), sortable: true },
        { field: 'detectionDate', header: t('issueFeedbckRpt.detectionDate'), format: 'formatDate', sortable: true },
        { field: 'statusOfFinding', header: t('issueFeedbckRpt.statusOfFinding'), sortable: true },
        { field: 'product', header: t('issueFeedbckRpt.product'), sortable: true },
        { field: 'model', header: t('issueFeedbckRpt.model'), sortable: true },
        { field: 'materialType', header: t('issueFeedbckRpt.materialType'), sortable: true },
        { field: 'materialCode', header: t('issueFeedbckRpt.materialCode'), sortable: true },
        { field: 'materialDesc', header: t('issueFeedbckRpt.materialDesc'), sortable: true },
        { field: 'ncQty', header: t('issueFeedbckRpt.ncQty'), sortable: true },
        { field: 'samplingCheck', header: t('issueFeedbckRpt.samplingCheck'), sortable: true },
        { field: 'ncRatio', header: t('issueFeedbckRpt.ncRatio'), sortable: true },
        { field: 'dept', header: t('issueFeedbckRpt.dept'), sortable: true },
        { field: 'vendorCode', header: t('issueFeedbckRpt.vendorCode'), sortable: true },
        { field: 'vendorDesc', header: t('issueFeedbckRpt.vendorDesc'), sortable: true },
        { field: 'tttlQty', header: t('issueFeedbckRpt.tttlQty'), sortable: true },
        { field: 'tttlQtyUOM', header: t('issueFeedbckRpt.tttlQtyUOM'), sortable: true },
        { field: 'affectedCavity', header: t('issueFeedbckRpt.affectedCavity'), sortable: true },
        { field: 'issueType', header: t('issuesubmission.QFRStatus'), sortable: true },
        { field: 'ncCategory', header: t('issueFeedbckRpt.nCCategory'), sortable: true },
        { field: 'ncReason', header: t('issueFeedbckRpt.nCReason'), sortable: true },
        { field: 'ncDescription', header: t('issueFeedbckRpt.nCDescription'), sortable: true },
        { field: 'issueBy', header: t('issueFeedbckRpt.issueBy'), sortable: true },
        { field: 'issueByName', header: t('issueFeedbckRpt.issueByName'), sortable: true },
        { field: 'issueDate', header: t('issueFeedbckRpt.issueDate'), format: 'formatDatefull', sortable: true },
        { field: 'issueByComment', header: t('issueFeedbckRpt.issueByComment'), sortable: true },
        { field: 'issueUpdatedBy', header: t('issueFeedbckRpt.issueUpdatedBy'), sortable: true },
        { field: 'issueUpdatedByName', header: t('issueFeedbckRpt.issueUpdatedByName'), sortable: true },
        { field: 'issueUpdatedDate', header: t('issueFeedbckRpt.issueUpdatedDate'), format: 'formatDatefull', sortable: true },
        { field: 'acknowledgeBy', header: t('issueFeedbckRpt.acknowledgeBy'), sortable: true },
        { field: 'acknowledgeByname', header: t('issueFeedbckRpt.acknowledgeByname'), sortable: true },
        { field: 'acknowledgeByDate', header: t('issueFeedbckRpt.acknowledgeByDate'), format: 'formatDatefull', sortable: true },
        { field: 'acknowledgeByComment', header: t('issueFeedbckRpt.acknowledgeByComment'), sortable: true },
        { field: 'pdaActionBy', header: t('issueFeedbckRpt.pDAActionBy'), sortable: true },
        { field: 'pdaActionByName', header: t('issueFeedbckRpt.pDAActionByName'), sortable: true },
        { field: 'pdaActionDate', header: t('issueFeedbckRpt.pDAActionDate'), format: 'formatDatefull', sortable: true },
        { field: 'pdaActionImmAct', header: t('issueFeedbckRpt.pDAActionImmAct'), sortable: true },
        { field: 'pdaActionComment', header: t('issueFeedbckRpt.pDAActionComment'), sortable: true },
        { field: 'pdaActionUpdatedBy', header: t('issueFeedbckRpt.pDAActionUpdatedBy'), sortable: true },
        { field: 'pdaActionUpdatedByName', header: t('issueFeedbckRpt.pDAActionUpdatedByName'), sortable: true },
        { field: 'pdaActionUpdatedDate', header: t('issueFeedbckRpt.pDAActionUpdatedDate'), format: 'formatDatefull', sortable: true },
        { field: 'pdaAprovalBy', header: t('issueFeedbckRpt.pDAAprovalBy'), sortable: true },
        { field: 'pdaAprovalByName', header: t('issueFeedbckRpt.pDAAprovalByName'), sortable: true },
        { field: 'pdaAprovalDate', header: t('issueFeedbckRpt.pDAAprovalDate'), format: 'formatDatefull', sortable: true },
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
        { field: 'pdaReviewBy', header: t('issueFeedbckRpt.pDAReviewBy'), sortable: true },
        { field: 'pdaReviewByName', header: t('issueFeedbckRpt.pDAReviewByName'), sortable: true },
        { field: 'pdaReviewDate', header: t('issueFeedbckRpt.pDAReviewDate'), format: 'formatDatefull', sortable: true },
        { field: 'pdaReviewComment', header: t('issueFeedbckRpt.pDAReviewComment'), sortable: true },
        { field: 'reviewBy', header: t('issueFeedbckRpt.reviewBy'), sortable: true },
        { field: 'reviewByName', header: t('issueFeedbckRpt.reviewByName'), sortable: true },
        { field: 'reviewMethod', header: t('issueFeedbckRpt.reviewMethod'), sortable: true },
    ]);

    const selectedColumns = computed(() => {
        return columns.value.map((col) => col.field);
    });
    const filteredColumns = ref([]);
    const onSelectddlColToShowChange = computed(() => {
        const colmselectd = JSON.stringify(filteredColumns.value);
        localStorage.setItem('ColToShow', colmselectd);
    });

    watch(
        filteredColumns,
        (newVal) => {
            localStorage.setItem('ColToShow', JSON.stringify(newVal));
        },
        { deep: true }
    );

    watch(selectedFormType, (newValue, oldValue) => {
        if (lastActiveDropdown.value === 'ddlFormTypeData') {
            GetData(1);
        } else {
        }
        deep: true;
    });

    watch(tablerowsPerPageOption.value, (newValue, oldValue) => {
        showentriesChange();
        deep: true;
    });

    const getDefToShow = async () => {
        const storedColumns = JSON.parse(localStorage.getItem('ColToShow'));
        if (storedColumns != null) {
            filteredColumns.value = storedColumns;
        } else {
            const defaultColumns = [
                { field: 'dept', header: t('issueFeedbckRpt.dept'), sortable: true },
                { field: 'vendorDesc', header: t('issueFeedbckRpt.vendorDesc'), sortable: true },
                { field: 'materialDesc', header: t('issueFeedbckRpt.materialDesc'), sortable: true },
                { field: 'ncDescription', header: t('issueFeedbckRpt.nCDescription'), sortable: true },
                { field: 'tttlQty', header: t('issueFeedbckRpt.tttlQty'), sortable: true },
                { field: 'ncQty', header: t('issueFeedbckRpt.ncQty'), sortable: true },
                { field: 'samplingCheck', header: t('issueFeedbckRpt.samplingCheck'), sortable: true },
                { field: 'pdaAprovalDate', header: t('issueFeedbckRpt.pDAAprovalDate'), format: 'formatDatefull', sortable: true },
                { field: 'status', header: t('issueFeedbckRpt.status'), sortable: true },
            ];
            filteredColumns.value = defaultColumns;
            localStorage.setItem('ColToShow', JSON.stringify(defaultColumns));
        }
        // }
    };

    const SuppOrDeptoptions = ref([]);
    const selectedDept = ref('');
    const deptOption = ref([]);

    const rowClassMethod = (data) => {
        const statusToHighlight = ['SUBMITED-REJECT', 'SUBMITED-APPEAL', 'RE-SUBMIT', 'RE-SUBMIT-APPEAL', 'OPEN-REJECT', 'OPEN-APPEAL', 'PDA-DECISION-APPEAL', 'ISSUED-REJECT', 'ISSUED-APPEAL'];
        if (statusToHighlight.includes(data.status) || (data.status === 'ACTION-ISSUED' && data.pdaReviewBy) || (data.status === 'ANALYZE' && data.pdaReviewBy)) {
            return 'row-rejected';
        } else {
            return '';
        }
    };

    const GetSystemDeptVsUser = async () => {
        const data = {
            plant: store.getters['auth/getUserPlant'],
            Userid: store.getters['auth/getUserId'],
        };

        let result = '';
        if (store.getters['auth/getUserDept'] == 'VEND') {
            if (vendorAllowAllDataToAcc.value) {
                // result = await store.dispatch('dnf/GetSystemDeptVsUserDynamic', data);
                result = await store.dispatch('ism/GetSystemDeptVsUser', data);
            } else {
                SuppOrDeptoptions.value.push('VEND');
            }
        } else {
            result = await store.dispatch('dnf/GetSystemDeptVsUserDynamic', data);
        }
        if (result != null && result != '') {
            SuppOrDeptoptions.value = result.map((item) => item.dept);
        }
    };
    const GetDeptListFilter = async () => {
        const data = {
            plant: store.getters['auth/getUserPlant'],
            deptAuthList: SuppOrDeptoptions.value,
            productAuthList: productAuthList.value,
        };

        const result = await store.dispatch('ifbr/GetDeptListFilter', data);
        if (result != null) {
            deptOption.value = result.map((item, index) => ({
                id: item,
                text: item,
            }));
        }
    };

    const selectedProcGrp = ref('');
    const ProcGrpoptions = ref([]);
    const getProcGrp = async () => {
        const data = {
            plant: store.getters['auth/getUserPlant'],
            deptAuthList: SuppOrDeptoptions.value,
            productAuthList: productAuthList.value,
        };

        const result = await store.dispatch('ifbr/GetprocecessGrpCodeFilter', data);
        if (result != null) {
            ProcGrpoptions.value = result.map((item, index) => ({
                id: item.procecessGrpCode == null ? 'NA' : item.procecessGrpCode,
                text: item.procecessGrpDesc == null ? 'NA' : item.procecessGrpCode + ' - ' + item.procecessGrpDesc,
                procGrpDesc: item.procecessGrpDesc,
            }));
        }
    };

    const productAuthList = ref([]);
    const selectedProduct = ref('');
    const Productoptions = ref([]);
    const getProductAuth = async () => {
        const data = {
            plant: store.getters['auth/getUserPlant'],
            Userid: store.getters['auth/getUserId'],
        };

        const result = await store.dispatch('ism/GetProduct', data);
        if (result != null) {
            productAuthList.value = result.map((item) => item.product);
        }
    };
    const getProduct = async () => {
        const data = {
            plant: store.getters['auth/getUserPlant'],
            deptAuthList: SuppOrDeptoptions.value,
            productAuthList: productAuthList.value,
        };

        const result = await store.dispatch('ifbr/GetproductListFilter', data);
        if (result != null) {
            Productoptions.value = result.map((item, index) => ({
                id: item,
                text: item,
            }));
        }
    };

    const selectedModel = ref('');
    const Modeloptions = ref([]);
    const getModel = async () => {
        const data = {
            plant: store.getters['auth/getUserPlant'],
            deptAuthList: SuppOrDeptoptions.value,
            productAuthList: productAuthList.value,
        };

        const result = await store.dispatch('ifbr/GetModelListFilter', data);
        if (result != null) {
            Modeloptions.value = result.map((item, index) => ({
                id: item,
                text: item,
            }));
        }
    };

    const selectedMatType = ref('');
    const MatTypeoptions = ref([]);
    const getMatType = async () => {
        const data = {
            plant: store.getters['auth/getUserPlant'],
            deptAuthList: SuppOrDeptoptions.value,
            productAuthList: productAuthList.value,
        };

        const result = await store.dispatch('ifbr/GetMatTypeListFilter', data);
        if (result != null) {
            MatTypeoptions.value = result.map((item, index) => ({
                id: item,
                text: item,
            }));
        }
    };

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
            searchTerm: searchTermMatcode.value,
        };

        const result = await store.dispatch('ifbr/GetMaterialListFilter', data);
        if (result != null) {
            MatCodeoptions.value = result.map((item, index) => ({
                id: item.material,
                text: item.material + ' - ' + item.materialDesc,
                desc: item.materialDesc,
                product: item.product,
                matgrp: item.matgrp,
                materialType: item.materialType,
            }));
        }
    };

    const selectedVendor = ref('');
    const Vendoroptions = ref([]);
    const getVendor = async () => {
        const data = {
            plant: store.getters['auth/getUserPlant'],
            deptAuthList: SuppOrDeptoptions.value,
            productAuthList: productAuthList.value,
        };

        const result = await store.dispatch('ifbr/GetVendorListFilter', data);
        if (result != null) {
            Vendoroptions.value = result.map((item, index) => ({
                id: item.vendorCode == null ? 'NA' : item.vendorCode,
                text: item.vendorCode == null ? 'NA' : item.vendorCode + ' - ' + item.vendDesc,
                vendDesc: item.vendDesc,
            }));
        }
    };

    const dateFormat = ref('dd-MM-yyyy');
    const selectedDateType = ref(null);
    const DateTypeOption = ref([]);
    const selectedFromDate = ref(null);
    const selectedToDate = ref(null);

    const GetData = async (pageNumber = 1) => {
        var colmn = [
            {
                data: 'FormNo',
                name: null,
                searchable: true,
                orderable: true,
                search: {
                    value: '',
                    regex: 'false',
                },
            },
        ];
        var order = [
            {
                column: 0,
                dir: 'asc',
            },
        ];
        let _formType, _formNumber, _dept, _processGrp, _product, _model, _mattype, _material, _vendor, _datetype, _fromdate, _todate;
        let _status = [],
            _mainstatus = [];
        if (selectedFormType.value) {
            // _formType = selectedFormType.value.map(option => option.id);
            _formType = selectedFormType.value.id;
        }
        _status.push('DRAFT-SUBMIT');
        _mainstatus.push('CAR RAISE');

        if (selectedDept.value) {
            _dept = selectedDept.value.map((option) => option.id);
        }
        if (selectedProcGrp.value) {
            _processGrp = selectedProcGrp.value.map((option) => option.id);
        }
        if (selectedProduct.value) {
            _product = selectedProduct.value.map((option) => option.id);
        }
        if (selectedModel.value) {
            _model = selectedModel.value.map((option) => option.id);
        }
        if (selectedMatType.value) {
            _mattype = selectedMatType.value.map((option) => option.id);
        }
        if (selectedMatCode.value) {
            _material = selectedMatCode.value.map((option) => option.id);
        }
        if (selectedVendor.value) {
            _vendor = selectedVendor.value.map((option) => option.id);
        }
        if (selectedDateType.value) {
            _datetype = selectedDateType.value?.id;
        }
        if (selectedFromDate.value) {
            const formattedDate = selectedFromDate.value.toISOString();
            _fromdate = formattedDate;
        }
        if (selectedToDate.value) {
            const formattedDate = selectedToDate.value.toISOString();
            _todate = formattedDate;
        }
        var payload = {
            Userid: store.getters['auth/getUserId'],
            Plant: store.getters['auth/getUserPlant'],
            UserDept: store.getters['auth/getUserDept'],
            UserVendor: store.getters['auth/getVendorcode'],
            formType: _formType,
            formNumber: _formNumber,
            status: _status,
            mainstatus: _mainstatus,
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
            PageSize: tablerowsPerPage.value,
            pageNumber: pageNumber,
            sortField: sortField.value,
            sortOrder: sortOrder.value,
        };
        var result = await store.dispatch('ism/GetDataReport', payload);
        if (result) {
            result = JSON.parse(result.data);
            if (result.success == true) {
                result = result.content;
                totalRecords.value = result.totrecord;
                issuFeedbackContent.value = result.maindata;
                activeTab.value = 'tab1';
            } else {
                toast.success(result.message);
            }
        }
    };

    const formTypeOption = ref([]);
    const initializeFormTypeDropdownOptions = async () => {
        if (store.getters['auth/getUserPlant'] == 2200) {
            formTypeOption.value = [{ id: 'CAR', text: 'CAR' }];
        } else {
            formTypeOption.value = [
                { id: 'NCR', text: 'NCR' },
                { id: 'QFR', text: 'QFR' },
            ];
        }
    };

    const getGlobalsetting = async (settingid) => {
        const data = {
            plant: store.getters['auth/getUserPlant'],
            settingID: settingid,
            system: 'CAR',
        };
        return await store.dispatch('common/GetGlobalsetting', data);
    };

    const GetFormAuthorize = async () => {
        if (store.getters['auth/getUserPlant']) {
            const data = {
                plant: store.getters['auth/getUserPlant'],
                userId: store.getters['auth/getUserId'],
                FormId: ['ISSUEFEEDBACKRPT'],
            };

            const result = await store.dispatch('common/GetFormAuthorize', data);
            if (result === null) {
                router.push({ name: 'unauthorized' });
            } else {
                isviewOnly.value = result.isuserAuViewOnly;
            }
        }
    };

    const GetisSpAdmin = async () => {
        if (store.getters['auth/getUserPlant']) {
            const data = {
                plant: store.getters['auth/getUserPlant'],
                userId: store.getters['auth/getUserId'],
                FormId: ['ISSUEFEEDBACKRPT'],
            };

            const result = await store.dispatch('common/GetisSpAdmin', data);
            if (result !== null) {
                isSpAdmin.value = result;
            }
        }
    };

    const components = {
        VueDatePicker,
        Multiselect,
    };
    const setLastActive = (dropdownId) => {
        lastActiveDropdown.value = dropdownId;
    };
    const openModalImport = (index, type) => {
        const modal = new bootstrap.Modal(document.getElementById('modalImport'));
        modal.show();

        // isModalImportDialogVisible.value = true
    };

    const handleFileUpload = async (event) => {
        if (file) {
            await Import();
            //await GetCARCategory();

            await removeFile();
        }
    };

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
        } else {
            rowsPerPageInvaliddata.value = 1;
        }
    };

    const updateRowsPerPage = (event) => {
        const value = parseInt(event.target.value);
        if (value > 0) {
            rowsPerPage.value = value;
        } else {
            rowsPerPage.value = 1;
        }
    };

    const customPaginatorTemplate = ref(`
        FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink
        <span class="p-mx-3">Rows per page: </span>
        <InputText v-model="rowsPerPage" @input="updateRowsPerPage" class="p-ml-2" style="width: 50px;" />
        CurrentPageReport
    `);
    const customPaginatorTemplateInvalidData = ref(`
        FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink 
        <span class="p-mx-3">Rows per page: </span>
        <InputText v-model="rowsPerPageInvaliddata" @input="updateRowsPerPageInvalidData" class="p-ml-2" style="width: 50px;" />
        CurrentPageReport
    `);

    const selectItem = async (item) => {
        selectedID.value = item.ID;
    };

    const exportInvalidDataXLSX = async () => {
        const ExcelJS = require('exceljs');
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Sheet1');

        const fileName = 'DraftCAR.xlsx';

        const getFilterValue = (filter) => (filter?.value ?? '').toString();
        const global = getFilterValue(invalidDataFilters.value.global);
        const FormType = getFilterValue(invalidDataFilters.value.formType);
        const Plant = getFilterValue(invalidDataFilters.value.Plant);
        const MatCode = getFilterValue(invalidDataFilters.value['Material Code']);
        const UOM = getFilterValue(invalidDataFilters.value['UOM']);
        const TotalQty = getFilterValue(invalidDataFilters.value['Total Qty']);
        const SupplierDept = getFilterValue(invalidDataFilters.value['Supplier Dept']);
        const SupplierVendor = getFilterValue(invalidDataFilters.value['Supplier Vendor']);
        const SupplierName = getFilterValue(invalidDataFilters.value['Supplier Name']);
        const InspectedSample = getFilterValue(invalidDataFilters.value['Inspected Sample']);
        const Nonconforming = getFilterValue(invalidDataFilters.value['Nonconforming']);
        const NCCategory = getFilterValue(invalidDataFilters.value['NC Category']);
        const Statusoffinding = getFilterValue(invalidDataFilters.value['Status of finding']);
        const AffectedCavity = getFilterValue(invalidDataFilters.value['AffectedCavity']);

        const IssueRemark = getFilterValue(invalidDataFilters.value['Issue Remark']);

        const includesFilter = (dataValue, filterValue) => {
            if (!filterValue) return true;
            const lowerDataValue = (dataValue ?? '').toString().toLowerCase();
            const lowerFilterValue = filterValue.toLowerCase();
            return lowerDataValue.includes(lowerFilterValue);
        };

        const filteredData = invalidDataTable.value.filter((val) => {
            return (
                includesFilter(val.formType, FormType) &&
                includesFilter(val.Plant, Plant) &&
                includesFilter(val['Material Code'], MatCode) &&
                includesFilter(val['UOM'], UOM) &&
                includesFilter(val['Total Qty'], TotalQty) &&
                includesFilter(val['Supplier Dept'], SupplierDept) &&
                includesFilter(val['Supplier Vendor'], SupplierVendor) &&
                includesFilter(val['Supplier Name'], SupplierName) &&
                includesFilter(val['Inspected Sample'], InspectedSample) &&
                includesFilter(val['Nonconforming'], Nonconforming) &&
                includesFilter(val['NC Category'], NCCategory) &&
                includesFilter(val['Status of finding'], Statusoffinding) &&
                includesFilter(val['AffectedCavity'], AffectedCavity) &&
                includesFilter(val['Issue Remark'], IssueRemark) &&
                (includesFilter(val.formType, global) ||
                    includesFilter(val.Plant, global) ||
                    includesFilter(val['Material Code'], global) ||
                    includesFilter(val['UOM'], global) ||
                    includesFilter(val['Total Qty'], global) ||
                    includesFilter(val['Supplier Dept'], global) ||
                    includesFilter(val['Supplier Vendor'], global) ||
                    includesFilter(val['Supplier Name'], global) ||
                    includesFilter(val['Inspected Sample'], global) ||
                    includesFilter(val['Nonconforming'], global) ||
                    includesFilter(val['NC Category'], global) ||
                    includesFilter(val['Status of finding'], global) ||
                    includesFilter(val['AffectedCavity'], global) ||
                    includesFilter(val['Issue Remark'], global))
            );
        });

        const rowsToExport = filteredData.slice(0, rowsPerPageInvaliddata.value);

        // Prepare data rows
        const excelRows = [
            ["(Please Don't Delete Highlighted Row)", '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', ''],
            ['Mandatory', 'Mandatory', '', 'Mandatory', 'Mandatory', 'Mandatory', 'Mandatory', 'Mandatory', 'Mandatory', 'Mandatory', 'Mandatory', 'Mandatory', 'Mandatory', 'Mandatory', '', '', ''],
            [
                'int',
                'nvarchar(10)',
                'nvarchar(100)',
                'nvarchar(20)',
                'nvarchar(100)',
                'nvarchar(10)',
                'int',
                'int',
                'nvarchar(100)',
                'nvarchar(100)',
                'nvarchar(100)',
                'int',
                'int',
                'nvarchar(10)',
                'nvarchar(5)',
                'nvarchar(100)',
                '',
            ],
            [
                'Plant',
                'FormType',
                'Product',
                'Material Code',
                'Material Description',
                'UOM',
                'Total Qty',
                'Supplier Dept',
                'Supplier Vendor',
                'Supplier Name',
                'Inspected Sample',
                'Nonconforming',
                'NC Category',
                'NC Description',
                'Status of finding',
                'Affected Cavity',
                'Issue Remark',
            ],

            ...rowsToExport.map((row) => [
                row['Plant'] || '',
                row['FormType'] || '',
                row['Product'] || '',
                row['Material Code'] || '',
                row['Material Description'] || '',
                row['UOM'] || '',
                row['Total Qty'] || '',
                row['Supplier Dept'] || '',
                row['Supplier Vendor'] || '',
                row['Supplier Name'] || '',
                row['Inspected Sample'] || '',
                row['Nonconforming'] || '',
                row['NC Category'] || '',
                row['NC Description'] || '',
                row['Status of finding'] || '',
                row['Affected Cavity'] || '',
                row['Issue Remark'] || '',
            ]),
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
                        fgColor: { argb: '5CA6D3' }, // Blue background
                    };
                });
            }
        });

        // Adjust column widths
        worksheet.columns.forEach((column) => {
            let maxLength = 0;
            column.eachCell({ includeEmpty: true }, (cell) => {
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

    const invalidDataFilters = ref({
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
        formType: { value: null, matchMode: FilterMatchMode.CONTAINS },
        Plant: { value: null, matchMode: FilterMatchMode.CONTAINS },
        ['Material Code']: { value: null, matchMode: FilterMatchMode.CONTAINS },
        ['UOM']: { value: null, matchMode: FilterMatchMode.CONTAINS },
        ['Total Qty']: { value: null, matchMode: FilterMatchMode.CONTAINS },
        ['Supplier Dept']: { value: null, matchMode: FilterMatchMode.CONTAINS },
        ['Supplier Vendor']: { value: null, matchMode: FilterMatchMode.CONTAINS },
        ['Supplier Name']: { value: null, matchMode: FilterMatchMode.CONTAINS },
        ['Inspected Sample']: { value: null, matchMode: FilterMatchMode.CONTAINS },
        ['Nonconforming']: { value: null, matchMode: FilterMatchMode.CONTAINS },
        ['NC Category']: { value: null, matchMode: FilterMatchMode.CONTAINS },
        ['Status of finding']: { value: null, matchMode: FilterMatchMode.CONTAINS },
        ['Affected Cavity']: { value: null, matchMode: FilterMatchMode.CONTAINS },
        ['Issue Remark']: { value: null, matchMode: FilterMatchMode.CONTAINS },
    });

    const fileInputKey = ref(0);
    const Import = async () => {
        const formData = new FormData();
        formData.append('file', file.value);

        if (!file.value) {
            toast.error('Please select a file to import');
            return;
        }

        const fileType = file.value.type;
        const allowedTypes = ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.ms-excel', 'text/plain'];

        if (!allowedTypes.includes(fileType)) {
            toast.error('Please select an Excel or TXT file');
            return;
        }

        const data = {
            file: file.value,
            UserId: store.getters['auth/getUserId'],
            UserName: store.getters['auth/getUserName'],
        };

        const importResult = await store.dispatch('DraftCAR/Import', data);

        file.value = null; // Reset the file input
        fileInputKey.value++;

        if (importResult && importResult.success) {
            if (importResult.dataInvalid && importResult.dataInvalid.length > 0) {
                const modalUploadData = bootstrap.Modal.getInstance(document.getElementById('modalImport'));
                if (modalUploadData) {
                    modalUploadData.hide();
                }

                invalidDataTable.value = importResult.dataInvalid;
                dataValidCount.value = importResult.dataValidCount;
                dataInvalidCount.value = importResult.dataInvalidCount;
                isInvalidDataDialogVisible.value = true;

                toast.warning(importResult.message);
            } else {
                toast.success('Draft Upload CAR uploaded successfully');
            }
        } else {
            // toast.error(importResult.message || 'An error occurred during import');
        }
    };

    const onSort = (event) => {};
    const localStorageKey = 'HomeFormTypeFilter';
    const fetchDataAndExport = () => {
        const wb = XLSX.utils.book_new();
        const wsData = issuFeedbackContent.value.map((row) => {
            let dynamicRow = {
                'Form Type': row.formType,
                'Form No': row.formNo,
            };

            filteredColumns.value.forEach((col) => {
                const field = col.field;
                const header = col.header;
                dynamicRow[header] = row[field];
            });
            return dynamicRow;
        });

        const ws = XLSX.utils.json_to_sheet(wsData);
        XLSX.utils.book_append_sheet(wb, ws, 'Draft and Upload CAR');
        XLSX.writeFile(wb, `DraftAndUploadCAR_${new Date().toISOString().split('T')[0]}.xlsx`);
    };

    const loadFormData = () => {
        const storedData = localStorage.getItem(localStorageKey);
        selectedFormType.value = storedData ? JSON.parse(storedData) : null;
        return storedData ? JSON.parse(storedData) : null;
    };
</script>
