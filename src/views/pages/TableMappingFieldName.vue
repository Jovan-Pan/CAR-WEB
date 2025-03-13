<template>
    <div class="layout-px-spacing">
        <teleport to="#breadcrumb">
            <ul class="navbar-nav flex-row">
                <li>
                    <div class="page-header">
                        <nav class="breadcrumb-one" aria-label="breadcrumb">
                            <ol class="breadcrumb">
                                <li class="breadcrumb-item active" aria-current="page"><span>TableMappingFieldName</span></li>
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
                                <div v-if="searchTriggered" id="divResult" style="margin-left :20px;">
                                            <label style="margin-top:0;">{{ $t('Masterdata.Searchresultfor') }} </label>
                                            <a>
                                                <b v-if="SearchValue.trim()">[{{ SearchValue }}]</b>
                                                <b v-if="SearchADVFNValue?.id.trim()">{{ $t('TableMappingFieldName.FieldName') }} [{{ SearchADVFNValue?.id }}]</b>
                                                <b v-if="SearchADVUIDValue.trim()">{{ $t('TableMappingFieldName.UIDisplay') }} [{{ SearchADVUIDValue }}]</b>
                                                <b v-if="SearchADVLANGValue?.text?.trim()">{{ $t('TableMappingFieldName.Language') }} [{{ SearchADVLANGValue?.text }}]</b>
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
                                <DataTable ref=dt :value="tableData" :filters="filters" filterDisplay="row" paginator :rows="rowsPerPage"
                                            :paginatorTemplate="customPaginatorTemplate" class="small-input" dataKey="id"
                                            :currentPageReportTemplate="
                                             $t('showing') + ' {first} ' +
                                             $t('to') + ' {last} ' +
                                             $t('of') + ' {totalRecords} ' +
                                             $t('Masterdata.entries')
                                           "
                                            tableStyle="min-width: 100%" :rowClass="rowClass" >
                                            <Column field="NO" :header="$t('TableMappingFieldName.no')" sortable style="max-width: 5rem" />
                                            <Column field="Plant" :header="$t('TableMappingFieldName.Plant')" sortable  >
                                                <template #filter>
                                                    <InputText v-model="filters['Plant'].value" :placeholder="$t('TableMappingFieldName.filterPlant')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="FieldName" :header="$t('TableMappingFieldName.FieldName')" sortable  >
                                                <template #filter>
                                                    <InputText v-model="filters['FieldName'].value" :placeholder="$t('TableMappingFieldName.filterfieldname')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="UIDisplay" :header="$t('TableMappingFieldName.UIDisplay')" sortable  >
                                                <template #filter>
                                                    <InputText v-model="filters['UIDisplay'].value" :placeholder="$t('TableMappingFieldName.filterUIDisplay')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="Language" :header="$t('TableMappingFieldName.Language')" sortable  >
                                                <template #filter>
                                                    <InputText v-model="filters['Language'].value" :placeholder="$t('TableMappingFieldName.filterLanguage')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="CreatedBy" :header="$t('TableMappingFieldName.createdBy')" sortable  v-if="ShowAllColumns">
                                                <template #filter>
                                                    <InputText v-model="filters['CreatedBy'].value" :placeholder="$t('TableMappingFieldName.filtercreatedBy')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="CreatedByName" :header="$t('TableMappingFieldName.CreatedByName')" sortable  v-if="ShowAllColumns">
                                                <template #filter>
                                                    <InputText v-model="filters['CreatedByName'].value" :placeholder="$t('TableMappingFieldName.filterCreatedByName')" class="small-input" />
                                                </template>
                                            </Column>
                                            <Column field="CreatedDate" :header="$t('TableMappingFieldName.createdDate')" sortable  v-if="ShowAllColumns">
                                                <template #filter>
                                                    <InputText v-model="filters['CreatedDate'].value" :placeholder="$t('TableMappingFieldName.filtercreatedDate')" class="small-input" />
                                                </template>
                                            </Column>
                                            <Column field="UpdatedBy" :header="$t('TableMappingFieldName.UpdatedBy')" sortable  v-if="ShowAllColumns">
                                                <template #filter>
                                                    <InputText v-model="filters['UpdatedBy'].value" :placeholder="$t('TableMappingFieldName.FilterUpdatedBy')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="UpdatedByName" :header="$t('TableMappingFieldName.updatedByName')" sortable  v-if="ShowAllColumns">
                                                <template #filter>
                                                    <InputText v-model="filters['UpdatedByName'].value" :placeholder="$t('TableMappingFieldName.filterupdatedByName')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="UpdatedDate" :header="$t('TableMappingFieldName.UpdatedDate')" sortable  v-if="ShowAllColumns">
                                                <template #filter>
                                                    <InputText v-model="filters['UpdatedDate'].value" :placeholder="$t('TableMappingFieldName.FilterUpdatedDate')" class="small-input"/>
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
                                        <div class="col-md-12">
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="ddlFieldName">{{$t('DynamicFormConfiguration.FieldName')}} <span class="text-danger">*</span></label>
                                                </div>
                                                <div class="col-md-7">
                                                    <Multiselect id="ddlFieldName"
                                                    v-model="selectedFieldName"
                                                    :options="FieldNameoptions"
                                                    :multiple="false"
                                                    :close-on-select="true"
                                                    :preserve-selection="true"
                                                    :placeholder="$t('global.selectoptions')"
                                                    :noOptionsText="$t('global.nooptions')"
                                                    label="text"
                                                    track-by="id"
                                                    :allow-clear="true"
                                                    class="custom-multiselect"
                                                    @select="handleSelect"
                                                    :disabled="isReadOnlyFN"
                                                    >
                                                    <template #option="{ option, addTag }">
                                                        <span :class="{ 'disabled-option': option.$isDisabled }" :style="{ pointerEvents: option.$isDisabled ? 'none' : 'auto' }">
                                                        {{ option.text }}
                                                        </span>
                                                    </template>
                                                    <template #noResult>
                                                        {{$t('global.nomatchingData')}}
                                                    </template>
                                                    </Multiselect>
                                                    <p v-if="!isselectedFields" class="error-message">
                                                        {{$t('DynamicFormConfiguration.SlectFieldName')}}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="col-md-12">
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="UIDisplay">{{ $t('TableMappingFieldName.UIDisplay') }} <span class="text-danger">*</span></label>
                                                </div>
                                                <div class="col-md-7">
                                                    <InputText id="UIDisplay" type="text" v-model="selectedUIDisplay" class="input-field" maxlength="100"/>
                                                    <p v-if="!isProvideValue(selectedUIDisplay)" class="error-message">
                                                        {{$t('TableMappingFieldName.provTextboxUIDisplay')}}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                    <div class="col-md-12">
                                        <div class="row row-space">
                                            <div class="col-md-5">
                                                <label for="Language">{{ $t('TableMappingFieldName.Language') }} <span class="text-danger">*</span></label>
                                            </div>
                                            <div class="col-md-7">
                                                <Multiselect id="Language"
                                                v-model="selectedLanguage"
                                                :options="LanguageOptions"
                                                :multiple="false"
                                                :close-on-select="true"
                                                :preserve-selection="true"
                                                :placeholder="$t('global.selectoptions')"
                                                :noOptionsText="$t('global.nooptions')"
                                                label="text"
                                                track-by="id"
                                                :allow-clear="true"
                                                class="custom-multiselect"
                                                @select="handleSelect"
                                                :disabled="isReadOnlyFN"
                                                >
                                                <template #noResult>
                                                    {{$t('global.nomatchingData')}}
                                                </template>
                                                </Multiselect>
                                                <p v-if="!isProvideValue(selectedLanguage)" class="error-message">
                                                    {{$t('TableMappingFieldName.provTextboxLanguage')}}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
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
                                        <p>{{ $t('Masterdata.deletedata') }}</p> <!-- Message text -->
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
                                    <Button :label="$t('Masterdata.Yes')" icon="pi pi-check"  class="p-button-text p-button-outlined p-button-success" @click="DataPermDelete" />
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
                                
                                    <!-- <label for="FieldNameADV">{{ $t('TableMappingFieldName.FieldName') }}</label>
                                    <InputText id="FieldNameADV" type="text" v-model="SearchADVFNValue" @keydown.enter="SearchADVValueclick"/> -->

                                    <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="ddlFieldName">{{$t('DynamicFormConfiguration.FieldName')}} <span class="text-danger">*</span></label>
                                                </div>
                                                <div class="col-md-7">
                                                    <Multiselect id="ddlFieldName"
                                                        v-model="SearchADVFNValue"
                                                        :options="FieldNameoptionsADV"
                                                        :multiple="false"
                                                        :close-on-select="true"
                                                        :preserve-selection="true"
                                                        :placeholder="$t('global.selectoptions')"
                                                        :noOptionsText="$t('global.nooptions')"
                                                        label="text"
                                                        track-by="id"
                                                        :allow-clear="true"
                                                        class="custom-multiselect"
                                                        @select="handleSelect"
                                                        :disabled="isReadOnlyFN"
                                                        >
                                                        <template #noResult>
                                                            {{$t('global.nomatchingData')}}
                                                        </template>
                                                    </Multiselect>
                                                </div>
                                            </div>

                                    <label for="UIDisplay" class="mt-2">{{ $t('TableMappingFieldName.UIDisplay') }}</label>
                                    <InputText id="UIDisplay" type="text" v-model="SearchADVUIDValue" @keydown.enter="SearchADVValueclick" class="mb-3"/>
                                    <div class="col-md-12">
                                        <div class="row row-space">
                                            <div class="col-md-5">
                                                <label for="Language">{{ $t('TableMappingFieldName.Language') }} </label>
                                            </div>
                                            <div class="col-md-7">
                                                <Multiselect id="Language"
                                                v-model="SearchADVLANGValue"
                                                :options="LanguageOptions"
                                                :multiple="false"
                                                :close-on-select="true"                   
                                                :preserve-selection="true"
                                                :placeholder="$t('global.selectoptions')"
                                                :noOptionsText="$t('global.nooptions')"
                                                label="text"
                                                track-by="id"
                                                :allow-clear="true"
                                                class="custom-multiselect"
                                                @select="handleSelect"
                                                >
                                                <template #noResult>
                                                    {{$t('global.nomatchingData')}}
                                                </template>
                                                </Multiselect>
                                            </div>
                                        </div>
                                    </div>
                                    <!-- <label for="LanguageD">{{ $t('TableMappingFieldName.Language') }}</label>
                                    <InputText id="LanguageD" type="text" v-model="SearchADVLANGValue" @keydown.enter="SearchADVValueclick"/> -->
                                </div>
                                <div class="dialog-footer">
                                    <Button :label="$t('Masterdata.close')" icon="pi pi-times" class="p-button-text p-button-outlined p-button-danger"  @click="hideSearchADVDialog" />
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
                                            <Column field="Plant" :header="$t('TableMappingFieldName.Plant')" sortable  >
                                                <template #filter>
                                                    <InputText v-model="invalidDataFilters['Plant'].value" :placeholder="$t('TableMappingFieldName.Plant')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="FieldName" :header="$t('TableMappingFieldName.FieldName')" sortable  >
                                                <template #filter>
                                                    <InputText v-model="invalidDataFilters['FieldName'].value" :placeholder="$t('TableMappingFieldName.FieldName')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="UIDisplay" :header="$t('TableMappingFieldName.UIDisplay')" sortable  >
                                                <template #filter>
                                                    <InputText v-model="invalidDataFilters['UIDisplay'].value" :placeholder="$t('TableMappingFieldName.filterUIDisplay')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="Language" :header="$t('TableMappingFieldName.Language')" sortable  >
                                                <template #filter>
                                                    <InputText v-model="invalidDataFilters['Language'].value" :placeholder="$t('TableMappingFieldName.filterLanguage')" class="small-input"/>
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
                                    class ="p-button-text p-button-outlined p-button-danger"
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
    useMeta({ title: t('TableMappingFieldName') });

    import { ref,onBeforeMount,onMounted,onUnmounted,computed,watch } from 'vue';
    import DataTable from 'primevue/datatable';
    import Column from 'primevue/column';
    import Toolbar from 'primevue/toolbar';
    import Button from 'primevue/button';
    import InputText from 'primevue/inputtext';
    import { FilterMatchMode } from 'primevue/api';
    import { format } from 'date-fns';
    import { useConfirm } from 'primevue/useconfirm';
    import Multiselect from '@suadelabs/vue3-multiselect';
    import {exportToExcel} from '@/utils/excelUtils.js';
    import 'primeicons/primeicons.css'
    import * as XLSX from 'xlsx';
