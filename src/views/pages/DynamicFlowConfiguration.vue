<template>
    <div class="layout-px-spacing">
        <teleport to="#breadcrumb">
            <ul class="navbar-nav flex-row">
                <li>
                    <div class="page-header">
                        <nav class="breadcrumb-one" aria-label="breadcrumb">
                            <ol class="breadcrumb">
                                <li class="breadcrumb-item active" aria-current="page"><span>DynamicFlowConfiguration</span></li>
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
                                         <!-- Icon View Only + Label
                                         <i class="pi pi-eye mr-2"></i>  
                                         <span class="mr-2">{{ $t('DynamicFlowConfiguration.viewonly') }}</span> -->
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
                                            <Column field="NO" :header="$t('DynamicFlowConfiguration.no')" sortable style="max-width: 5rem" />
                                            <Column field="Plant" :header="$t('DynamicFlowConfiguration.Plant')" sortable  >
                                                <template #filter>
                                                    <InputText v-model="filters['Plant'].value" :placeholder="$t('DynamicFlowConfiguration.filterPlant')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="FormType" :header="$t('DynamicFlowConfiguration.FormType')" sortable  >
                                                <template #filter>
                                                    <InputText v-model="filters['FormType'].value" :placeholder="$t('DynamicFlowConfiguration.filterFormType')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="flow" :header="$t('DynamicFlowConfiguration.flow')" sortable  >
                                                <template #filter>
                                                    <InputText v-model="filters['flow'].value" :placeholder="$t('DynamicFlowConfiguration.filterflow')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="CreatedBy" :header="$t('DynamicFlowConfiguration.createdBy')" sortable  v-if="ShowAllColumns">
                                                <template #filter>
                                                    <InputText v-model="filters['CreatedBy'].value" :placeholder="$t('DynamicFlowConfiguration.filtercreatedBy')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="CreatedByName" :header="$t('DynamicFlowConfiguration.CreatedByName')" sortable  v-if="ShowAllColumns">
                                                <template #filter>
                                                    <InputText v-model="filters['CreatedByName'].value" :placeholder="$t('DynamicFlowConfiguration.filterCreatedByName')" class="small-input" />
                                                </template>
                                            </Column>
                                            <Column field="CreatedDate" :header="$t('DynamicFlowConfiguration.createdDate')" sortable  v-if="ShowAllColumns">
                                                <template #filter>
                                                    <InputText v-model="filters['CreatedDate'].value" :placeholder="$t('DynamicFlowConfiguration.filtercreatedDate')" class="small-input" />
                                                </template>
                                            </Column>
                                            <Column field="UpdatedBy" :header="$t('DynamicFlowConfiguration.UpdatedBy')" sortable  v-if="ShowAllColumns">
                                                <template #filter>
                                                    <InputText v-model="filters['UpdatedBy'].value" :placeholder="$t('DynamicFlowConfiguration.FilterUpdatedBy')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="UpdatedByName" :header="$t('DynamicFlowConfiguration.updatedByName')" sortable  v-if="ShowAllColumns">
                                                <template #filter>
                                                    <InputText v-model="filters['UpdatedByName'].value" :placeholder="$t('DynamicFlowConfiguration.filterupdatedByName')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="UpdatedDate" :header="$t('DynamicFlowConfiguration.UpdatedDate')" sortable  v-if="ShowAllColumns">
                                                <template #filter>
                                                    <InputText v-model="filters['UpdatedDate'].value" :placeholder="$t('DynamicFlowConfiguration.FilterUpdatedDate')" class="small-input"/>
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
                                    <div class="row edit-form-flow">
                                        <div class="col-md-6">
                                            <!-- <label for="DynamicFlowConfiguration">{{ $t('DynamicFlowConfiguration.FormType') }}</label>
                                            <InputText id="DynamicFlowConfiguration" type="text" v-model="editForm.FormType" class="input-field" /> -->
                                            <div class="row row-space mt-3">
                                                            <div class="col-md-5">
                                                                <label for="ddlFormType">{{$t('DynamicFormConfiguration.FormType')}} <span class="text-danger">*</span></label>
                                                            </div>
                                                            <div class="col-md-7">
                                                                <Multiselect id="ddlFormType"
                                                                v-model="SelectedFormType"
                                                                :options="FormTypeOptions"
                                                                :multiple="false"
                                                                :close-on-select="true"
                                                                :preserve-selection="true"
                                                                :placeholder="$t('global.selectoptions')"
                                                                :noOptionsText="$t('global.nooptions')"
                                                                label="text"
                                                                track-by="id"
                                                                :allow-clear="true"
                                                                class="custom-multiselect"
                                                                :disabled="isReadOnlyFT"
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
                                                                <p v-if="!isFormTypeSelected" class="error-message">
                                                                    {{$t('DynamicFormConfiguration.provTextboxFormType')}}
                                                                </p>
                                                            </div>
                                                        </div>
                                        </div>
                                        <div class="col-md-6">
                                            <div class="col-md-12">
                                                <fieldset class="custom-fieldset">
                                                    <legend ><label class="custom-legend" :class="{ 'dark-mode': isDarkMode }"><h5>{{$t('DynamicFlowConfiguration.flow')}}</h5></label> </legend>
                                                    <div class="row">
                                                        <div class="col-md-12">
                                                            <div class="row row-space">
                                                                <label class="col-md-12 ml-2" for="RAISECAR">
                                                                    <input type="checkbox" id="RAISECAR" v-model="editForm.RAISECAR" @change="updateFlow" >
                                                                    {{ $t('DynamicFlowConfiguration.RAISECAR') }}
                                                                </label>
                                                                <label class="col-md-12 ml-2" for="DISPOSITION">
                                                                    <input type="checkbox" id="DISPOSITION" v-model="editForm.DISPOSITION" @change="updateFlow" >
                                                                    {{ $t('DynamicFlowConfiguration.DISPOSITION') }}
                                                                </label>
                                                                <label class="col-md-12 ml-2" for="CARISSUED">
                                                                    <input type="checkbox" id="CARISSUED" v-model="editForm.CARISSUED" @change="updateFlow" >
                                                                    {{ $t('DynamicFlowConfiguration.CARISSUED') }}
                                                                </label>
                                                                <label class="col-md-12 ml-2" for="RECEIVER">
                                                                    <input type="checkbox" id="RECEIVER" v-model="editForm.RECEIVER" @change="updateFlow" >
                                                                    {{ $t('DynamicFlowConfiguration.RECEIVER') }}
                                                                </label>
                                                                <label class="col-md-12 ml-2" for="RECEIVERAPPROVAL">
                                                                    <input type="checkbox" id="RECEIVERAPPROVAL" v-model="editForm.RECEIVERAPPROVAL" @change="updateFlow" >
                                                                    {{ $t('DynamicFlowConfiguration.RECEIVERAPPROVAL') }}
                                                                </label>
                                                                <label class="col-md-12 ml-2" for="ISSUERAPPROVAL" >
                                                                    <input type="checkbox" id="ISSUERAPPROVAL" v-model="editForm.ISSUERAPPROVAL" @change="updateFlow" >
                                                                    {{ $t('DynamicFlowConfiguration.ISSUERAPPROVAL') }}
                                                                </label>
                                                                 <label class="col-md-12 ml-2" for="ISSUERMANAGEMENT" >
                                                                    <input type="checkbox" id="ISSUERMANAGEMENT" v-model="editForm.ISSUERMANAGEMENT" @change="updateFlow" >
                                                                    {{ $t('DynamicFlowConfiguration.ISSUERAPPROVALMNG') }}
                                                                </label>
                                                                <label class="col-md-12 ml-2" for="VERIFICATION">
                                                                    <input type="checkbox" id="VERIFICATION" v-model="editForm.VERIFICATION" @change="updateFlow" >
                                                                    {{ $t('DynamicFlowConfiguration.VERIFICATION') }}
                                                                </label>
                                                            </div>    
                                                        </div>
                                                    </div>
                                                </fieldset>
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
                                :closable="false"
                                :draggable="false">

                                <template #header>
                                    <div class="dialog-header">
                                        <span>{{ $t('Masterdata.advancedsearch') }}</span>
                                        <Button icon="pi pi-times" class="p-button-text p-dialog-close" @click="hideSearchADVDialog" />
                                    </div>
                                </template>

                                <!-- <div class="dialog-content-row">
                                    <div class="field">
                                        <label for="DynamicFormTypeConfigurationADV">{{ $t('DynamicFlowConfiguration.FormType') }}</label>
                                        <InputText id="DynamicFormTypeConfigurationADV" type="text" v-model="SearchADVFTValue" @keydown.enter="SearchADVValueclick"/>
                                    </div>
                                    <div class="field">
                                        <label for="Dynamic</div>FlowConfigurationADV">{{ $t('DynamicFlowConfiguration.flow') }}</label>
                                        <InputText id="DynamicFlowConfigurationADV" type="text" v-model="SearchADVValue" @keydown.enter="SearchADVValueclick"/>
                                    </div>
                                </div> -->
                            <div class="row edit-form-flow">
                                <div class="col-md-6">
                                    <div class="row row-space mt-3">
                                        <div class="col-md-5">
                                            <label for="DynamicFormTypeConfigurationADV">{{$t('DynamicFormConfiguration.FormType')}}</label>
                                        </div>
                                        <div class="col-md-7">
                                            <Multiselect id="DynamicFormTypeConfigurationADV"
                                            v-model="SearchADVFTValue"
                                            :options="FormTypeOptionsADV"
                                            :multiple="false"
                                            :close-on-select="true"
                                            :preserve-selection="true"
                                            :placeholder="$t('global.selectoptions')"
                                            :noOptionsText="$t('global.nooptions')"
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
                                </div>
                                <div class="col-md-6">
                                    <div class="col-md-12">
                                        <fieldset class="custom-fieldset">
                                            <legend ><label class="custom-legend" :class="{ 'dark-mode': isDarkMode }"><h5>{{$t('DynamicFlowConfiguration.flow')}}</h5></label> </legend>
                                            <div class="row">
                                                <div class="col-md-12">
                                                    <div class="row row-space">
                                                        <label class="col-md-12 ml-2" for="RAISECAR">
                                                            <input type="checkbox" id="RAISECAR" v-model="editFormADV.RAISECAR" @change="updateFlowADV" >
                                                            {{ $t('DynamicFlowConfiguration.RAISECAR') }}
                                                        </label>
                                                        <label class="col-md-12 ml-2" for="DISPOSITION">
                                                            <input type="checkbox" id="DISPOSITION" v-model="editFormADV.DISPOSITION" @change="updateFlowADV" >
                                                            {{ $t('DynamicFlowConfiguration.DISPOSITION') }}
                                                        </label>
                                                        <label class="col-md-12 ml-2" for="CARISSUED">
                                                            <input type="checkbox" id="CARISSUED" v-model="editFormADV.CARISSUED" @change="updateFlowADV" >
                                                            {{ $t('DynamicFlowConfiguration.CARISSUED') }}
                                                        </label>
                                                        <label class="col-md-12 ml-2" for="RECEIVER">
                                                            <input type="checkbox" id="RECEIVER" v-model="editFormADV.RECEIVER" @change="updateFlowADV" >
                                                            {{ $t('DynamicFlowConfiguration.RECEIVER') }}
                                                        </label>
                                                        <label class="col-md-12 ml-2" for="RECEIVERAPPROVAL">
                                                            <input type="checkbox" id="RECEIVERAPPROVAL" v-model="editFormADV.RECEIVERAPPROVAL" @change="updateFlowADV" >
                                                            {{ $t('DynamicFlowConfiguration.RECEIVERAPPROVAL') }}
                                                        </label>
                                                        <label class="col-md-12 ml-2" for="ISSUERMANAGEMENT" >
                                                            <input type="checkbox" id="ISSUERMANAGEMENT" v-model="editFormADV.ISSUERMANAGEMENT" @change="updateFlowADV" >
                                                            {{ $t('DynamicFlowConfiguration.ISSUERAPPROVALMNG') }}
                                                        </label>
                                                        <label class="col-md-12 ml-2" for="VERIFICATION">
                                                            <input type="checkbox" id="VERIFICATION" v-model="editFormADV.VERIFICATION" @change="updateFlowADV" >
                                                            {{ $t('DynamicFlowConfiguration.VERIFICATION') }}
                                                        </label>
                                                    </div>    
                                                </div>
                                            </div>
                                        </fieldset>
                                    </div>
                                </div>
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
                                            <Column field="Plant" :header="$t('DynamicFlowConfiguration.Plant')" sortable  >
                                                <template #filter>
                                                    <InputText v-model="invalidDataFilters['Plant'].value" :placeholder="$t('DynamicFlowConfiguration.filterPlant')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="FormType" :header="$t('DynamicFlowConfiguration.FormType')" sortable  >
                                                <template #filter>
                                                    <InputText v-model="invalidDataFilters['FormType'].value" :placeholder="$t('DynamicFlowConfiguration.filterFormType')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="Flow" :header="$t('DynamicFlowConfiguration.flow')" sortable  >
                                                <template #filter>
                                                    <InputText v-model="invalidDataFilters['Flow'].value" :placeholder="$t('DynamicFlowConfiguration.filterflow')" class="small-input"/>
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
                                    calss="p-button-text p-button-outlined p-button-danger"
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
    let selectedRecord = ref(null);
    const isDeleteDialogVisible = ref(false);
    const isRecoverDialogVisible = ref(false);
    const isDelPermanentDialogVisible = ref(false);
    const isSearchADVDialogVisible = ref(false);
    const selectedID =ref(null);
    const isEditMode = ref(false);
    const ShowAllColumns =ref(true);
    const includeDeleted = ref(false);
    const fileInput = ref(null);
    const file = ref(null);
    const searchTriggered = ref(false);
    const IsSuccess = ref(true);
    const editForm = ref({
    FormType : '',
    RAISECAR : '',
    DISPOSITION : '',
    CARISSUED : '',
    RECEIVER : '',
    RECEIVERAPPROVAL : '',
    ISSUERAPPROVAL : '',
    ISSUERMANAGEMENT : '',
    VERIFICATION : ''
    });
    const editFormADV = ref({
    FormType : '',
    RAISECAR : '',
    DISPOSITION : '',
    CARISSUED : '',
    RECEIVER : '',
    RECEIVERAPPROVAL : '',
    ISSUERAPPROVAL : '',
    ISSUERMANAGEMENT : '',
    VERIFICATION : ''
    });
    const SelectedFormType = ref([]);
    const flowItems = ref([]);
    const flowItemsADV = ref([]);
    const isviewOnly = ref(true);
    const SearchValue = ref('');
    const SearchADVValue = ref('');
    const SearchADVFTValue = ref('')
    const flowString =ref([]);
    const flowStringADV = ref([]);
    const triggerFileUpload = () => {
        fileInput.value.click();
    };

    const invalidDataTable = ref([]);
    const dataValidCount = ref(0);
    const dataInvalidCount = ref(0);
    const rowsPerPageInvaliddata = ref(10);
    const isInvalidDataDialogVisible = ref(false);
    const FormTypeOptions = ref([]);
    const FormTypeOptionsADV = ref([]);
    const isReadOnlyFT = ref(false);

    const isFormTypeSelected = computed(() => {
    return SelectedFormType.value || (SelectedFormType.value && isReadOnlyFT.value === false)
    });

    const handleFileUpload = async (event) => {
        file.value = event.target.files[0];

      if (file) {
         await Import();
         await GetDynamicFlowConfiguration();
      }
    };

    const hideInvalidDataDialog = () => {
        isInvalidDataDialogVisible.value = false;
        invalidDataTable.value = [];
        dataValidCount.value = 0;
        dataInvalidCount.value = 0;
    };

    const invalidDataFilters = ref({
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
        FormType : { value: null, matchMode: FilterMatchMode.CONTAINS },
        Flow: { value: null, matchMode: FilterMatchMode.CONTAINS },
        Plant: { value: null, matchMode: FilterMatchMode.CONTAINS },
        ['Issue Remark']: { value: null, matchMode: FilterMatchMode.CONTAINS }
    });

    const filters = ref({
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
        Plant: { value: null, matchMode: FilterMatchMode.CONTAINS },
        FormType : { value: null, matchMode: FilterMatchMode.CONTAINS },
        flow: { value: null, matchMode: FilterMatchMode.CONTAINS },
        CreatedBy: { value: null, matchMode: FilterMatchMode.CONTAINS },
        CreatedByName: { value: null, matchMode: FilterMatchMode.CONTAINS },
        CreatedDate: { value: null, matchMode: FilterMatchMode.CONTAINS },
        UpdatedBy: { value: null, matchMode: FilterMatchMode.CONTAINS },
        UpdatedByName: { value: null, matchMode: FilterMatchMode.CONTAINS },
        UpdatedDate: { value: null, matchMode: FilterMatchMode.CONTAINS }
    });

    const cancelEdit = () => {
        activeTab.value = 'list';
        editForm.value = {  FormType :'',
                            RAISECAR : '',
                            DISPOSITION : '',
                            CARISSUED : '',
                            RECEIVER : '',
                            RECEIVERAPPROVAL : '',
                            ISSUERAPPROVAL : '',
                            ISSUERMANAGEMENT : '',
                            VERIFICATION : ''
                            };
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
        updateFlowADV();
        SearchValue.value='';
        GetDynamicFlowConfiguration();
        if (SearchADVValue?.value.trim() !== '' || SearchADVFTValue?.value?.text?.trim() !=='') {
         searchTriggered.value = true;
        }
        else
        {
            searchTriggered.value = false;
        }
        hideSearchADVDialog();
    }

    const addNewRecord = () => {
        editForm.value = {  FormType : '',
                            RAISECAR : '',
                            DISPOSITION : '',
                            CARISSUED : '',
                            RECEIVER : '',
                            RECEIVERAPPROVAL : '',
                            ISSUERAPPROVAL : '',
                            ISSUERMANAGEMENT : '',
                            VERIFICATION : ''
         };
                            // selectedRecord = null;
                            SelectedFormType.value = '';
                            isReadOnlyFT.value = false;
        isEditMode.value = false;
        activeTab.value = 'edit';
    };

    const editRecord = (record) =>{
        
        SelectedFormType.value =  FormTypeOptions.value.find(option => option.text === record.FormType);
    
        
        const flowValues = record.flow.split(',').map(item => item.trim().toUpperCase());

editForm.value.RAISECAR = flowValues.includes('RAISE CAR');
editForm.value.DISPOSITION = flowValues.includes('DISPOSITION');
editForm.value.CARISSUED = flowValues.includes('CAR ISSUED');
editForm.value.RECEIVER = flowValues.includes('RECEIVER');
editForm.value.RECEIVERAPPROVAL = flowValues.includes('RECEIVER APPROVAL');
editForm.value.ISSUERAPPROVAL = flowValues.includes('ISSUER APPROVAL');
editForm.value.ISSUERMANAGEMENT = flowValues.includes('ISSUER MANAGEMENT');
editForm.value.VERIFICATION = flowValues.includes('VERIFICATION');
        // selectedID.value = record.ID;
        selectedRecord = record;
        isReadOnlyFT.value = true;
        isEditMode.value = true;
        activeTab.value = 'edit';
        updateFlow(); 
    };

    const updateFlow = () => {
            flowItems.value = [];
            if (editForm.value.RAISECAR) flowItems.value.push('RAISE CAR');
            if (editForm.value.DISPOSITION) flowItems.value.push('DISPOSITION');
            if (editForm.value.CARISSUED) flowItems.value.push('CAR ISSUED');
            if (editForm.value.RECEIVER) flowItems.value.push('RECEIVER');
            if (editForm.value.RECEIVERAPPROVAL) flowItems.value.push('RECEIVER APPROVAL');
            if (editForm.value.ISSUERAPPROVAL) flowItems.value.push('ISSUER APPROVAL');
            if (editForm.value.ISSUERMANAGEMENT) flowItems.value.push('ISSUER MANAGEMENT');
            if (editForm.value.VERIFICATION) flowItems.value.push('VERIFICATION');
            // editForm.value.flow = flowItems.value.join(', ');
            flowString.value = flowItems.value.join(', ');
        };

        const updateFlowADV = () => {
            flowItemsADV.value = [];
            if (editFormADV.value.RAISECAR) flowItemsADV.value.push('RAISE CAR');
            if (editFormADV.value.DISPOSITION) flowItemsADV.value.push('DISPOSITION');
            if (editFormADV.value.CARISSUED) flowItemsADV.value.push('CAR ISSUED');
            if (editFormADV.value.RECEIVER) flowItemsADV.value.push('RECEIVER');
            if (editFormADV.value.RECEIVERAPPROVAL) flowItemsADV.value.push('RECEIVER APPROVAL');
            if (editFormADV.value.ISSUERMANAGEMENT) flowItemsADV.value.push('ISSUER MANAGEMENT');
            if (editFormADV.value.VERIFICATION) flowItemsADV.value.push('VERIFICATION');
            // editForm.value.flow = flowItemsADV.value.join(', ');
            flowStringADV.value = flowItemsADV.value.join(', ');
        };

    const rowClass = (data) => {
        if (data.delFlag === true && includeDeleted.value) {
            return 'red-background';
        }
            return '';
    };

    const saveEdit = async () => {
            if (isEditMode.value) {
                await UpdateNewDynamicFlowConfiguration();
                await GetDynamicFlowConfiguration();
                activeTab.value = 'list';
            } else {
                await InsertDynamicFlowConfiguration();
                if(IsSuccess.value)
                {
                    await GetDynamicFlowConfiguration();
                    activeTab.value = 'list';
                }
            }
            // activeTab.value = 'list';
        };

    const handleSearch = () => {
        if (SearchValue.value.trim() !== '' || SearchADVFTValue?.value?.text?.trim() !=='') {
            searchTriggered.value = true;
            SearchADVValue.value ='';
            SearchADVFTValue.value = '';
            GetDynamicFlowConfiguration();
        } else {
            searchTriggered.value = false;
            SearchADVValue.value ='';
            SearchADVFTValue.value = '';
            GetDynamicFlowConfiguration();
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

    const fileName = "DynamicFlowConfiguration.xlsx";

    const getFilterValue = (filter) => (filter?.value ?? '').toString();
    const global = getFilterValue(invalidDataFilters.value.global);
    const FormType = getFilterValue(invalidDataFilters.value.FormType);
    const Flow = getFilterValue(invalidDataFilters.value.Flow);
    const Plant = getFilterValue(invalidDataFilters.value.Plant);
    const IssueRemark = getFilterValue(invalidDataFilters.value['Issue Remark']);

    const includesFilter = (dataValue, filterValue) => {
        if (!filterValue) return true;
        const lowerDataValue = (dataValue ?? '').toString().toLowerCase();
        const lowerFilterValue = filterValue.toLowerCase();
        return lowerDataValue.includes(lowerFilterValue);
    };

    const filteredData = invalidDataTable.value.filter(val => {
        return (
            includesFilter(val.Flow, Flow) &&
            includesFilter(val.Plant, Plant) &&
            includesFilter(val.FormType, FormType) &&
            includesFilter(val['Issue Remark'], IssueRemark) &&
            (includesFilter(val.Flow, global) ||
            includesFilter(val.Plant, global) ||
            includesFilter(val.FormType, global) ||
             includesFilter(val['Issue Remark'], global))
        );
    });

    const rowsToExport = filteredData.slice(0, rowsPerPageInvaliddata.value);

    // Prepare data rows
    const excelRows = [
        ["(Please Don't Delete Highlighted Row)", "", ""],
        ["Mandatory", "Mandatory", "" ],
        ['int',"nvarchar(100)", ""],
        ['Plant','FormType','Flow', 'Issue Remark'],
        ...rowsToExport.map(row => [
            row['Plant'] || '',
            row['FormType'] || '',
            row['Flow'] || '',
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
    const worksheet = workbook.addWorksheet('Sheet1');

    const fileName = "DynamicFlowConfiguration.xlsx";

    if (tableData.value.length === 0) {
        toast.warning(t('No data available'));
        return;
    }

    const getFilterValue = (filter) => (filter.value ?? '').toString();
    const global = getFilterValue(filters.value.global);
    const plant = getFilterValue(filters.value.Plant);
    const FormType = getFilterValue(filters.value.FormType);
    const flow = getFilterValue(filters.value.flow);
    const CreatedBy = getFilterValue(filters.value.CreatedBy);
    const CreatedByName = getFilterValue(filters.value.CreatedByName);
    const CreatedDate = getFilterValue(filters.value.CreatedDate);
    const UpdatedBy = getFilterValue(filters.value.UpdatedBy);
    const UpdatedByName = getFilterValue(filters.value.UpdatedByName);
    const UpdatedDate = getFilterValue(filters.value.UpdatedDate);
    const search = (SearchValue.value ?? '').toString();
    const SearchADV = (SearchADVValue.value ?? '').toString();
    const SearchFTADV = (SearchADVFTValue.value ?? '').toString();

    // Helper function for filtering
    function includesFilter(dataValue, filterValue) {
        if (!filterValue) return true;
        const lowerDataValue = (dataValue ?? '').toString().toLowerCase();
        const lowerFilterValue = filterValue.toLowerCase();
        return lowerDataValue.includes(lowerFilterValue);
    }

    var filteredData = tableData.value.filter(val => {
        return (
            includesFilter(val.flow, flow) &&
            includesFilter(val.plant, plant) &&
            includesFilter(val.FormType, FormType) &&
            includesFilter(val.CreatedBy, CreatedBy) &&
            includesFilter(val.CreatedByName, CreatedByName) &&
            includesFilter(val.CreatedDate, CreatedDate) &&
            includesFilter(val.UpdatedBy, UpdatedBy) &&
            includesFilter(val.UpdatedByName, UpdatedByName) &&
            includesFilter(val.UpdatedDate, UpdatedDate) &&
            includesFilter(val.flow, search) &&
            includesFilter(val.flow, SearchADV) &&
            includesFilter(val.FormType, SearchFTADV) &&
            (includesFilter(val.flow, global) ||
            includesFilter(val.FormType, global) ||
                includesFilter(val.plant, global) ||
                includesFilter(val.CreatedBy, global) ||
                includesFilter(val.CreatedByName, global) ||
                includesFilter(val.CreatedDate, global) ||
                includesFilter(val.UpdatedBy, global) ||
                includesFilter(val.UpdatedByName, global) ||
                includesFilter(val.UpdatedDate, global))
        );
    });

  const rowsToExport = filteredData.slice(0, rowsPerPage.value);

    // Prepare data rows
    const excelRows = [
        ['NO','Plant','FormType', 'Flow', 'CreatedBy','CreatedByName','CreatedDate','UpdatedBy','UpdatedByName','UpdatedDate' ],
        ...rowsToExport.map(row => [
            row['NO'] || '',
            row['Plant'] || '',
            row['FormType'] || '',
            row['flow'] || '',
            row['CreatedBy'] || '',
            row['CreatedByName'] || '',
            row['CreatedDate'] || '',
            row['UpdatedBy'] || '',
            row['UpdatedByName'] || '',
            row['UpdatedDate'] || ''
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

    const GetDynamicFlowConfiguration = async () => {
        
        const search = SearchValue.value;
        const searchADV = flowStringADV.value;
        const searchFTADV = SearchADVFTValue?.value?.text || '';
        const searchFLADV = flowStringADV.value;
        const delflag = includeDeleted.value

        const data = {
            search: search,
            searchADV:searchADV,
            searchFTADV : searchFTADV,
            // searchFLADV : searchFLADV,
            delflag : delflag,
            plant: store.getters['auth/getUserPlant']
        }

    const result = await store.dispatch('dfl/GetDynamicFlowConfiguration', data);

    if (result != null) {
        tableData.value = result.map((item) => ({
                ID: item.id,
                FormType : item.formType,
                Plant : item.plant,
                flow: item.flow,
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
               // Initialize dropdown options with the result
        await initializeFormTypeDropdownOptions(result);
        }
    };

    const IsNullOrEmpty = (value)  => {
      return !value || value.trim() === '';
    };

    const InsertDynamicFlowConfiguration = async () => {
        
        const data = {
            formtype : SelectedFormType.value.text,
            flow : flowString.value,
            userid: store.getters['auth/getUserId'],
            plant: store.getters['auth/getUserPlant']
        }
        
        if(SelectedFormType.value == ""){
            toast.warning("Please Select Form Type")
            IsSuccess.value = false
        }else if(flowString.value == ""){
            toast.warning("Please Select minimum 1 Flow ")
            IsSuccess.value = false
        }
        else{
        const response  = await store.dispatch('dfl/InsertNewData', data);
        }
    }

    const UpdateNewDynamicFlowConfiguration = async () => {
        
        const data = {
            formtype : SelectedFormType.value.text,
            flow : flowString.value,
            id: selectedRecord.ID,
            userid: store.getters['auth/getUserId']
        }

    const response  = await store.dispatch('dfl/UpdateData', data);
    };

    const confirmDelete = async () => {
        if (selectedRecord) {
            const data = 
            {
                userid: store.getters['auth/getUserId'],
                id: selectedRecord.ID
            };
            const response = await store.dispatch('dfl/DataDelete', data);
                hideDeleteDialog();
                await GetDynamicFlowConfiguration();
        }
    };

    const DataRecover = async () => {
        if (selectedRecord) {
            const data = {
                 userid: store.getters['auth/getUserId'],
                 id: selectedRecord.ID
                };
            const response = await store.dispatch('dfl/DataRecover', data);
                hideRecoverDialog();
                await GetDynamicFlowConfiguration();
        };
    };

    const DataPermDelete = async () => {
        if (selectedRecord) {

            const data = { id: selectedRecord.ID };
            const response = await store.dispatch('dfl/DataPermDelete', data);

            hideDelPermanentDialog();
            await GetDynamicFlowConfiguration();
        }
    };

    const Template = async () => {
        const response = await store.dispatch('dfl/Template');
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

        const importResult = await store.dispatch('dfl/Import', data);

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
                toast.success('DynamicFlowConfiguration uploaded successfully');
            }
        }
        else {
            // toast.error(importResult.message || 'An error occurred during import');
        }
    };

    const initializeFormTypeDropdownOptions = async (result) => {
        
            const allFieldNamesSetting = await getGlobalsetting('CARDynamicFormTypeOption');
            if (allFieldNamesSetting != null) {
                const allFieldNames = allFieldNamesSetting.map((item) => item.settingValue.trim());
                const existingFieldNames = result.map((item) =>  item.formType.trim());

                FormTypeOptions.value = allFieldNames.map((settingValue) => ({
                text: settingValue,
                id: settingValue,
                $isDisabled : existingFieldNames.includes(settingValue)
            }));
                FormTypeOptionsADV.value = allFieldNames.map((settingValue) => ({
                text: settingValue,
                id: settingValue
            }));
            }
        };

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
                FormId: ['DynamicFlowConfiguration'],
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
    await GetDynamicFlowConfiguration();
    // await initializeFormTypeDropdownOptions();
    });

    watch(includeDeleted, async (newVal) => {
    await GetDynamicFlowConfiguration();

    });
</script>
