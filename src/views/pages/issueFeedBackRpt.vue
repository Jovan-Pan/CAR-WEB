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

                        <div class="row align-items-center">
                            <div class="col text-center">
                                <h2 class="fw-bold mb-0" style="font-size: 13pt;">{{ $t('issueFeedbckRpt.formTitle') }}</h2>
                            </div>
                            <div class="col-auto" v-if="isviewOnly">
                                <span class="bi bi-eye" style="color: red;">View Only</span>
                            </div>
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
                                    {{ $t('issueFeedbckRpt.data') }}
                                    </button>
                                </li>
                                <li class="nav-item">
                                    <button
                                    class="nav-link"
                                    :class="{ active: activeTab === 'tab2' }"
                                    @click="activeTab = 'tab2'"
                                    >
                                    {{ $t('issueFeedbckRpt.advancefilter') }}
                                    </button>
                                </li>
                                <li class="nav-item">
                                    <button
                                    class="nav-link"
                                    :class="{ active: activeTab === 'tab3' }"
                                    @click="activeTab = 'tab3'"
                                    >
                                    {{$t('menu.menu_Setting') }}
                                    </button>
                                </li>
                            </ul>

                            <!-- Tabs Content -->
                            <div class="tab-content">
                                <div v-if="activeTab === 'tab1'" class="tab-pane active">
                                    <div class="row  row-space-section"></div>
                                    <div class="col-md-12">
                                        <DataTable dataKey="formNo" :value="issuFeedbackContent" showGridlines stripedRows style="font-size:12px;"
                                                paginator :rows="tablerowsPerPage" :rowsPerPageOptions="tablerowsPerPageOption" :totalRecords="totalRecords"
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
                                                >
                                            <template #header>
                                                <div class="col-md-3 mb-3">
                                                    <label for="ddlFormType" v-text="$t('issueFeedbckRpt.formType')"></label>
                                                    <Multiselect id="ddlFormTypeData" v-model="selectedFormType"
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
                                                        @select="setLastActive('ddlFormTypeData')"   
                                                        @remove="setLastActive('ddlFormTypeData')"
                                                        @close="resetActiveDropdown">
                                                        <template #noResult>
                                                            {{$t('global.nomatchingData')}}
                                                        </template>
                                                    </Multiselect>
                                                </div>
                                                <div class="d-flex justify-content-between">
                                                    <div>
                                                        {{$t('issueFeedbckRpt.show')}}
                                                        <input type="number" class="form-control-sm showentrieInput" id="txtShowentries"
                                                            v-model="tablerowsPerPage" @change="showentriesChange"/>
                                                        {{$t('issueFeedbckRpt.entries')}}
                                                    </div>
                                                    <div>
                                                        <button @click="fetchDataAndExport" class="btn btn-success btn-sm">
                                                            Export to Excel
                                                        </button>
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
                                            <Column field="formNo" :header="$t('issueFeedbckRpt.formNo')" :sortable= "true"></Column>
                                            <Column v-for="col in filteredColumns"
                                                    :key="col.field"
                                                    :field="col.field"
                                                    :header="col.header"
                                                    :sortable="col.sortable">
                                                <template v-if="col.format" #body="slotProps">
                                                    {{slotProps.data[col.field] !== null ? (col.format === 'formatDate' ? formatDate(slotProps.data[col.field]) : formatDatefull(slotProps.data[col.field])):'' }}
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
                                                    <div class="btn-group" role="group" aria-label="Basic example">
                                                    <button type="button" class="btn btn-outline-primary btn-sm" @click="onClickAction(slotProps.data.formNo, slotProps.data.formType, 'PREVIEW')" ><i class="bi bi-eye" style="color: blue;"></i> {{$t('issueFeedbckRpt.preview')}}</button>
                                                    <button type="button" class="btn btn-outline-primary btn-sm" v-if="isbtnActionAuthorize(slotProps.data, 'DRAFT-SUBMIT')" @click="onClickAction(slotProps.data.formNo, slotProps.data.formType, 'DRAFT-SUBMIT')"><i class="bi bi-check" style="color: darkgreen;"></i> {{ $t('issueFeedbckRpt.draft') }}</button>
                                                    <button type="button" class="btn btn-outline-primary btn-sm" v-if="isbtnActionAuthorize(slotProps.data, 'EDIT',)" @click="onClickAction(slotProps.data.formNo, slotProps.data.formType, 'EDIT')"><i class="bi bi-pencil-square" style="color: orangered;"></i> {{ $t('issueFeedbckRpt.edit') }}</button>
                                                    <button type="button" class="btn btn-outline-primary btn-sm" v-if="isbtnActionAuthorize(slotProps.data, 'ACKNOWLEDGE')" @click="onClickAction(slotProps.data.formNo, slotProps.data.formType, 'ACKNOWLEDGE')"><i class="bi bi-check" style="color: darkgreen;"></i> {{ $t('issueFeedbckRpt.acknowledge') }}</button>
                                                    <button type="button" class="btn btn-outline-primary btn-sm" v-if="isbtnActionAuthorize(slotProps.data, 'PDA-DECISION')" @click="onClickAction(slotProps.data.formNo, slotProps.data.formType, 'PDA-DECISION')"><i class="bi bi-pencil-square" style="color: orangered;"></i> {{ $t('issueFeedbckRpt.pdaDecision') }}</button>
                                                    <button type="button" class="btn btn-outline-primary btn-sm" v-if="isbtnActionAuthorize(slotProps.data, 'PDA-APPROVAL')" @click="onClickAction(slotProps.data.formNo, slotProps.data.formType, 'PDA-APPROVAL')"><i class="bi bi-check" style="color: darkgreen;"></i> {{ $t('issueFeedbckRpt.pdaApproval') }}</button>
                                                    <button type="button" class="btn btn-outline-primary btn-sm" v-if="isbtnActionAuthorize(slotProps.data, 'RECEIVER-ACT')" @click="onClickAction(slotProps.data.formNo, slotProps.data.formType, 'RECEIVER-ACT')"><i class="bi bi-pencil-square" style="color: orangered;"></i> {{ $t('issueFeedbckRpt.recAction') }}</button>
                                                    <button type="button" class="btn btn-outline-primary btn-sm" v-if="isbtnActionAuthorize(slotProps.data, 'RECEIVER-APPROVAL')" @click="onClickAction(slotProps.data.formNo, slotProps.data.formType, 'RECEIVER-APPROVAL')"><i class="bi bi-check" style="color: darkgreen;"></i> {{ $t('issueFeedbckRpt.recApproval') }}</button>
                                                    <button type="button" class="btn btn-outline-primary btn-sm" v-if="isbtnActionAuthorize(slotProps.data, 'PDA-REVIEW')" @click="onClickAction(slotProps.data.formNo, slotProps.data.formType, 'PDA-REVIEW')"><i class="bi bi-check" style="color: darkgreen;"></i> {{ $t('issueFeedbckRpt.pdaReview') }}</button>
                                                    <button type="button" class="btn btn-outline-primary btn-sm" v-if="isbtnActionAuthorize(slotProps.data, 'REVIEWER-ACTION')" @click="onClickAction(slotProps.data.formNo, slotProps.data.formType, 'REVIEWER-ACTION')"><i class="bi bi-check" style="color: darkgreen;"></i> {{ $t('issueFeedbckRpt.revAction') }}</button>
                                                    <button type="button" class="btn btn-outline-warning btn-sm" v-if="isbtnActionAuthorize(slotProps.data, 'ADMIN-EDIT')" @click="onClicEditSpAdmin(slotProps.data.formNo, slotProps.data.formType, 'ADMIN-EDIT')"><i class="bi bi-pencil-square" style="color: coral;"></i> {{ $t('issueFeedbckRpt.adminEdit') }}</button>
                                                    </div>
                                                </template>
                                            </Column>
                                            <template #expansion="slotProps">
                                                <DataTable :value="slotProps.data.dataAtch" showGridlines stripedRows style="font-size:12px;" >
                                                    <Column field="actionType" :header="$t('issueFeedbckRpt.actionType')" sortable></Column>
                                                    <Column field="oriFileName" :header="$t('issueFeedbckRpt.fileName')" sortable></Column>
                                                    <Column field="fileExt" :header="$t('issueFeedbckRpt.fileExt')" sortable></Column>
                                                    <Column :header="$t('issueFeedbckRpt.action')">
                                                        <template #body="detailSlotProps">
                                                            <div style="display: flex; justify-content: center; align-items: center;">
                                                                <a title="Preview File" v-if="isPreviewable(detailSlotProps.data.fileExt)"
                                                                class="bi bi-eye"
                                                                style="font-size: 18px; color: blue; cursor: pointer; margin-right: 10px;"
                                                                @click="FilePreview(detailSlotProps.data.filePath, detailSlotProps.data.oriFileName, detailSlotProps.data.fileExt)">
                                                                </a>
                                                                <a title="Download File" class="bi bi-download"
                                                                style="font-size: 18px; color: green; cursor: pointer;"
                                                                @click="FileDownload(detailSlotProps.data.filePath, detailSlotProps.data.oriFileName, detailSlotProps.data.fileExt)">
                                                                </a>
                                                            </div>
                                                        </template>
                                                    </Column>
                                                </DataTable>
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
                                                @close="resetActiveDropdown">
                                                <template #noResult>
                                                    {{$t('global.nomatchingData')}}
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
                                                :noOptionsText="$t('global.nooptions')"
                                                :placeholder="$t('global.selectoptions')"
                                                selectLabel="Select"
                                                deselectLabel="remove"
                                                :showLabels="true"
                                                label="text"
                                                track-by="id"
                                                :allow-clear="true"
                                                class="custom-multiselect"
                                                openDirection="below">
                                                <template #noResult>
                                                    {{$t('global.nomatchingData')}}
                                                </template>
                                            </Multiselect>
                                        </div>

                                        <div class="col-md-3">
                                            <label for="ddlmainStatus" v-text="$t('issueFeedbckRpt.mainstatus')"></label>
                                            <Multiselect id="ddlmainStatus" v-model="selectedmainStatus" :options="mainstatusOption"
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
                                            openDirection="below">
                                            <template #noResult>
                                                {{$t('global.nomatchingData')}}
                                            </template>
                                            </Multiselect>
                                        </div>

                                        <div class="col-md-3">
                                            <label for="ddlStatus" v-text="$t('issueFeedbckRpt.status')"></label>
                                            <Multiselect id="ddlStatus" v-model="selectedStatus" :options="statusOption"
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
                                            openDirection="below">
                                            <template #noResult>
                                                {{$t('global.nomatchingData')}}
                                            </template>
                                            </Multiselect>
                                        </div>

                                        <div class="col-md-3" v-show="!isUserVendor" >
                                            <label for="ddldept" v-text="$t('issueFeedbckRpt.dept')"></label>
                                            <Multiselect id="ddlFormType" v-model="selectedDept"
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
                                                openDirection="below">
                                                <template #noResult>
                                                    {{$t('global.nomatchingData')}}
                                                </template>
                                            </Multiselect>
                                        </div>

                                        <div class="col-md-3">
                                            <label for="ddlProcGrp" v-text="$t('issueFeedbckRpt.procecessGrpCode')"></label>
                                            <Multiselect id="ddlProcGrp"
                                                v-model="selectedProcGrp"
                                                :options="ProcGrpoptions"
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
                                                    {{$t('global.nomatchingData')}}
                                                </template>
                                            </Multiselect>
                                        </div>

                                        <div class="col-md-3">
                                            <label for="ddlProduc" v-text="$t('issueFeedbckRpt.product')"></label>
                                            <Multiselect id="ddlProduc"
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
                                                {{$t('global.nomatchingData')}}
                                            </template>
                                            </Multiselect>
                                        </div>

                                        <div class="col-md-3">
                                            <label for="ddlModel" v-text="$t('issueFeedbckRpt.model')"></label>
                                            <Multiselect id="ddlModel"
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
                                                {{$t('global.nomatchingData')}}
                                            </template>
                                            </Multiselect>
                                        </div>

                                        <div class="col-md-3">
                                            <label for="ddlMatType" v-text="$t('issueFeedbckRpt.materialType')"></label>
                                            <Multiselect id="ddlMatType"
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
                                                    {{$t('global.nomatchingData')}}
                                                </template>
                                            </Multiselect>
                                        </div>

                                        <div class="col-md-6">
                                            <label for="txtMatCode" v-text="$t('issueFeedbckRpt.material')"></label>
                                            <div class="custom-multiselect-wrapper">
                                                <Multiselect id="ddlMatCode"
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

                                        <div class="col-md-6" v-show="!isUserVendor">
                                            <label for="ddlVendor" v-text="$t('issueFeedbckRpt.vendor')"></label>
                                            <Multiselect id="ddlVendor"
                                                v-model="selectedVendor"
                                                :options="Vendoroptions"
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
                                                    {{$t('global.nomatchingData')}}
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
                                                    {{$t('global.nomatchingData')}}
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
                                    <div class="row  row-space-section"></div>
                                    <div class="row">
                                        <div class="col-md-12" style="padding-top:10px;">
                                            <label for="ddlColToShow" v-text="$t('issueFeedbckRpt.columnToshow')"></label>
                                            <Multiselect id="ddlColToShow" v-model="filteredColumns"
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
                                                @update:modelValue="onSelectddlColToShowChange">
                                                <template #noResult>
                                                    {{$t('global.nomatchingData')}}
                                                </template>
                                            </Multiselect>

                                            <draggable v-model="filteredColumns" item-key="field" class="mt-2">
                                                <template #item="{ element, index }">
                                                    <div class="p-2 border mb-1 bg-light">
                                                        {{ index + 1 }}.{{ element.header }}
                                                    </div>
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