import TableMappingFieldName from '@/store/TableMappingFieldName';

    const store = useStore();
    const toast = useToast();
    const router = useRouter();
    const confirm = useConfirm();

    const isselectedFields = computed(() => {
    return selectedFieldName.value ||(!selectedFieldName.value ===false)
});

    const tableData = ref([]);
    const rowsPerPage = ref(100);
    const activeTab = ref('list');
    const dt = ref();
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
    const IsSuccess = ref(true);
    const editForm = ref({
    TableMappingFieldName : ''
    });

    const FieldNameoptions = ref([]);
    const FieldNameoptionsADV = ref([]);
    const selectedFieldName = ref(null); 
    const selectedUIDisplay = ref(null);
    const selectedLanguage = ref(null);
    const isReadOnlyFN =ref(null)
    
    const isviewOnly = ref(true);
    const SearchValue = ref('');
    const SearchADVFNValue = ref('');
    const SearchADVUIDValue = ref('');
    const SearchADVLANGValue = ref('');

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
         await GetTableMappingFieldName();
      }
    };

    const handleInput = async (event) => {
      // Convert the input value to lowercase and update v-model
      selectedLanguage = event.target.value.toLowerCase();
    }

    const hideInvalidDataDialog = () => {
        isInvalidDataDialogVisible.value = false;
        invalidDataTable.value = [];
        dataValidCount.value = 0;
        dataInvalidCount.value = 0;
    };

    const invalidDataFilters = ref({
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
        Plant: { value: null, matchMode: FilterMatchMode.CONTAINS },
        FieldName: { value: null, matchMode: FilterMatchMode.CONTAINS },
        UIDisplay: { value: null, matchMode: FilterMatchMode.CONTAINS },
        Language : { value: null, matchMode: FilterMatchMode.CONTAINS },
        ['Issue Remark']: { value: null, matchMode: FilterMatchMode.CONTAINS }
    });

    const filters = ref({
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
        Plant: { value: null, matchMode: FilterMatchMode.CONTAINS },
        FieldName: { value: null, matchMode: FilterMatchMode.CONTAINS },
        UIDisplay: { value: null, matchMode: FilterMatchMode.CONTAINS },
        Language : { value: null, matchMode: FilterMatchMode.CONTAINS },
        CreatedBy: { value: null, matchMode: FilterMatchMode.CONTAINS },
        CreatedByName: { value: null, matchMode: FilterMatchMode.CONTAINS },
        CreatedDate: { value: null, matchMode: FilterMatchMode.CONTAINS },
        UpdatedBy: { value: null, matchMode: FilterMatchMode.CONTAINS },
        UpdatedByName: { value: null, matchMode: FilterMatchMode.CONTAINS },
        UpdatedDate: { value: null, matchMode: FilterMatchMode.CONTAINS },
        delFlag: { value: null, matchMode: FilterMatchMode.CONTAINS },
    });

    const cancelEdit = () => {
        editForm.value = {  TableMappingFieldName :'' };
        selectedFieldName.value =''; 
        selectedUIDisplay.value ='';
        selectedLanguage.value ='';
        activeTab.value = 'list';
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
        debugger
        SearchValue.value='';
        GetTableMappingFieldName();
        
        const langText = (SearchADVLANGValue.value && typeof SearchADVLANGValue.value === 'object')
        ? (SearchADVLANGValue.value.text || '') // Ambil text jika ada
        : (SearchADVLANGValue.value || '');

        if ((SearchADVFNValue.value?.id || '').trim() !== '' || 
        (SearchADVUIDValue.value || '').trim() !== '' ||
        langText.trim() !== '') {
         searchTriggered.value = true;
        }
        else
        {
            searchTriggered.value = false;
        }
        hideSearchADVDialog();
    }

    const addNewRecord = () => {
        selectedFieldName.value =''; 
        selectedUIDisplay.value ='';
        selectedLanguage.value ='';
        isReadOnlyFN.value = false;
        isEditMode.value = false;
        activeTab.value = 'edit';
    };

    const editRecord = (record) =>{
        
        selectedFieldName.value = FieldNameoptions.value.find(option => option.text === record.FieldName);
        selectedUIDisplay.value = record.UIDisplay;
        selectedLanguage.value = LanguageOptions.value.find(option => option.text === record.Language);
        editForm.value.TableMappingFieldName = record.TableMappingFieldName;
        
        // selectedID.value = record.ID;
        isReadOnlyFN.value = true;
        selectedRecord = record;
        isEditMode.value = true;
        activeTab.value = 'edit';
    };

    const rowClass = (data) => {
        if (data.delFlag === true && includeDeleted.value) {
            return 'red-background';
        }
            return '';
    };

    // const selectedLanguage = ref('');
    const LanguageOptions = ref([]);
    const isProvideValue = (fieldname) => {
        let results = false;
        if(fieldname !== undefined && fieldname !== null && fieldname !== ''){
            results = true;
        }
        return results;
    }

    const validationBeforeSubmit = async () =>{
        let isDataValid = true;
        const UIDisplay = selectedUIDisplay.value;
        const Language = selectedLanguage.value?.text;

        if(!isProvideValue(selectedFieldName) || !isProvideValue(selectedFieldName.value.text) || !isProvideValue(UIDisplay) || !isProvideValue(Language)){
            isDataValid = false;
            //toast.warning($t('TableMappingFieldName.provMandatoryData'));
            toast.warning('Please provive mandatory data');
            return;
        }

        if(!isEditMode.value){
            // Only check when insert new data
            // checking does same data already exist
            const ResultData = await CheckExistingData();
            if (ResultData.length > 0) {
                isDataValid = false;
                toast.warning(`Data already exist !`);
                return;
            }
        }

        return isDataValid;
    }

    const saveEdit = async () => {
        let isDataValid = await validationBeforeSubmit();
        if(isDataValid){
            if (isEditMode.value) {
            await UpdateData();
            await GetTableMappingFieldName();
            activeTab.value = 'list';
            } else {
                await InsertNewData();
                if(IsSuccess)
                {
                    await GetTableMappingFieldName();
                    activeTab.value = 'list';
                }
            }
        }
    };

    const handleSearch = () => {
        if (SearchValue.value.trim() !== '') {
            searchTriggered.value = true;
            SearchADVFNValue.value ='';
            SearchADVUIDValue.value ='';
            SearchADVLANGValue.value ='';
            GetTableMappingFieldName();
        } else {
            searchTriggered.value = false;
            SearchADVFNValue.value ='';
            SearchADVUIDValue.value ='';
            SearchADVLANGValue.value ='';
            GetTableMappingFieldName();
        }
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

    const selectItem = async (item) => {
        selectedID.value = item.ID;
    }

    const exportInvalidDataXLSX = async () => {
    const ExcelJS = require('exceljs');
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Sheet1');

    const fileName = "TableMappingFieldName.xlsx";

    const getFilterValue = (filter) => (filter?.value ?? '').toString();
    const global = getFilterValue(invalidDataFilters.value.global);
    const Plant = getFilterValue(invalidDataFilters.value.Plant);
    const FieldName = getFilterValue(invalidDataFilters.value.FieldName);
    const UIDisplay = getFilterValue(invalidDataFilters.value.UIDisplay);
    const Language = getFilterValue(invalidDataFilters.value.Language);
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
            includesFilter(val.FieldName, FieldName) &&
            includesFilter(val.UIDisplay, UIDisplay) &&
            includesFilter(val.Language, Language) &&
            includesFilter(val['Issue Remark'], IssueRemark) &&
            (includesFilter(val.Plant, global) ||
            includesFilter(val.FieldName, global) ||
            includesFilter(val.UIDisplay, global) ||
            includesFilter(val.Language, global) ||
            includesFilter(val['Issue Remark'], global))
        );
    });

    const rowsToExport = filteredData.slice(0, rowsPerPageInvaliddata.value);

    // Prepare data rows
    const excelRows = [
        ["(Please Don't Delete Highlighted Row)", "", "", "", ""],
        ["Mandatory", "Mandatory", "Mandatory", "Mandatory", ""],
        ['int',"nvarchar(100)", "nvarchar(100)", "nvarchar(50)", ""],
        ['Plant','FieldName', 'UI Display', 'Language', 'Issue Remark'],
        ...rowsToExport.map(row => [
            row['Plant'] || '',
            row['FieldName'] || '',
            row['UIDisplay'] || '',
            row['Language'] || '',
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
    const worksheet = workbook.addWorksheet('Export');

    const fileName = "TableMappingFieldName.xlsx";

    if (tableData.value.length === 0) {
        toast.warning(t('No data available'));
        return;
    }

    const getFilterValue = (filter) => (filter.value ?? '').toString();
    const global = getFilterValue(filters.value.global);
    const Plant = getFilterValue(filters.value.Plant);
    const FieldName = getFilterValue(filters.value.FieldName);
    const UIDisplay = getFilterValue(filters.value.UIDisplay);
    const Language = getFilterValue(filters.value.Language);
    const CreatedBy = getFilterValue(filters.value.CreatedBy);
    const CreatedByName = getFilterValue(filters.value.CreatedByName);
    const CreatedDate = getFilterValue(filters.value.CreatedDate);
    const UpdatedBy = getFilterValue(filters.value.UpdatedBy);
    const UpdatedByName = getFilterValue(filters.value.UpdatedByName);
    const UpdatedDate = getFilterValue(filters.value.UpdatedDate);
    const delFlag = getFilterValue(filters.value.delFlag);
    const search = (SearchValue.value ?? '').toString();
    const SearchADVFN = (SearchADVFNValue.value?.id ?? '').toString();
    const SearchADVUID = (SearchADVUIDValue.value ?? '').toString();
    const SearchADVLANG = (SearchADVLANGValue.value?.text ?? '').toString();

    // Helper function for filtering
    function includesFilter(dataValue, filterValue) {
        if (!filterValue) return true;
        const lowerDataValue = (dataValue ?? '').toString().toLowerCase();
        const lowerFilterValue = filterValue.toLowerCase();
        return lowerDataValue.includes(lowerFilterValue);
    }

    var filteredData = tableData.value.filter(val => {
        return (
            includesFilter(val.Plant, Plant) &&
            includesFilter(val.FieldName, FieldName) &&
            includesFilter(val.UIDisplay, UIDisplay) &&
            includesFilter(val.Language, Language) &&
            includesFilter(val.CreatedBy, CreatedBy) &&
            includesFilter(val.CreatedByName, CreatedByName) &&
            includesFilter(val.CreatedDate, CreatedDate) &&
            includesFilter(val.UpdatedBy, UpdatedBy) &&
            includesFilter(val.UpdatedByName, UpdatedByName) &&
            includesFilter(val.UpdatedDate, UpdatedDate) &&
            includesFilter(val.delFlag, delFlag) &&
            (includesFilter(val.FieldName, search) ||
             includesFilter(val.UIDisplay, search) ||
             includesFilter(val.Language, search) ) &&
            includesFilter(val.FieldName, SearchADVFN) &&
            includesFilter(val.UIDisplay, SearchADVUID) &&
            includesFilter(val.Language, SearchADVLANG) &&
            (includesFilter(val.Plant, global) ||
                includesFilter(val.FieldName, global) ||
                includesFilter(val.UIDisplay, global) ||
                includesFilter(val.Language, global) ||
                includesFilter(val.CreatedBy, global) ||
                includesFilter(val.CreatedByName, global) ||
                includesFilter(val.CreatedDate, global) ||
                includesFilter(val.UpdatedBy, global) ||
                includesFilter(val.UpdatedByName, global) ||
                includesFilter(val.UpdatedDate, global) ||
                includesFilter(val.delFlag, global))
        );
    });

  const rowsToExport = filteredData.slice(0, rowsPerPage.value);
console.log(rowsToExport)
    // Prepare data rows
    const excelRows = [
        ['NO', 'FieldName', 'UI Display', 'Language', 'CreatedBy','CreatedByName','CreatedDate','UpdatedBy','UpdatedByName','UpdatedDate','Delflag' ],
        ...rowsToExport.map(row => [
            row['NO'] || '',
            row['FieldName'] || '',
            row['UIDisplay'] || '',
            row['Language'] || '',
            row['CreatedBy'] || '',
            row['CreatedByName'] || '',
            row['CreatedDate'] || '',
            row['UpdatedBy'] || '',
            row['UpdatedByName'] || '',
            row['UpdatedDate'] || '',
            row['delFlag'].toString() || ''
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

    const GetTableMappingFieldName = async () => {
        debugger
        const search = SearchValue.value;
        const SearchADVFN = SearchADVFNValue.value?.id ||'';
        const SearchADVUID = SearchADVUIDValue.value;
        const SearchADVLANG = (SearchADVLANGValue.value && typeof SearchADVLANGValue.value === 'object')
    ? (SearchADVLANGValue.value.text || '')
    : (SearchADVLANGValue.value || '');
        const delflag = includeDeleted.value

        const data = {
            search: search,
            searchADVFN : SearchADVFN,
            searchADVUID : SearchADVUID,
            searchADVLANG : SearchADVLANG,
            delflag : delflag,
            plant: store.getters['auth/getUserPlant']
        }

    const result = await store.dispatch('tmf/GetTableMappingFieldName', data);
        console.log(result)
    if (result != null) {
        tableData.value = result.map((item) => ({
                ID: item.id,
                Plant : item.plant,
                FieldName: item.fieldName,
                UIDisplay: item.uiDisplay,
                Language: item.language,
                CreatedBy: item.createdBy,
                CreatedByName:item.createdByName,
                CreatedDate: item.createdDate
                    ? format(new Date(item.createdDate), 'dd-MM-yyyy HH:mm:ss.SSS')
                    : null,
                UpdatedBy: item.updatedBy,
                UpdatedByName: item.updatedByName,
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
            await initializeDropdownOptions(result)
        }
    };

    const IsNullOrEmpty = (value)  => {
      return !value || value.trim() === '';
    };

    const CheckExistingData = async () => {
        const data = {
            Plant: store.getters['auth/getUserPlant'],
            FieldName: selectedFieldName.value.text,
            Language : selectedLanguage.value?.text
        }

    const response  = await store.dispatch('tmf/CheckExistingData', data);
    return response;
    };

    const InsertNewData = async () => {
        const data = {
            FieldName: selectedFieldName.value.text,
            UIDisplay : selectedUIDisplay.value,
            Language : selectedLanguage.value?.text,
            userid: store.getters['auth/getUserId'],
            plant: store.getters['auth/getUserPlant']
        }
        const response  = await store.dispatch('tmf/InsertNewData', data);
    }

    const UpdateData = async () => {
        const data = {
            UIDisplay : selectedUIDisplay.value,
            Language : selectedLanguage.value?.text,
            id: selectedRecord.ID,
            userid: store.getters['auth/getUserId']
        }

    const response  = await store.dispatch('tmf/UpdateData', data);
    };

    const confirmDelete = async () => {
        if (selectedRecord) {
            const data = 
            {
                userid: store.getters['auth/getUserId'],
                id: selectedRecord.ID
            };
            const response = await store.dispatch('tmf/DataDelete', data);
                hideDeleteDialog();
                await GetTableMappingFieldName();
        }
    };

    const DataRecover = async () => {
        if (selectedRecord) {
            const data = {
                 userid: store.getters['auth/getUserId'],
                 id: selectedRecord.ID
                };
            const response = await store.dispatch('tmf/DataRecover', data);
                hideRecoverDialog();
                await GetTableMappingFieldName();
        };
    };

    const DataPermDelete = async () => {
        if (selectedRecord) {

            const data = { id: selectedRecord.ID };
            const response = await store.dispatch('tmf/DataPermDelete', data);

            hideDelPermanentDialog();
            await GetTableMappingFieldName();
        }
    };

    const Template = async () => {
        const response = await store.dispatch('tmf/Template');
        if (response && response.success) {
            toast.success('NcTextSentence saved successfully');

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
            UserId: store.getters['auth/getUserId']
        };

        const importResult = await store.dispatch('tmf/Import', data);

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
                toast.success('TableMappingFieldName uploaded successfully');
            }
        }
        else {
            // toast.error(importResult.message || 'An error occurred during import');
        }
    };

    const initializeDropdownOptions = async (result) => {
        
            // const allFieldNamesSetting = await getGlobalsetting('CARDynamicFieldOption');
            const allFieldNamesSetting = await store.dispatch('dfc/GetIssueFeedbackcolumn');
            if (allFieldNamesSetting != null) {
                // const allFieldNames = allFieldNamesSetting.map((item) => item.settingValue.trim());
                const allFieldNames = allFieldNamesSetting.map((item) => item.columnName.trim());
                const existingFieldNames = result.map((item) =>  item.fieldName.trim());
                const hardcodedDisabledFields = ['FormNo','Dept','VendorCode','VendorDesc'];

                FieldNameoptions.value = allFieldNames.map((columnName) => ({
                    text: columnName,
                    id: columnName,
                    $isDisabled : hardcodedDisabledFields.includes(columnName)
            }));
                FieldNameoptionsADV.value = allFieldNames.map((columnName) => ({
                    text: columnName,
                    id: columnName
            }));
            }
        };

    // const GetIssueFeedbackcolumn = async () => {
    //     const result = await store.dispatch('dfc/GetIssueFeedbackcolumn');
    //     if(result != null){
    //         FieldNameoptions.map((item, index) => ({
    //             text: item.columnName, 
    //             id: item.columnName, 
    //             columnName: item.columnName, 
    //             dataType: item.dataType,
    //             Length:  item.length,
    //             allowNull:item.allowNull
    //         }));
    //     }
    // }   

    const getGlobalsetting = async (settingid) => {
        
        const data = {
            plant: store.getters['auth/getUserPlant'],
            settingID: settingid,
            system: "CAR",
        }

        try {
            const result = await store.dispatch('common/GetGlobalsetting', data);
            console.log("Global Setting Result:", result); // Log the API result here
            return result;
        } catch (error) {
            console.error("Error fetching global setting:", error);
            return null;
        }
        
}

    const GetFormAuthorize = async () => {
        if(store.getters['auth/getUserPlant']){
            const data = {
                plant: store.getters['auth/getUserPlant'],
                userId:store.getters['auth/getUserId'],
                FormId: ['TableMappingFieldName'],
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
    await GetTableMappingFieldName();
    const LanguageOption = await getGlobalsetting('LanguageOptions');
        if(LanguageOption != null){
            LanguageOptions.value = LanguageOption.map((item) => {
                return { id: item.settingValue, text: item.settingValue };
            });
        }

    });

    watch(includeDeleted, async (newVal) => {
    await GetTableMappingFieldName();

    });
</script>