<!-- modal Update -->
<div class="modal fade" id="editModal" tabindex="-1" aria-labelledby="editModalLabel" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
            <!-- Modal Header -->
            <div class="modal-header">
                <h5 class="modal-title" id="editModalLabel">{{ ModalEditTitle }}</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>

            <!-- Modal Body -->
            <div class="modal-body">
                <div class="row row-space">
                    <div class="col-md-5">
                        <label for="ddlStatusOfFinding">{{$t('issueFeedbckRpt.statusOfFinding')}} </label>
                    </div>
                    <div class="col-md-7">
                        <Multiselect id="ddlStatusOfFinding"
                            v-model="selectedStatusOfFinding"
                            :options="StatusOfFindingoptions"
                            :multiple="false"
                            :close-on-select="true"
                            :preserve-selection="true"
                            :placeholder="$t('global.selectoptions')"
                            label="text"
                            track-by="id"
                            class="custom-multiselect"
                            >
                            <template #noResult>
                                {{$t('global.nomatchingData')}}
                            </template>
                        </Multiselect>
                    </div>
                </div>
            </div>

            <!-- Modal Footer -->
            <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                <button type="button" class="btn btn-primary" @click="ProcessUpdate">Update</button>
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
import draggable from 'vuedraggable'

// import MultiselectPrime from 'primevue/multiselect';
// import FloatLabel from 'primevue/floatlabel';
// import 'primevue/resources/themes/saga-blue/theme.css';
// import 'primevue/resources/primevue.min.css';
// import 'primeicons/primeicons.css';

import Multiselect from '@suadelabs/vue3-multiselect';
import '@suadelabs/vue3-multiselect/dist/vue3-multiselect.css';
import Cookies from 'js-cookie';
import Column from 'primevue/column';

import * as XLSX from 'xlsx';

const components = {
    VueDatePicker,
    // MultiselectPrime,
    Multiselect,
    // FloatLabel,
    // Column,
};

const sortField = ref('formNo');
const sortOrder = ref(-1); 

const modalEdit = ref(null);
const ModalEditTitle = computed(() => {
    let text = '';
    text = 'Edit';
    return text;
});
const selectedStatusOfFinding = ref('');
const selectedFormNo = ref('');
const StatusOfFindingoptions = ref([]);

const store = useStore()
const toast = useToast();
const router = useRouter();

const isDarkMode = computed(() => store.getters['isDarkMode']);
const ReportParam = computed(() => store.getters.paramStatus);
const activeTab = ref('tab2');
const isviewOnly = ref(true);
const isSpAdmin = ref(false);
const setDefDataShow = ref(0);

const rowClassMethod = (data) => {
    const statusToHighlight = ["SUBMITED-REJECT","SUBMITED-APPEAL"
    ,"RE-SUBMIT","RE-SUBMIT-APPEAL"
    ,"OPEN-REJECT","OPEN-APPEAL"
    ,"PDA-DECISION-APPEAL"
    ,"ISSUED-REJECT","ISSUED-APPEAL"];
    if( statusToHighlight.includes(data.status) || (data.status === "ACTION-ISSUED" && data.pdaReviewBy) || (data.status === "ANALYZE" && data.pdaReviewBy) )
    {
        return 'row-rejected';
    }
    else{
        return '';
    }
};

const isUserVendor = computed(() => {
    if(store.getters['auth/getUserDept'] === "VEND"){
        return true;
    }
    else{
        return false;
    }
});

const UserStatusAuth = ref([]);
// const formTypeOption = ref([
//     { id: 'NCR', text: 'NCR' },
//     { id: 'QFR', text: 'QFR' },
//     { id: 'SSN', text: 'SSN' , $isDisabled: true},
//     { id: 'Warranty', text: 'Warranty', $isDisabled: true },
//     { id: 'Audits', text: 'Audits', $isDisabled: true },
//     { id: '5S', text: '5S' , $isDisabled: true},
//     { id: 'Safety', text: 'Safety' , $isDisabled: true},
//     { id: 'IFMS', text: 'IFMS' , $isDisabled: true},
//     { id: 'General', text: 'General', $isDisabled: true }
// ]);
const formTypeOption = ref([]);
const initializeFormTypeDropdownOptions = async () => {

const allFieldNamesSetting = await getGlobalsetting('CARDynamicFormTypeOption');
    if (allFieldNamesSetting != null) {
        const allFieldNames = allFieldNamesSetting.map((item) => item.settingValue.trim());

        formTypeOption.value = allFieldNames.map((settingValue) => ({
        text: settingValue,
        id: settingValue
        }));
    }
};
const selectedFormType = ref(null);
const lastActiveDropdown = ref(null);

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

const mainstatusOption = ref([]);
const selectedmainStatus = ref(null);

const SuppOrDeptoptions = ref([]);
const selectedDept = ref('');
const deptOption = ref([]);
const GetSystemDeptVsUser = async () => {
    const data = {
        plant: store.getters['auth/getUserPlant'],
        Userid: store.getters['auth/getUserId']
    }

    let result ='';
        if(store.getters['auth/getUserDept'] == 'VEND'){
            if(vendorAllowAllDataToAcc.value ){
                // result = await store.dispatch('dnf/GetSystemDeptVsUserDynamic', data);
                result = await store.dispatch('ism/GetSystemDeptVsUser', data);
            }else{
                SuppOrDeptoptions.value.push("VEND");
            }
        }else{
            result = await store.dispatch('dnf/GetSystemDeptVsUserDynamic', data);
        }
    if(result != null && result !=""){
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
const expandedRows = ref([]);
const onRowExpand = (event) => {
    // console.log('Row expanded', event.data);
};
const onRowCollapse = (event) => {
    // console.log('Row collapsed', event.data);
};

const showentriesChange = async () => {
    tablerowsPerPageOption.value = [tablerowsPerPage];
    GetData(1)
}
const getUserStatusAuthorize = async () => {
    if(store.getters['auth/getUserPlant']){
        const data = {
            plant: store.getters['auth/getUserPlant'],
            Userid: store.getters['auth/getUserId']
        }

        return await store.dispatch('ism/getUserStatusAuthorize', data);
    }
}

const isbtnActionAuthorize = (data, useraction) => {
    if(data.formType !== "NCR" && data.formType !== "QFR" && data.formType !=="PNR" && data.formType !=="CAR")
    {
        const userid = store.getters['auth/getUserId'];
        if(!data.emailRecipientsList.some(recipient => recipient.useID === userid && recipient.userLevel === "MailToCC")){

        if(isviewOnly.value === false && data.status === 'DRAFT-SUBMIT' && UserStatusAuth.value.includes("SUBMITED") && useraction === "DRAFT-SUBMIT" && data.issueBy === userid){
            return true;
        }
        else if(isviewOnly.value === false && data.status === 'SUBMITED-REJECT' && UserStatusAuth.value.includes("NEW") && useraction === "EDIT"){
            return true;
        }
        else if(isviewOnly.value === false && data.status === 'SUBMITED-APPEAL' && UserStatusAuth.value.includes("NEW") && useraction === "EDIT" && data.issueBy === userid && data.formType !== "NCR") {
            return true;
        }
        else if(isviewOnly.value === false && ['SUBMITED', 'RE-SUBMIT', 'RE-SUBMIT-APPEAL'].includes(data.status) && UserStatusAuth.value.includes('SUBMITED') && useraction === "ACKNOWLEDGE" ){
            return true;
        }
        else if( (isviewOnly.value === false && ['OPEN', 'OPEN-REJECT',"OPEN-APPEAL"].includes(data.status)) && UserStatusAuth.value.includes("OPEN") && useraction === "PDA-DECISION"){
            return true;
        }
        else if(isviewOnly.value === false && ['PDA-DECISION','PDA-DECISION-APPEAL'].includes(data.status) && UserStatusAuth.value.includes(data.status) && useraction === "PDA-APPROVAL"){
            return true;
        }
        else if( isviewOnly.value === false && ['ISSUED','ISSUED-REJECT','ISSUED-APPEAL'].includes(data.status) && UserStatusAuth.value.includes("ISSUED") && useraction === "RECEIVER-ACT" &&  data.emailRecipientsList.some(recipient => recipient.useID === userid && ["IssueUser", "IssueUserVendor"].includes(recipient.userLevel)) && data.formType !== "NCR") {
            return true;
        }
        else if( isviewOnly.value === false &&  (data.status === 'ISSUED-REJECTED (WA)' || data.status === 'ACTION-ISSUED')
        && UserStatusAuth.value.includes(data.status) && useraction === "RECEIVER-APPROVAL" && data.emailRecipientsList.some(recipient => recipient.useID === userid && recipient.userLevel === "PIC")){
            return true;
        }
        else if(isviewOnly.value === false &&  data.status === 'ANALYZE' && UserStatusAuth.value.includes(data.status) && useraction === "PDA-REVIEW" && data.issueBy === userid && data.formType !== "NCR") {
            return true;
        }
        else if(isviewOnly.value === false && data.status === 'REVIEW' && UserStatusAuth.value.includes(data.status) && useraction === "REVIEWER-ACTION" && data.emailRecipientsList.some(recipient => recipient.useID === userid && recipient.userLevel === "Approval") && data.formType !== "NCR") {
            return true;
        }
        else if(isviewOnly.value === false && isSpAdmin.value === true && useraction === "ADMIN-EDIT"){
            return true;
        }
        else{
            return false;
        }
        }else{
            return false
        }
    }else{
        if(isviewOnly.value === false && data.status === 'DRAFT-SUBMIT' && UserStatusAuth.value.includes("SUBMITED") && useraction === "DRAFT-SUBMIT"){
            return true;
        }
        else if(isviewOnly.value === false && data.status === 'SUBMITED-REJECT' && UserStatusAuth.value.includes("NEW") && useraction === "EDIT"){
            return true;
        }
        else if(isviewOnly.value === false && data.status === 'SUBMITED-APPEAL' && UserStatusAuth.value.includes("NEW") && useraction === "EDIT") {
            return true;
        }
        else if(isviewOnly.value === false && ['SUBMITED', 'RE-SUBMIT', 'RE-SUBMIT-APPEAL'].includes(data.status) && UserStatusAuth.value.includes('SUBMITED') && useraction === "ACKNOWLEDGE" ){
            return true;
        }
        else if( (isviewOnly.value === false && ['OPEN', 'OPEN-REJECT',"OPEN-APPEAL"].includes(data.status)) && UserStatusAuth.value.includes("OPEN") && useraction === "PDA-DECISION"){
            return true;
        }
        else if(isviewOnly.value === false && ['PDA-DECISION','PDA-DECISION-APPEAL'].includes(data.status) && UserStatusAuth.value.includes(data.status) && useraction === "PDA-APPROVAL"){
            return true;
        }
        else if( isviewOnly.value === false && ['ISSUED','ISSUED-REJECT','ISSUED-APPEAL'].includes(data.status) && UserStatusAuth.value.includes("ISSUED") && useraction === "RECEIVER-ACT") {
            return true;
        }
        else if( isviewOnly.value === false &&  (data.status === 'ISSUED-REJECTED (WA)' || data.status === 'ACTION-ISSUED')
        && UserStatusAuth.value.includes(data.status) && useraction === "RECEIVER-APPROVAL"){
            return true;
        }
        else if(isviewOnly.value === false &&  data.status === 'ANALYZE' && UserStatusAuth.value.includes(data.status) && useraction === "PDA-REVIEW") {
            return true;
        }
        else if(isviewOnly.value === false && data.status === 'REVIEW' && UserStatusAuth.value.includes(data.status) && useraction === "REVIEWER-ACTION") {
            return true;
        }
        else if(isviewOnly.value === false && isSpAdmin.value === true && useraction === "ADMIN-EDIT"){
            return true;
        }
        else{
            return false;
        }
    }
};

const onClicEditSpAdmin = async (formNumber,useraction) => {
    selectedFormNo.value = formNumber;
    const jsonArray = issuFeedbackContent.value.filter(item => item.formNo === formNumber);
    if(jsonArray){
        const sttsFnd = jsonArray[0].statusOfFinding;
        if(sttsFnd){
            const cartype = StatusOfFindingoptions.value.find(option => option.id === sttsFnd);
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
const onClickAction = async (formNumber,formType,useraction) => {
    store.dispatch('updateIssueData', { FormNumber: formNumber, userAction: useraction });

    // const payload = {
    //   FormNumber: formNumber,
    //   FormType: formType,
    //   userAction: useraction,
    
    // };

    // store.dispatch('updateIssueData', payload);

    if(formType == "NCR" || formType == "QFR" || formType == "PNR" || formType == "CAR")
    {
    router.push({ name: 'issueSubmission' });
    }
    else{
    router.push({ name: 'DynamicNewForm' });
    }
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
    { field: 'reviewMethod', header: t('issueFeedbckRpt.reviewMethod'), sortable: true }
]);

const selectedColumns = computed(() => {
    return columns.value.map(col => col.field);
});
const filteredColumns = ref([]);
const onSelectddlColToShowChange = computed(() => {
    const colmselectd = JSON.stringify(filteredColumns.value);
    localStorage.setItem('ColToShow', colmselectd);
});


const getDefToShow = async () => {
    const storedColumns = JSON.parse(localStorage.getItem('ColToShow'));
    // if(storedColumns != null){
        if(storedColumns != null){
            filteredColumns.value = storedColumns;
        }else{
            const defaultColumns = ([
                { field: 'dept', header: t('issueFeedbckRpt.dept'), sortable: true },
                { field: 'vendorDesc', header: t('issueFeedbckRpt.vendorDesc'), sortable: true },
                { field: 'materialDesc', header: t('issueFeedbckRpt.materialDesc'), sortable: true },
                { field: 'ncDescription', header: t('issueFeedbckRpt.nCDescription'), sortable: true },
                // { field: 'procecessGrpCode', header: t('issueFeedbckRpt.procecessGrpCode'), sortable: true },
                { field: 'tttlQty', header: t('issueFeedbckRpt.tttlQty'), sortable: true },
                { field: 'ncQty', header: t('issueFeedbckRpt.ncQty'), sortable: true },
                { field: 'samplingCheck', header: t('issueFeedbckRpt.samplingCheck'), sortable: true },
                // { field: 'ncRatio', header: t('issueFeedbckRpt.ncRatio'), sortable: true },
                { field: 'pdaAprovalDate', header: t('issueFeedbckRpt.pDAAprovalDate'), format: 'formatDatefull', sortable: true },
                // { field: 'ncCategory', header: t('issueFeedbckRpt.nCCategory'), sortable: true },
                // { field: 'detectionDate', header: t('issueFeedbckRpt.detectionDate'), format: 'formatDate', sortable: true },
                // { field: 'pdaActionImmAct', header: t('issueFeedbckRpt.pDAActionImmAct'), sortable: true }, 
                // { field: 'materialCode', header: t('issueFeedbckRpt.materialCode'), sortable: true },
                { field: 'status', header: t('issueFeedbckRpt.status'), sortable: true },
                // { field: 'acknowledgeBy', header: t('issueFeedbckRpt.acknowledgeBy'), sortable: true },
                // { field: 'acknowledgeByname', header: t('issueFeedbckRpt.acknowledgeByname'), sortable: true }, 
                // { field: 'reviewByName', header: t('issueFeedbckRpt.reviewByName'), sortable: true },
                // { field: 'reviewDate', header: t('issueFeedbckRpt.reviewDate'), format: 'formatDate', sortable: true },
                // { field: 'dept', header: t('issueFeedbckRpt.dept'), sortable: true },
                // { field: 'issueBy', header: t('issueFeedbckRpt.issueBy'), sortable: true },
            ]);
            filteredColumns.value = defaultColumns;
            localStorage.setItem('ColToShow', JSON.stringify(defaultColumns));
        }
    // }
}

const getGlobalsetting = async (settingid) => {

    const data = {
        plant: store.getters['auth/getUserPlant'],
        settingID: settingid,
        system: "CAR",
    }
    return await store.dispatch('common/GetGlobalsetting', data);

}

const GetFormAuthorize = async () => {
    if(store.getters['auth/getUserPlant']){
        const data = {
            plant: store.getters['auth/getUserPlant'],
            userId:store.getters['auth/getUserId'],
            FormId: ['ISSUEFEEDBACKRPT'],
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

const GetisSpAdmin = async () => {
    if(store.getters['auth/getUserPlant']){
        const data = {
            plant: store.getters['auth/getUserPlant'],
            userId:store.getters['auth/getUserId'],
            FormId: ['ISSUEFEEDBACKRPT'],
        }

        const result = await store.dispatch('common/GetisSpAdmin', data);
        if(result !== null){
            isSpAdmin.value = result;
        }
    }
}

onBeforeMount(async () => {
    try {
        //prevent calling api for menu before login
        if (!store.getters['auth/isLoggedIn']) return;
        await GetFormAuthorize();
        await GetisSpAdmin();

    }
    catch (e) {
        toast.error(e.message)
    }
});

onMounted(async () => {
    if(store.getters['auth/getUserPlant']){
        await IsvendorAllowAllDataToAcc();
        await pageinit();
        await getDefToShow();
        await loadFormData();
        const getFromMenu = localStorage.getItem("FromMenu");
        if(getFromMenu !== null){
            GetData(1);
        }
        modalEdit.value = new Modal(document.getElementById('editModal'));
        const StatusOfFindingOption = await getGlobalsetting('StatusOfFindingOption');
        if(StatusOfFindingOption != null){
            StatusOfFindingoptions.value = StatusOfFindingOption.map((item) => {
                return { id: item.settingValue, text: item.settingValue };
            });
            const defaultselec = StatusOfFindingoptions.value.find(option => option.id === 'Non Conformance');
            if (!defaultselec) {
                const opt = { id: defaultselec, text: `${defaultselec}` };
                StatusOfFindingoptions.value.push(opt);
                selectedStatusOfFinding.value = opt;
            } else {
                selectedStatusOfFinding.value = defaultselec;
            }
        }
    }
});


watch(filteredColumns, (newVal) => {
  localStorage.setItem('ColToShow', JSON.stringify(newVal))
}, { deep: true })


onUnmounted(() => {
});

const pageinit = async () => {
    const usrSttsAuth= await getUserStatusAuthorize();
    if(usrSttsAuth){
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
    if(store.getters['auth/getUserDept'] !== "VEND"){
        await GetSystemDeptVsUser();
        await getProductAuth();
        await GetDeptListFilter();
        await getFormNumber();
        await getProcGrp();
        await getProduct();
        await getModel();
        await getMatType();
        await getVendor();
    }
    else if(vendorAllowAllDataToAcc.value){
        if(store.getters['auth/getUserDept'] == "VEND"){
        await GetSystemDeptVsUser();
        await getProductAuth();
        await GetDeptListFilter();
        await getFormNumber();
        await getProcGrp();
        await getProduct();
        await getModel();
        await getMatType();
        await getVendor();
        }
    }
    else{
        productAuthList.value.push("ALL");
        SuppOrDeptoptions.value.push("VEND");

        const vendorId = store.getters['auth/getVendorcode'];
        const vendordesc = store.getters['auth/getVendorname'];
        const vendorOpt = Vendoroptions.value?.find(option => option.id === vendorId);
        if (!vendorOpt) {
            const newvendorOpt = { id: vendorId, text: `${vendorId+ ` - ` + vendordesc}`,vendDesc:`${vendordesc}` };
            Vendoroptions.value.push(newvendorOpt);
            selectedVendor.value = [newvendorOpt];
        } else {
            selectedVendor.value = vendorOpt;
        }

        await getFormNumber();
        await getProcGrp();
        await getModel();
        await getMatType();
    }

    await initializeFormTypeDropdownOptions();

    selectedStatus.value = [];
    statusOption.value = [
    { id: 'DRAFT-SUBMIT', text: 'DRAFT-SUBMIT'},
    { id: 'SUBMITED', text: 'SUBMITED' },
    { id: 'SUBMITED-APPEAL', text: 'SUBMITED-APPEAL' },
    { id: 'SUBMITED-REJECT', text: 'SUBMITED-REJECT' },
    { id: 'RE-SUBMIT', text: 'RE-SUBMIT' },
    { id: 'RE-SUBMIT-APPEAL', text: 'RE-SUBMIT-APPEAL' },
    { id: 'OPEN', text: 'OPEN' },
    { id: 'OPEN-REJECT', text: 'OPEN-REJECT' },
    { id: 'OPEN-APPEAL', text: 'OPEN-APPEAL' },
    { id: 'PDA-DECISION', text: 'CAR ISSUING' },
    { id: 'PDA-DECISION-APPEAL', text: 'DECISION-APPEAL' },
    { id: 'ACTION-ISSUED', text: 'ACTION-ISSUED' },
    { id: 'ISSUED', text: 'ISSUED' },
    { id: 'ISSUED-REJECT', text: 'ISSUED-REJECT' },
    { id: 'ISSUED-APPEAL', text: 'ISSUED-APPEAL' },
    { id: 'ANALYZE', text: 'ANALYZE' },
    { id: 'VOID', text: 'VOID' },
    { id: 'REJECT', text: 'REJECT' },
    { id: 'REVIEW', text: 'REVIEW' },
    { id: 'NOT EFFECTIVE', text: 'NOT EFFECTIVE' },
    { id: 'COMPLETE', text: 'COMPLETE' },
    ];

    selectedmainStatus.value = [];
    mainstatusOption.value = [
    { id: 'CAR RAISE', text: 'CAR RAISE' },
    { id: 'OPEN', text: 'OPEN' },
    { id: 'PENDING APPROVAL', text: 'PENDING APPROVAL' },
    { id: 'CLOSED', text: 'CLOSED' },
    ];

    DateTypeOption.value = [
    { id: 'DetectionDate', text: t('issueFeedbckRpt.detectionDate') },
    { id: 'EffectiveDate', text: t('issueFeedbckRpt.effectivedate') },
    { id: 'IssueDate', text: t('issueFeedbckRpt.issueDate') },
    { id: 'IssueUpdatedDate', text: t('issuesubmission.acknowledgeApprOn') },
    { id: 'ReceiveAprovalDate', text: t('issuesubmission.actionApprovedOn') },
    { id: 'PDAReviewDate', text: t('issuesubmission.approveDate') },
    ];
    selectedDateType.value ={ id: 'DetectionDate', text: t('issueFeedbckRpt.detectionDate') };
    await getDefToShow();

    const DefDataShow = await getGlobalsetting('DefDataShow');
    if(DefDataShow != null ){
        setDefDataShow.value = DefDataShow[0].settingValue;
        const todaydt = new Date();
        todaydt.setMonth(todaydt.getMonth() - setDefDataShow.value);
        selectedFromDate.value = todaydt;

        selectedToDate.value = new Date();
    }

    if(ReportParam.value){
        const sttsID = ReportParam.value?.paramStatus;
        const formTypeID = ReportParam.value?.formType;
        if(sttsID){
            if(sttsID === 'SUBMITED' || sttsID === 'SUBMITED-REJECT' || sttsID === 'SUBMITED-APPEAL' || sttsID === 'RE-SUBMIT' || sttsID ==='DRAFT-SUBMIT'){
                const opt = statusOption.value.filter(option => option.id === 'SUBMITED' || option.id === 'SUBMITED-REJECT' || option.id === 'SUBMITED-APPEAL' || option.id === 'RE-SUBMIT'|| option.id === 'RE-SUBMIT-APPEAL'|| option.id === 'DRAFT-SUBMIT');
                selectedStatus.value = opt;
            }
            else if(['OPEN','OPEN-REJECT','OPEN-APPEAL'].includes(sttsID)){
                const opt = statusOption.value.filter(option => option.id === 'OPEN' || option.id === 'OPEN-REJECT'|| option.id === 'OPEN-APPEAL');
                selectedStatus.value = opt;
            }
            else if(['PDA-DECISION','PDA-DECISION-APPEAL'].includes(sttsID)){
                const opt = statusOption.value.filter(option => option.id === 'PDA-DECISION' || option.id === 'PDA-DECISION-APPEAL');
                selectedStatus.value = opt;
            }
            else if(['ISSUED','ISSUED-REJECT','ISSUED-APPEAL'].includes(sttsID)){
                const opt = statusOption.value.filter(option => option.id === 'ISSUED' || option.id === 'ISSUED-REJECT'|| option.id === 'ISSUED-APPEAL');
                selectedStatus.value = opt;
            }
            else{
                const opt = statusOption.value.find(option => option.id === sttsID);
                selectedStatus.value = [opt];
            }

            if(['SUBMITED','SUBMITED-REJECT','RE-SUBMIT'
            ,'OPEN','OPEN-REJECT','OPEN-APPEAL'
            ,'PDA-DECISION','PDA-DECISION-APPEAL'
            ,'ISSUED','ISSUED-REJECT'].includes(sttsID)){
                const mainsttsopt = mainstatusOption.value.filter(option => option.id === 'CAR RAISE');
                selectedmainStatus.value = mainsttsopt;
            }
            else if(['ACTION-ISSUED','ANALYZE'].includes(sttsID)){
                const mainsttsopt = mainstatusOption.value.filter(option => option.id === 'OPEN');
                selectedmainStatus.value = mainsttsopt;
            }
            else if(['REVIEW'].includes(sttsID)){
                const mainsttsopt = mainstatusOption.value.filter(option => option.id === 'PENDING APPROVAL');
                selectedmainStatus.value = mainsttsopt;
            }
            else if(['COMPLETE','NOT EFFECTIVE'].includes(sttsID)){
                const mainsttsopt = mainstatusOption.value.filter(option => option.id === 'CLOSED');
                selectedmainStatus.value = mainsttsopt;
            }

            // add param Form Type before get data
            if(formTypeID){
                const _formType = formTypeOption.value.filter(option => option.id === formTypeID);
                selectedFormType.value = _formType;
            }

            await GetData(1);
            store.dispatch('sendParamDashboardToReport', { paramStatus: null });
        }
    }
}

const totalRecords =ref(0);
const GetData = async (pageNumber = 1) => {
    const getFromMenu = localStorage.getItem("FromMenu");
    const getPreviousData = localStorage.getItem('PreviousData');
    // if(window.history.length > 1 && getFromMenu === "null"){
        if(getPreviousData !== null && getFromMenu === "Valid"){
        // localStorage.removeItem("FromMenu"); 
        // localStorage.setItem("FromMenu","true"); 
    // if (getPreviousData) {
        // Parse the stored data from JSON
    //     const PreviousData = JSON.parse(getPreviousData);
    

    //         var colmn = [{
    //         data: 'FormNo',
    //         name: null,
    //         searchable: true,
    //         orderable: true,
    //         search: {
    //             value: '',
    //             regex: 'false',
    //         },
    //     }];
    //     var order = [{
    //         column: 0,
    //         dir: 'asc',
    //     }];

    //     var payload = {
    //         Userid : store.getters['auth/getUserId'],
    //         Plant: store.getters['auth/getUserPlant'],
    //         UserDept : store.getters['auth/getUserDept'],
    //         UserVendor : store.getters['auth/getVendorcode'],
    //         formType: PreviousData.formType,
    //         formNumber: PreviousData.formNumber,
    //         status: PreviousData.status,
    //         mainstatus: PreviousData.mainstatus,
    //         dept: PreviousData.dept,
    //         processGrp: PreviousData.processGrp,
    //         product: PreviousData.product,
    //         model: PreviousData.model,
    //         mattype: PreviousData.mattype,
    //         material: PreviousData.material,
    //         vendor: PreviousData.vendor,
    //         datetype: PreviousData.datetype,
    //         fromdate: PreviousData.fromdate,
    //         todate: PreviousData.todate,
    //         deptAuthList: PreviousData.deptAuthList,
    //         productAuthList: PreviousData.productAuthList,
    //         columns: PreviousData.columns,
    //         order: PreviousData.order,
    //         PageSize: PreviousData.PageSize,
    //         pageNumber : PreviousData.pageNumber,
    //         sortField: PreviousData.sortField,  
    //         sortOrder: PreviousData.sortOrder
    //     };
    // }
    //     localStorage.setItem('PreviousData', JSON.stringify(payload));

    //     var result = await store.dispatch('ism/GetDataReport', payload);
    //     if(result){
    //         result = JSON.parse(result.data);
    //         if(result.success ==true){
    //             result = result.content;
    //             totalRecords.value =result.totrecord
    //             issuFeedbackContent.value = result.maindata;
    //             activeTab.value = 'tab1';
    //         }
    //         else{
    //             toast.success(result.message);
    //         }
    //     }
    // }else if(getFromMenu === null){
    //         const getFromMenu = localStorage.getItem("FromMenu");
    // if(window.history.length > 1 && getFromMenu === "done"){
     const getPreviousData = localStorage.getItem('PreviousData');
    //   localStorage.setItem('FromMenu',"Valid");
        // localStorage.removeItem("FromMenu"); 
    // if (getPreviousData) {
        // Parse the stored data from JSON
        const PreviousData = JSON.parse(getPreviousData);
    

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

        var payload = {
            Userid : store.getters['auth/getUserId'],
            Plant: store.getters['auth/getUserPlant'],
            UserDept : store.getters['auth/getUserDept'],
            UserVendor : store.getters['auth/getVendorcode'],
            formType: selectedFormType.value? selectedFormType.value.id : PreviousData.formType,
            formNumber: PreviousData.formNumber,
            status: PreviousData.status,
            mainstatus: PreviousData.mainstatus,
            dept: PreviousData.dept,
            processGrp: PreviousData.processGrp,
            product: PreviousData.product,
            model: PreviousData.model,
            mattype: PreviousData.mattype,
            material: PreviousData.material,
            vendor: PreviousData.vendor,
            datetype: PreviousData.datetype,
            fromdate: PreviousData.fromdate,
            todate: PreviousData.todate,
            deptAuthList: PreviousData.deptAuthList,
            productAuthList: PreviousData.productAuthList,
            columns: PreviousData.columns,
            order: PreviousData.order,
            PageSize: PreviousData.PageSize,
            pageNumber : pageNumber,
            sortField: PreviousData.sortField,  
            sortOrder: PreviousData.sortOrder
        };

        if(PreviousData.formType){
            if(selectedFormType.value === null)
                selectedFormType.value = PreviousData.formType.map(formTypeId => {
                return formTypeOption.value.find(option => option.id === formTypeId);
            });
        }
        if(PreviousData.formNumber){
                selectedFormNumber.value = PreviousData.formNumber.map(formNumberId => {
                return FormNumberOption.value.find(option => option.id === formNumberId);
            });
        }
        if(PreviousData.status){
                selectedStatus.value = PreviousData.status.map(statusId => {
                return statusOption.value.find(option => option.id === statusId);
            });
        }
        if(PreviousData.mainstatus){
                selectedmainStatus.value = PreviousData.mainstatus.map(statusId => {
                return mainstatusOption.value.find(option => option.id === statusId);
            }).filter(Boolean);
        }
        if(PreviousData.dept){
                selectedDept.value = PreviousData.dept.map(deptId => {
                return deptOption.value.find(option => option.id === deptId);
            });
        }
        if(PreviousData.processGrp){
                selectedProcGrp.value = PreviousData.processGrp.map(Id => {
                return ProcGrpoptions.value.find(option => option.id === Id);
            }); 
        }
        if(PreviousData.product){
                selectedProduct.value = PreviousData.product.map(Id => {
                return Productoptions.value.find(option => option.id === Id);
            }); 
        }
        if(PreviousData.model){
                selectedModel.value = PreviousData.model.map(Id => {
                return Modeloptions.value.find(option => option.id === Id);
            }); 
        }
        if(PreviousData.mattype){
                selectedMatType.value = PreviousData.mattype.map(Id => {
                return MatTypeoptions.value.find(option => option.id === Id);
            }); 
        }
        if(PreviousData.material){
                selectedMatCode.value = PreviousData.material.map(Id => {
                return MatCodeoptions.value.find(option => option.id === Id);
            }); 
        }
        if(PreviousData.vendor){
                selectedVendor.value = PreviousData.vendor.map(Id => {
                return Vendoroptions.value.find(option => option.id === Id);
            }); 
        }
        if(PreviousData.datetype){
            selectedDateType.value.id = PreviousData.datetype;
        }
        if(PreviousData.fromdate){
            selectedFromDate.value = PreviousData.fromdate;
        }
        if(PreviousData.todate){
            selectedToDate.value = PreviousData.todate;
        }
    
        var result = await store.dispatch('ism/GetDataReport', payload);
        if(result){
            result = JSON.parse(result.data);
            if(result.success ==true){
                result = result.content;
                totalRecords.value =result.totrecord
                issuFeedbackContent.value = result.maindata;
                activeTab.value = 'tab1';
            }
            else{
                toast.success(result.message);
            }
        }
    // }
    }else{
    localStorage.setItem("FromMenu","Valid"); 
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

        let _formType,_formNumber,_status,_mainstatus,_dept,_processGrp,_product,_model,_mattype,_material,_vendor,_datetype,_fromdate,_todate;
        if(selectedFormType.value){
            // _formType = selectedFormType.value.map(option => option.id);
            _formType = selectedFormType.value.id;

        }
        if(selectedFormNumber.value){
            _formNumber = selectedFormNumber.value.map(option => option.id);
        }
        if(selectedStatus.value){
            _status = selectedStatus.value.map(option => option.id);
        }
        if(selectedmainStatus.value){
            _mainstatus = selectedmainStatus.value.map(option => option.id);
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
            Userid : store.getters['auth/getUserId'],
            Plant: store.getters['auth/getUserPlant'],
            UserDept : store.getters['auth/getUserDept'],
            UserVendor : store.getters['auth/getVendorcode'],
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
            pageNumber : pageNumber,
            sortField: sortField.value,  
            sortOrder: sortOrder.value
        };
        
        localStorage.setItem('PreviousData', JSON.stringify(payload));

        var result = await store.dispatch('ism/GetDataReport', payload);
        if(result){
            result = JSON.parse(result.data);
            if(result.success ==true){
                result = result.content;
                totalRecords.value =result.totrecord
                issuFeedbackContent.value = result.maindata;
                activeTab.value = 'tab1';
            }
            else{
                toast.success(result.message);
            }
        }
    }
}

const ResetData = async () => {

const DefDataShow = await getGlobalsetting('DefDataShow');
if (DefDataShow != null) {
    setDefDataShow.value = DefDataShow[0].settingValue;

    const defaultFromDate = new Date();
    defaultFromDate.setMonth(defaultFromDate.getMonth() - setDefDataShow.value);

    selectedFromDate.value = defaultFromDate;
    selectedToDate.value = new Date();
}

// Reset semua field lainnya
selectedFormType.value = '',
selectedFormNumber.value = '',
selectedStatus.value = '',
selectedDept.value = '',
selectedProcGrp.value = '',
selectedProduct.value = '',
selectedModel.value = '',
selectedMatType.value = '',
selectedMatCode.value = '',
selectedVendor.value = '',
selectedDateType.value = '';
}

const isPreviewable = (fileExt) => {
    const previewableExtensions = ['pdf', 'jpg', 'jpeg', 'png', 'gif', 'bmp', 'svg'];
    return previewableExtensions.includes(fileExt.toLowerCase());
};

const FilePreview = async (flpath,flname,flext) => {
    const data = {
        plant: store.getters['auth/getUserPlant'],
        filepath: flpath,
        filename: flname,
        fileExt: flext,
    }

    return await store.dispatch('ifbr/FilePreview', data);
}

const FileDownload = async (flpath,flname,flext) => {
    const data = {
        plant: store.getters['auth/getUserPlant'],
        filepath: flpath,
        filename: flname,
        fileExt: flext,
    }

    return await store.dispatch('ifbr/FileDownload', data);
}

const fetchDataAndExport = () => {
    const wb = XLSX.utils.book_new();
    const wsData = issuFeedbackContent.value.map((row) => {
        let dynamicRow = {
            "Form Type": row.formType,
            "Form No": row.formNo,
        };

        filteredColumns.value.forEach((col) => {
            const field = col.field;
            const header = col.header;
            dynamicRow[header] = row[field];
        });
        return dynamicRow;
    });

    const ws = XLSX.utils.json_to_sheet(wsData);
    XLSX.utils.book_append_sheet(wb, ws, "Issue Feedback Report");
    XLSX.writeFile(wb, `IssueFeedbackReport_${new Date().toISOString().split('T')[0]}.xlsx`);
};

const ProcessUpdate = async () => {
    if((selectedStatusOfFinding.value !== undefined ? selectedStatusOfFinding.value : null) === null){
        toast.warning('Please Select Status Of Finding');
    }
    else{
        var data = new FormData();
        let url= 'ifbr/ProcessUpdate';
        data.append('StatusOfFinding', selectedStatusOfFinding.value?.id);
        data.append('UserId', store.getters['auth/getUserId']);
        data.append('UserName', store.getters['auth/getUserName']);
        data.append('UserPlant', store.getters['auth/getUserPlant']);
        data.append('FormNo', selectedFormNo.value !== undefined ? selectedFormNo.value : null);

        var result = await store.dispatch(url, data);
        if(result){
            if(result.success ==true){
                Swal.fire({
                    title: 'Success!',
                    text: result.message,
                    icon: 'success',
                    confirmButtonText: 'OK',
                    allowOutsideClick: false
                }).then((result) => {
                    GetData(1);
                    modalEdit.value.hide();
                });
            }
            else{
                toast.error(result.message);
            }
        }
    }
}

const vendorAllowAllDataToAcc =ref(false)
const IsvendorAllowAllDataToAcc = async () => {
    if(store.getters['auth/getUserPlant']){
        const data = {
            Userid: store.getters['auth/getUserId']
        }

        const result = await store.dispatch('ifbr/AllowAllDataToAcc', data);
        if(result != null){
            vendorAllowAllDataToAcc.value = result.content
        }
    }
}

watch(selectedFormType,(newValue, oldValue) => {
    if(lastActiveDropdown.value ==='ddlFormTypeData')
    {
        GetData(1)
    }else{
        
    } deep: true
})

// watch([
//   selectedFormType,
//   selectedFormNumber,
//   selectedStatus,
//   selectedmainStatus,
//   selectedDept,
//   selectedProcGrp,
//   selectedProduct,
//   selectedModel,
//   selectedMatType,
//   selectedMatCode,
//   selectedVendor,
//   selectedDateType,
//   selectedFromDate,
//   selectedToDate,
//   tablerowsPerPage
// ], (newValue, oldValue) => {
//   debugger

//  var colmn = [{
//             data: 'FormNo',
//             name: null,
//             searchable: true,
//             orderable: true,
//             search: {
//                 value: '',
//                 regex: 'false',
//             },
//         }];
//         var order = [{
//             column: 0,
//             dir: 'asc',
//         }];


//   const getIds = (value) => {
//     if (!value) return null;
//     if (Array.isArray(value)) {
//       return value.map(option => option?.id).filter(Boolean);
//     }
//     return value.id;
//   };

//   var payload = {
//     Userid: store.getters['auth/getUserId'],
//     Plant: store.getters['auth/getUserPlant'],
//     UserDept: store.getters['auth/getUserDept'],
//     UserVendor: store.getters['auth/getVendorcode'],

//     formType: getIds(selectedFormType.value),
//     formNumber: getIds(selectedFormNumber.value),
//     status: getIds(selectedStatus.value),
//     mainstatus: getIds(selectedmainStatus.value),
//     dept: getIds(selectedDept.value),
//     processGrp: getIds(selectedProcGrp.value),
//     product: getIds(selectedProduct.value),
//     model: getIds(selectedModel.value),
//     mattype: getIds(selectedMatType.value),
//     material: getIds(selectedMatCode.value),
//     vendor: getIds(selectedVendor.value),
//     datetype: getIds(selectedDateType.value),

//     // Date values
//     fromdate: selectedFromDate.value ? selectedFromDate.value : null,
//     todate: selectedToDate.value ? selectedToDate.value : null,

//     deptAuthList: SuppOrDeptoptions.value,
//     productAuthList: productAuthList.value,
//     columns: colmn,
//     order: order,
//     PageSize: tablerowsPerPage.value,
//     // pageNumber: pageNumber,
//     sortField: sortField.value,
//     sortOrder: sortOrder.value
//   };

//   localStorage.setItem('PreviousData', JSON.stringify(payload));
// });

watch(tablerowsPerPageOption.value,(newValue, oldValue) => {
    showentriesChange(); deep: true
});

const setLastActive = (dropdownId) => {
      lastActiveDropdown.value = dropdownId;
}

const currentPage = ref(1);
const onPage = (event) => {
    // event object contains:
    // event.page: 0-based index of the new page
    // event.first: index of the first record on the new page
    // event.rows: the new rows per page
    // event.pageCount: total number of pages

    const newPageNumber = event.page + 1; // Convert to 1-based page number for backend
    currentPage.value = newPageNumber;
    // const newPageSize = event.rows;

    // Update the reactive variable for rowsPerPage if it changed from the dropdown
    // if (tablerowsPerPage.value !== newPageSize) {
    //     tablerowsPerPage.value = newPageSize;
    // }

    // Call the GetData function with the new pagination parameters
    GetData(newPageNumber);
};

const onSort = (event) => {
    // event.sortField and event.sortOrder are automatically
    // updated in the `sortField` and `sortOrder` refs due to v-model binding.
    // Now, call GetData to re-fetch the current page with new sort parameters.
    GetData(currentPage.value); // Pass the current page number
};

const localStorageKey = 'HomeFormTypeFilter';

const loadFormData = () => {
    const storedData = localStorage.getItem(localStorageKey);
    selectedFormType.value = storedData ? JSON.parse(storedData) : null; 
    return storedData ? JSON.parse(storedData) : null; 
};

</script>