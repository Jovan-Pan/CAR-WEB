<template>
    <div class="layout-px-spacing">
        <teleport to="#breadcrumb">
            <ul class="navbar-nav flex-row">
                <li>
                    <div class="page-header">
                        <nav class="breadcrumb-one" aria-label="breadcrumb">
                            <ol class="breadcrumb">
                                <li class="breadcrumb-item active" aria-current="page"><span>DynamicFormConfiguration</span></li>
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
                                        <div v-if="searchTriggered &&(SearchValue.trim()
                                                                    || FormTypeAdvValue?.text?.trim()
                                                                    || FieldNameAdvValue?.id?.trim()
                                                                    || FieldTypeAdvValue.trim()
                                                                    || FieldLengthAdvValue.trim()
                                                                    || MandatoryAdvValue.trim()
                                                                    || FieldElementAdvValue?.id?.trim()
                                                                    || OptionDataResourceAdvValue?.id?.trim()
                                                                    || DBResourceAdvValue?.id?.trim()
                                                                    || QueryAdvValue.trim()
                                                                    || DataOptionAdvValue.trim()
                                                                    || SequenceAdvValue.trim())" id="divResult" style="margin-left :20px;">
                                            <label style="margin-top:0;">{{ $t('Masterdata.Searchresultfor') }} </label>
                                            <a>
                                                <b v-if="SearchValue.trim()">[{{ SearchValue }}]</b>
                                                <b v-if="FormTypeAdvValue?.text?.trim()">{{ $t('DynamicFormConfiguration.FormType') }} [{{ FormTypeAdvValue?.text }}]</b>
                                                <b v-if="FieldNameAdvValue?.id?.trim()">{{ $t('DynamicFormConfiguration.FieldName') }} [{{ FieldNameAdvValue?.id }}]</b>
                                                <b v-if="FieldTypeAdvValue.trim()">{{ $t('DynamicFormConfiguration.FieldType') }} [{{ FieldTypeAdvValue }}]</b>
                                                <b v-if="FieldLengthAdvValue.trim()">{{ $t('DynamicFormConfiguration.FieldLength') }} [{{ FieldLengthAdvValue }}]</b>
                                                <b v-if="MandatoryAdvValue.trim()">{{ $t('DynamicFormConfiguration.Mandatory') }} [{{ MandatoryAdvValue }}]</b>
                                                <b v-if="FieldElementAdvValue?.id?.trim()">{{ $t('DynamicFormConfiguration.FieldElement') }} [{{ FieldElementAdvValue?.id }}]</b>
                                                <b v-if="OptionDataResourceAdvValue?.id?.trim()">{{ $t('DynamicFormConfiguration.OptionDataResource') }} [{{ OptionDataResourceAdvValue?.id }}]</b>
                                                <b v-if="DBResourceAdvValue?.id?.trim()">{{ $t('DynamicFormConfiguration.DBResource') }} [{{ DBResourceAdvValue?.id }}]</b>
                                                <b v-if="QueryAdvValue.trim()">{{ $t('DynamicFormConfiguration.query') }} [{{ QueryAdvValue }}]</b>
                                                <b v-if="DataOptionAdvValue.trim()">{{ $t('DynamicFormConfiguration.DataOption') }} [{{ DataOptionAdvValue }}]</b>
                                                <b v-if="SequenceAdvValue.trim()">{{ $t('DynamicFormConfiguration.sequence') }} [{{ SequenceAdvValue }}]</b>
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
                                    <DataTable ref=dt :value="datatable" :filters="filters" filterDisplay="row" paginator :rows="rowsPerPage"
                                            :paginatorTemplate="customPaginatorTemplate" class="small-input" dataKey="id"
                                            :currentPageReportTemplate="
                                             $t('showing') + ' {first} ' +
                                             $t('to') + ' {last} ' +
                                             $t('of') + ' {totalRecords} ' +
                                             $t('Masterdata.entries')
                                           "
                                            tableStyle="min-width: 100%" :rowClass="rowClass" >
                                            <Column field="NO" :header="$t('DynamicFormConfiguration.no')" sortable class="auto-width-nowrap" />
                                            <Column field="plant" :header="$t('DynamicFormConfiguration.plant')" sortable class="auto-width-nowrap">
                                                <template #filter>
                                                    <InputText v-model="filters['plant'].value" :placeholder="$t('DynamicFormConfiguration.filterplant')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="FormType" :header="$t('DynamicFormConfiguration.FormType')" sortable class="auto-width-nowrap" >
                                                <template #filter>
                                                    <InputText v-model="filters['FormType'].value" :placeholder="$t('DynamicFormConfiguration.filterFormType')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="FieldName" :header="$t('DynamicFormConfiguration.FieldName')" sortable class="auto-width-nowrap" >
                                                <template #filter>
                                                    <InputText v-model="filters['FieldName'].value" :placeholder="$t('DynamicFormConfiguration.filterFieldName')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="FieldType" :header="$t('DynamicFormConfiguration.FieldType')" sortable class="auto-width-nowrap" >
                                                <template #filter>
                                                    <InputText v-model="filters['FieldType'].value" :placeholder="$t('DynamicFormConfiguration.filterFieldType')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="FieldLength" :header="$t('DynamicFormConfiguration.FieldLength')" sortable class="auto-width-nowrap" >
                                                <template #filter>
                                                    <InputText v-model="filters['FieldLength'].value" :placeholder="$t('DynamicFormConfiguration.filterFieldLength')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="FieldElement" :header="$t('DynamicFormConfiguration.FieldElement')" sortable class="auto-width-nowrap" >
                                                <template #filter>
                                                    <InputText v-model="filters['FieldElement'].value" :placeholder="$t('DynamicFormConfiguration.filterFieldElement')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="OptionDataResource" :header="$t('DynamicFormConfiguration.OptionDataResource')" sortable class="auto-width-nowrap" >
                                                <template #filter>
                                                    <InputText v-model="filters['OptionDataResource'].value" :placeholder="$t('DynamicFormConfiguration.filterOptionDataResource')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="DBResource" :header="$t('DynamicFormConfiguration.DBResource')" sortable class="auto-width-nowrap" >
                                                <template #filter>
                                                    <InputText v-model="filters['DBResource'].value" :placeholder="$t('DynamicFormConfiguration.filterDBResource')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="Mandatory" :header="$t('DynamicFormConfiguration.Mandatory')" sortable class="auto-width-nowrap" >
                                                <template #body="slotProps">
                                                    <div style="display: flex; justify-content: center; align-items: center; height: 100%;">
                                                        <input 
                                                        type="checkbox" 
                                                        class="custom-checkbox" 
                                                        :checked="!slotProps.data.Mandatory" 
                                                        disabled
                                                        />
                                                    </div>
                                                </template>
                                                <template #filter>
                                                    <InputText v-model="filters['Mandatory'].value" :placeholder="$t('DynamicFormConfiguration.filterMandatory')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="query" :header="$t('DynamicFormConfiguration.query')" sortable class="auto-width-nowrap" >
                                                <template #filter>
                                                    <InputText v-model="filters['query'].value" :placeholder="$t('DynamicFormConfiguration.filterQuery')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="dataOption" :header="$t('DynamicFormConfiguration.DataOption')" sortable class="auto-width-nowrap" >
                                                <template #filter>
                                                    <InputText v-model="filters['dataOption'].value" :placeholder="$t('DynamicFormConfiguration.filterDataOption')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="Sequence" :header="$t('DynamicFormConfiguration.sequence')" sortable class="auto-width-nowrap" >
                                                <template #filter>
                                                    <InputText v-model="filters['Sequence'].value" :placeholder="$t('DynamicFormConfiguration.filterSequence')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="CreatedBy" :header="$t('DynamicFormConfiguration.createdBy')" sortable  v-if="ShowAllColumns" class="auto-width-nowrap">
                                                <template #filter>
                                                    <InputText v-model="filters['CreatedBy'].value" :placeholder="$t('DynamicFormConfiguration.filtercreatedBy')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="CreatedByName" :header="$t('DynamicFormConfiguration.CreatedByName')" sortable  v-if="ShowAllColumns" class="auto-width-nowrap">
                                                <template #filter>
                                                    <InputText v-model="filters['CreatedByName'].value" :placeholder="$t('DynamicFormConfiguration.filterCreatedByName')" class="small-input" />
                                                </template>
                                            </Column>
                                            <Column field="CreatedDate" :header="$t('DynamicFormConfiguration.createdDate')" sortable  v-if="ShowAllColumns" class="auto-width-nowrap">
                                                <template #filter>
                                                    <InputText v-model="filters['CreatedDate'].value" :placeholder="$t('DynamicFormConfiguration.filtercreatedDate')" class="small-input" />
                                                </template>
                                            </Column>
                                            <Column field="UpdatedBy" :header="$t('DynamicFormConfiguration.UpdatedBy')" sortable  v-if="ShowAllColumns" class="auto-width-nowrap">
                                                <template #filter>
                                                    <InputText v-model="filters['UpdatedBy'].value" :placeholder="$t('DynamicFormConfiguration.FilterUpdatedBy')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="UpdatedByName" :header="$t('DynamicFormConfiguration.updatedByName')" sortable  v-if="ShowAllColumns" class="auto-width-nowrap">
                                                <template #filter>
                                                    <InputText v-model="filters['UpdatedByName'].value" :placeholder="$t('DynamicFormConfiguration.filterupdatedByName')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="UpdatedDate" :header="$t('DynamicFormConfiguration.UpdatedDate')" sortable  v-if="ShowAllColumns" class="auto-width-nowrap">
                                                <template #filter>
                                                    <InputText v-model="filters['UpdatedDate'].value" :placeholder="$t('DynamicFormConfiguration.FilterUpdatedDate')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="Action" :header="$t('Masterdata.Action')" style="width:16rem" class="auto-width-nowrap action-center">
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
                                            <fieldset class="custom-fieldset">
                                                <legend ><label class="custom-legend" :class="{ 'dark-mode': isDarkMode }"><h5>{{$t('DynamicFormConfiguration.DynamicFormConfiguration')}}</h5></label> </legend>
                                                <div class="row">
                                                    <div class="col-md-6">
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
                                                                <template #noResult>
                                                                    {{$t('global.nomatchingData')}}
                                                                </template>
                                                                </Multiselect>
                                                                <p v-if="!isSelectedFormType" class="error-message">
                                                                    {{$t('DynamicFormConfiguration.provTextboxFormType')}}
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div class="row row-space">
                                                            <div class="col-md-5">
                                                                <label for="ddlFieldName">{{$t('DynamicFormConfiguration.FieldName')}} <span class="text-danger">*</span></label>
                                                            </div>
                                                            <div class="col-md-7">
                                                                <Multiselect id="ddlFieldName"
                                                                v-model="selectedFieldName"
                                                                :options="TableMappingFieldNameOptions"
                                                                :multiple="false"
                                                                :close-on-select="true"
                                                                :preserve-selection="true"
                                                                :placeholder="$t('global.selectoptions')"
                                                                :noOptionsText="$t('global.nooptions')"
                                                                label="text"
                                                                track-by="id"
                                                                :allow-clear="true"
                                                                class="custom-multiselect"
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
                                                        <div class="row row-space">
                                                            <div class="col-md-5">
                                                                <label for="txtFieldType">{{$t('DynamicFormConfiguration.FieldType')}} </label>
                                                            </div>
                                                            <div class="col-md-7">
                                                                <textarea class="form-control form-control-sm text-black" v-model="fieldType" id="txtFieldType" rows="1"
                                                                readonly maxLength="150"></textarea>
                                                            </div>
                                                        </div>
                                                        <div class="row row-space">
                                                            <div class="col-md-5">
                                                                <label for="txtFieldLength">{{$t('DynamicFormConfiguration.FieldLength')}}</label>
                                                            </div>
                                                            <div class="col-md-7">
                                                                <textarea class="form-control form-control-sm text-black" v-model="fieldLength" id="txtFieldLength" rows="1"
                                                                readonly maxLength="150"></textarea>
                                                            </div>
                                                        </div>
                                                        <div class="row row-space">
                                                            <div class="col-md-5">
                                                                <label for="CKMandatory">{{$t('DynamicFormConfiguration.Mandatory')}} </label>
                                                            </div>
                                                            <div class="col-md-7">
                                                                <input class="custom-checkbox" :checked="!allowNull" type="checkbox" id="CKMandatory" disabled
                                                                ></input>
                                                            </div>
                                                        </div>
                                                        <div class="row row-space">
                                                            <div class="col-md-5">
                                                                <label for="ddlsequence">{{$t('DynamicFormConfiguration.sequence')}} <span class="text-danger">*</span></label>
                                                            </div>
                                                            <div class="col-md-7">
                                                                <Multiselect id="ddlsequence"
                                                                v-model="selectedsequence"
                                                                :options="SequenceOptions"
                                                                :multiple="false"
                                                                :close-on-select="true"
                                                                :preserve-selection="true"
                                                                :placeholder="$t('global.selectoptions')"
                                                                :noOptionsText="$t('global.nooptions')"
                                                                :disabled="isReadOnly"
                                                                label="name"
                                                                track-by="id"
                                                                :allow-clear="true"
                                                                class="custom-multiselect"
                                                                >
                                                                <template #noResult>
                                                                    {{$t('global.nomatchingData')}}
                                                                </template>
                                                                </Multiselect>
                                                                <p v-if="!isselectedsequence" class="error-message">
                                                                    {{$t('DynamicFormConfiguration.SlectDBResource')}}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div class="col-md-6 ">
                                                        <div class="row row-space mt-3">
                                                                <div class="col-md-5">
                                                                    <label for="ddlFieldElement">{{$t('DynamicFormConfiguration.FieldElement')}} <span class="text-danger">*</span></label>
                                                                </div>
                                                                <div class="col-md-7">
                                                                    <Multiselect id="ddlFieldElement"
                                                                    v-model="selectedFieldElement"
                                                                    :options="filteredFieldElementOptions|| []"
                                                                    :multiple="false"
                                                                    :close-on-select="true"
                                                                    :preserve-selection="true"
                                                                    :placeholder="$t('global.selectoptions')"
                                                                    :noOptionsText="$t('global.nooptions')"
                                                                    label="name"
                                                                    track-by="id"
                                                                    :allow-clear="true"
                                                                    class="custom-multiselect"
                                                                    >
                                                                    <template #noResult>
                                                                        {{$t('global.nomatchingData')}}
                                                                    </template>
                                                                    </Multiselect>
                                                                    <p v-if="!isselectedFieldElement" class="error-message">
                                                                        {{$t('DynamicFormConfiguration.SlectFieldElement')}}
                                                                    </p>
                                                                </div>
                                                        </div>
                                                        <div class="row row-space"v-if="selectedFieldElement?.name ==='Radiobox'|| selectedFieldElement?.name === 'Checkbox'|| selectedFieldElement?.name === 'Dropdown'">
                                                            <div class="col-md-5">
                                                                <label for="ddlOptionDataResource">{{$t('DynamicFormConfiguration.OptionDataResource')}} <span class="text-danger">*</span></label>
                                                            </div>
                                                            <div class="col-md-7">
                                                                <Multiselect id="ddlOptionDataResource"
                                                                v-model="selectOptionDataResource"
                                                                :options="OptionsDataResource"
                                                                :multiple="false"
                                                                :close-on-select="true"
                                                                :preserve-selection="true"
                                                                :placeholder="$t('global.selectoptions')"
                                                                :noOptionsText="$t('global.nooptions')"
                                                                label="name"
                                                                track-by="id"
                                                                :allow-clear="true"
                                                                class="custom-multiselect"
                                                                >
                                                                <template #noResult>
                                                                    {{$t('global.nomatchingData')}}
                                                                </template>
                                                                </Multiselect>
                                                                <p v-if="!isselectOptionDataResource" class="error-message">
                                                                    {{$t('DynamicFormConfiguration.SlectFieldElement')}}
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div class="row row-space" v-if="selectOptionDataResource?.name ==='Execute Query' &&selectedFieldElement?.name !=='Textbox'">
                                                            <div class="col-md-5">
                                                                <label for="ddlDBResource">{{$t('DynamicFormConfiguration.DBResource')}} <span class="text-danger">*</span></label>
                                                            </div>
                                                            <div class="col-md-7">
                                                                <Multiselect id="ddlDBResource"
                                                                v-model="selecteddbResource"
                                                                :options="dbResourceOptions"
                                                                :multiple="false"
                                                                :close-on-select="true"
                                                                :preserve-selection="true"
                                                                :placeholder="$t('global.selectoptions')"
                                                                :noOptionsText="$t('global.nooptions')"
                                                                label="name"
                                                                track-by="id"
                                                                :allow-clear="true"
                                                                class="custom-multiselect"
                                                                >
                                                                <template #noResult>
                                                                    {{$t('global.nomatchingData')}}
                                                                </template>
                                                                </Multiselect>
                                                                <p v-if="!isselecteddbResource" class="error-message">
                                                                    {{$t('DynamicFormConfiguration.SlectDBResource')}}
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div class="row row-space" v-if="selectOptionDataResource?.name ==='Execute Query' &&selectedFieldElement?.name !=='Textbox'">
                                                            <div class="col-md-5">
                                                            <label for="txtquery">{{$t('DynamicFormConfiguration.query')}} <span class="text-danger">*</span>
                                                                <i class="pi pi-info" 
                                                                    v-tooltip="'Available Parameter to Use @Userid and @Plant'"></i>
                                                                </label>
                                                            </div>
                                                            <div class="col-md-7">
                                                                <textarea class="form-control form-control-sm text-black" v-model="txtquerymodel" id="txtquery" rows="5"
                                                                 :placeholder="'Query Example: SELECT plant AS label, plant AS id FROM tplant Where plant = @plant'"></textarea>
                                                                <p v-if="!istxtquerymodel" class="error-message">
                                                                    {{$t('DynamicFormConfiguration.provTextboxquery')}}
                                                                </p>
                                                            </div>
                                                            <div class="dialog-footer">
                                                                <Button :label="$t('DynamicFormConfiguration.Test')" icon="pi pi-check" class="p-button-text p-button-outlined p-button-success" @click="GetTestingQueryResult " />
                                                            </div>
                                                        </div>
                                                        <div class="row row-space" v-if="selectOptionDataResource?.name ==='Manual Input' &&selectedFieldElement?.name !=='Textbox'">
                                                            <div class="col-md-5">
                                                            <label for="txtquery">{{$t('DynamicFormConfiguration.OptionValue')}} <span class="text-danger">*</span></label>
                                                            </div>
                                                            <div class="col-md-7">
                                                                <textarea class="form-control form-control-sm text-black" v-model="txtqueryoptionmodel" id="txtqueryoption" rows="5"
                                                                maxLength="150"></textarea>
                                                                <p v-if="!istxtqueryoptionmodel" class="error-message">
                                                                    {{$t('DynamicFormConfiguration.provTextboxManualinputvalue')}}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </fieldset>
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

                                <div class="dialog-content-row">
                                    <div class="col-md-12">
                                                <div class="row">
                                                    <div class="col-md-6">
                                                        <div class="field">
                                                            <!-- <label for="FormTypeAdv">{{ $t('DynamicFormConfiguration.FormType') }}</label>
                                                            <InputText id="FormTypeAdv" type="text" class="dialog-input mr-2" v-model="FormTypeAdvValue" @keydown.enter="SearchADVValueclick"/> -->
                                                            <!-- <div class="row row-space mt-3">
                                                            <div class="col-md-5"> -->
                                                                <label for="FormTypeAdv">{{$t('DynamicFormConfiguration.FormType')}}</label>
                                                            <!-- </div> -->
                                                            <!-- <div class="col-md-7"> -->
                                                                <Multiselect id="FormTypeAdv"
                                                                v-model="FormTypeAdvValue"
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
                                                                >
                                                                <template #noResult>
                                                                    {{$t('global.nomatchingData')}}
                                                                </template>
                                                                </Multiselect>
                                                            <!-- </div>
                                                        </div> -->
                                                        </div>
                                                        <div class="field">
                                                            <!-- <label for="FieldNameAdv">{{ $t('DynamicFormConfiguration.FieldName') }}</label>
                                                            <InputText id="FieldNameAdv" type="text" class="dialog-input mr-2" v-model="FieldNameAdvValue" @keydown.enter="SearchADVValueclick"/> -->
                                                            <label for="FieldNameAdv">{{$t('DynamicFormConfiguration.FieldName')}}</label>
                                                            <!-- </div> -->
                                                            <!-- <div class="col-md-7"> -->
                                                                <Multiselect id="FieldNameAdv"
                                                                v-model="FieldNameAdvValue"
                                                                :options="TableMappingFieldNameOptionsForADV"
                                                                :multiple="false"
                                                                :close-on-select="true"
                                                                :preserve-selection="true"
                                                                :placeholder="$t('global.selectoptions')"
                                                                :noOptionsText="$t('global.nooptions')"
                                                                label="id"
                                                                track-by="id"
                                                                :allow-clear="true"
                                                                class="custom-multiselect"
                                                                >
                                                                </Multiselect>
                                                            <!-- </div>
                                                        </div> -->
                                                        </div>
                                                        <div class="field">
                                                                <label for="FieldTypeAdv">{{ $t('DynamicFormConfiguration.FieldType') }}</label>
                                                                <InputText id="FieldTypeAdv" type="text" class="dialog-input mr-2" v-model="FieldTypeAdvValue" @keydown.enter="SearchADVValueclick"/>
                                                        </div>
                                                        <div class="field">
                                                                <label for="FieldLengthAdv">{{ $t('DynamicFormConfiguration.FieldLength') }}</label>
                                                                <InputText id="FieldLengthAdv" type="text" class="dialog-input mr-2" v-model="FieldLengthAdvValue" @keydown.enter="SearchADVValueclick"/>
                                                        </div>
                                                        <div class="field">
                                                            <label for="MandatoryAdv">{{ $t('DynamicFormConfiguration.Mandatory') }}</label>
                                                            <InputText id="MandatoryAdv" type="text" class="dialog-input mr-2" v-model="MandatoryAdvValue" @keydown.enter="SearchADVValueclick"/>
                                                        </div>
                                                        <div class="field">
                                                            <label for="SequenceAdv">{{ $t('DynamicFormConfiguration.sequence') }}</label>
                                                            <InputText id="SequenceAdv" type="text" class="dialog-input mr-2" v-model="SequenceAdvValue" @keydown.enter="SearchADVValueclick"/>
                                                        </div>
                                                        
                                                    </div>
                                                    <div class="col-md-6">
                                                        <div class="field">
                                                            <!-- <label for="FieldElementAdv">{{ $t('DynamicFormConfiguration.FieldElement') }}</label>
                                                            <InputText id="FieldElementAdv" type="text" class="dialog-input mr-2" v-model="FieldElementAdvValue" @keydown.enter="SearchADVValueclick"/> -->
                                                            <label for="FieldElementAdv">{{$t('DynamicFormConfiguration.FieldElement')}}</label>
                                                                <!-- </div> -->
                                                                <!-- <div class="col-md-7"> -->
                                                                    <Multiselect id="FieldElementAdv"
                                                                    v-model="FieldElementAdvValue"
                                                                    :options="FieldElementOptions"
                                                                    :multiple="false"
                                                                    :close-on-select="true"
                                                                    :preserve-selection="true"
                                                                    :placeholder="$t('global.selectoptions')"
                                                                    :noOptionsText="$t('global.nooptions')"
                                                                    label="name"
                                                                    track-by="id"
                                                                    :allow-clear="true"
                                                                    class="custom-multiselect"
                                                                    >
                                                                    <template #noResult>
                                                                        {{$t('global.nomatchingData')}}
                                                                    </template>
                                                                    </Multiselect>
                                                        </div>
                                                        <div class="field">
                                                            <!-- <label for="OptionDataResourceAdv">{{ $t('DynamicFormConfiguration.OptionDataResource') }}</label>
                                                            <InputText id="OptionDataResourceAdv" type="text" class="dialog-input mr-2" v-model="OptionDataResourceAdvValue" @keydown.enter="SearchADVValueclick"/> -->
                                                            <label for="OptionDataResourceAdv">{{$t('DynamicFormConfiguration.OptionDataResource')}}</label>
                                                            <!-- </div>
                                                            <div class="col-md-7"> -->
                                                                <Multiselect id="OptionDataResourceAdv"
                                                                v-model="OptionDataResourceAdvValue"
                                                                :options="OptionsDataResource"
                                                                :multiple="false"
                                                                :close-on-select="true"
                                                                :preserve-selection="true"
                                                                :placeholder="$t('global.selectoptions')"
                                                                :noOptionsText="$t('global.nooptions')"
                                                                label="name"
                                                                track-by="id"
                                                                :allow-clear="true"
                                                                class="custom-multiselect"
                                                                >
                                                                <template #noResult>
                                                                    {{$t('global.nomatchingData')}}
                                                                </template>
                                                                </Multiselect>
                                                            <!-- </div>
                                                        </div> -->
                                                        </div>
                                                        <div class="field">
                                                            <!-- <label for="DBResourceAdv">{{ $t('DynamicFormConfiguration.DBResource') }}</label>
                                                            <InputText id="DBResourceAdv" type="text" class="dialog-input mr-2" v-model="DBResourceAdvValue" @keydown.enter="SearchADVValueclick"/> -->

                                                                <label for="DBResourceAdv">{{$t('DynamicFormConfiguration.DBResource')}}</label>
                                                                <Multiselect id="DBResourceAdv"
                                                                v-model="DBResourceAdvValue"
                                                                :options="dbResourceOptions"
                                                                :multiple="false"
                                                                :close-on-select="true"
                                                                :preserve-selection="true"
                                                                :placeholder="$t('global.selectoptions')"
                                                                :noOptionsText="$t('global.nooptions')"
                                                                label="name"
                                                                track-by="id"
                                                                :allow-clear="true"
                                                                class="custom-multiselect"
                                                                >
                                                                <template #noResult>
                                                                    {{$t('global.nomatchingData')}}
                                                                </template>
                                                                </Multiselect>
                                                        </div>
                                                        <div class="field">
                                                            <label for="QueryAdv">{{ $t('DynamicFormConfiguration.query') }}</label>
                                                            <InputText id="QueryAdv" type="text" class="dialog-input mr-2" v-model="QueryAdvValue" @keydown.enter="SearchADVValueclick"/>
                                                        </div>
                                                        <div class="field">
                                                            <label for="DataOptionAdv">{{ $t('DynamicFormConfiguration.DataOption') }}</label>
                                                            <InputText id="DataOption" type="text" class="dialog-input mr-2" v-model="DataOptionAdvValue" @keydown.enter="SearchADVValueclick"/>
                                                        </div>
                                                    </div>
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
                                                    tableStyle="min-width: 100%" >
                                            <Column field="Plant" :header="$t('DynamicFormConfiguration.plant')" sortable class="auto-width-nowrap">
                                                <template #filter>
                                                    <InputText v-model="invalidDataFilters['plant'].value" :placeholder="$t('DynamicFormConfiguration.filterplant')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="FormType" :header="$t('DynamicFormConfiguration.FormType')" sortable class="auto-width-nowrap" >
                                                <template #filter>
                                                    <InputText v-model="invalidDataFilters['FormType'].value" :placeholder="$t('DynamicFormConfiguration.filterFormType')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="FieldName" :header="$t('DynamicFormConfiguration.FieldName')" sortable class="auto-width-nowrap" >
                                                <template #filter>
                                                    <InputText v-model="invalidDataFilters['FieldName'].value" :placeholder="$t('DynamicFormConfiguration.filterFieldName')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="FieldType" :header="$t('DynamicFormConfiguration.FieldType')" sortable class="auto-width-nowrap" >
                                                <template #filter>
                                                    <InputText v-model="invalidDataFilters['FieldType'].value" :placeholder="$t('DynamicFormConfiguration.filterFieldType')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="FieldLength" :header="$t('DynamicFormConfiguration.FieldLength')" sortable class="auto-width-nowrap" >
                                                <template #filter>
                                                    <InputText v-model="invalidDataFilters['FieldLength'].value" :placeholder="$t('DynamicFormConfiguration.filterFieldLength')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="FieldElement" :header="$t('DynamicFormConfiguration.FieldElement')" sortable class="auto-width-nowrap" >
                                                <template #filter>
                                                    <InputText v-model="invalidDataFilters['FieldElement'].value" :placeholder="$t('DynamicFormConfiguration.filterFieldElement')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="OptionDataResource" :header="$t('DynamicFormConfiguration.OptionDataResource')" sortable class="auto-width-nowrap" >
                                                <template #filter>
                                                    <InputText v-model="invalidDataFilters['OptionDataResource'].value" :placeholder="$t('DynamicFormConfiguration.filterOptionDataResource')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="DBResource" :header="$t('DynamicFormConfiguration.DBResource')" sortable class="auto-width-nowrap" >
                                                <template #filter>
                                                    <InputText v-model="invalidDataFilters['DBResource'].value" :placeholder="$t('DynamicFormConfiguration.filterDBResource')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="Mandatory" :header="$t('DynamicFormConfiguration.Mandatory')" sortable class="auto-width-nowrap" >
                                                <template #filter>
                                                    <InputText v-model="invalidDataFilters['Mandatory'].value" :placeholder="$t('DynamicFormConfiguration.filterMandatory')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="query" :header="$t('DynamicFormConfiguration.query')" sortable class="auto-width-nowrap" >
                                                <template #filter>
                                                    <InputText v-model="invalidDataFilters['query'].value" :placeholder="$t('DynamicFormConfiguration.filterQuery')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="DataOption" :header="$t('DynamicFormConfiguration.DataOption')" sortable class="auto-width-nowrap" >
                                                <template #filter>
                                                    <InputText v-model="invalidDataFilters['dataOption'].value" :placeholder="$t('DynamicFormConfiguration.filterDataOption')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="Sequence" :header="$t('DynamicFormConfiguration.sequence')" sortable class="auto-width-nowrap" >
                                                <template #filter>
                                                    <InputText v-model="invalidDataFilters['Sequence'].value" :placeholder="$t('DynamicFormConfiguration.filterSequence')" class="small-input"/>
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
                                    class="p-button-text p-button-outlined p-button-danger"
                                    @click="hideInvalidDataDialog"
                                />
                            </div>
                            </Dialog>
                            <Dialog
                            v-model:visible="isTestingQueryDialogVisible"
                            modal
                            class="medium-dialog"
                            :closable="false"
                            :draggable="false">

                            <template #header>
                                <div class="dialog-header">
                                    <span>{{ $t('DynamicFormConfiguration.QueryResult') }}</span>
                                    <Button icon="pi pi-times" class="p-button-text p-dialog-close" @click="hideTestingQueryDialog" />
                                </div>
                            </template>

                            <div class="dialog-content-Invalid">
                                <div class="row">
                                    <div class="col-md-10">
                                        <label class="mr-2">{{ $t('Masterdata.show') }} <input class="form-control form-control-sm " v-model="rowsPerPageTestQuery" @input="updateRowsPerPageTestQuery" value="10" style="width:80px; display:unset;" type="number" min="1"> {{ $t('Masterdata.entries') }}</label>
                                        <InputText v-model="TestingQueryFilters['global'].value" :placeholder="$t('Masterdata.filterallcolumns')"  />
                                    </div>
                                    <div class="col-md-2">
                                        <Button :label="$t('Masterdata.export')" icon="pi pi-file-import" @click="exportTestingQueryXLSX" class="small-button-invalid "/>
                                    </div>
                                </div>
                                <div class="row">
                                    <div class="col-xl-12 col-lg-12 col-md-12 col-sm-12 col-12 nopadding tablediv">
                                        <DataTable ref="dtTestingQuery" :value="TestingQueryDataTable"  :filters="TestingQueryFilters"  filterDisplay="row" paginator :rows="rowsPerPageTestQuery"
                                                    :paginatorTemplate="customPaginatorTemplate" class="small-input" dataKey="idf"
                                                    :currentPageReportTemplate="
                                                    $t('showing') + ' {first} ' +
                                                    $t('to') + ' {last} ' +
                                                    $t('of') + ' {totalRecords} ' +
                                                    $t('Masterdata.entries')
                                                "
                                                    tableStyle="min-width: 100%" :rowClass="rowClass" >
                                                    <Column
                                                        v-for="col in dynamicColumns"
                                                        :key="col.field"
                                                        :field="col.field"
                                                        :header="col.header"
                                                        sortable
                                                        class="auto-width-nowrap"
                                                    >
                                                        <template #filter>
                                                            <InputText v-model="TestingQueryFilters[col.field].value" :placeholder="$t(`DynamicFormConfiguration.filter`)" class="small-input"/>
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
                                    class="p-button-text p-button-outlined p-button-danger"
                                    @click="hideTestingQueryDialog"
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

<script setup>
import { useMeta } from '@/utils/use-meta';

import { useI18n } from 'vue-i18n';
const { t } = useI18n();

useMeta({ title: t('DynamicFormConfiguration') });

import { ref,onBeforeMount, onMounted,onUnmounted , computed,watch  } from 'vue';
import { useToast } from 'vue-toastification';
import Multiselect from '@suadelabs/vue3-multiselect';
import '@suadelabs/vue3-multiselect/dist/vue3-multiselect.css';
import DataTable from 'primevue/datatable';
import Column from 'primevue/column';
import Toolbar from 'primevue/toolbar';
import Button from 'primevue/button';
import InputText from 'primevue/inputtext';
import { Tooltip } from 'primevue/tooltip';
// Tooltip.bind(document.querySelectorAll('[data-pr-tooltip]'));
// defineDirective('tooltip', Tooltip);
import { FilterMatchMode } from 'primevue/api';
import { format } from 'date-fns';
import { useConfirm } from 'primevue/useconfirm';
import 'primeicons/primeicons.css'
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';


const store = useStore()
const toast = useToast();
const router = useRouter();

const FieldElementOptions = ref([
    { id: 'Textbox', name: 'Textbox' },
    { id: 'Dropdown', name: 'Dropdown' },
    { id: 'Checkbox', name: 'Checkbox' },
    { id: 'Radiobox', name: 'Radiobox' }
]);

const filteredFieldElementOptions = computed(() => {
        const allowedTypes = ['bit'];

        return allowedTypes.includes(fieldType.value)
        ? FieldElementOptions.value
        : [
              { id: "Textbox", name: "Textbox" },
              { id: "Dropdown", name: "Dropdown" }
          ];
    });

const OptionsDataResource = [
    { id: 'Manual Input', name: 'Manual Input' },
    { id: 'Execute Query', name: 'Execute Query' }
];
const dbResourceOptions = [
    { id: 'CAR', name: 'CAR' },
    { id: 'MDM', name: 'MDM' },
    { id: 'sploeelot', name: 'LotCard' },
    { id: 'sploee', name: 'OEE' },
    { id: 'qmm', name: 'QMM' },
];

const SelectedFormType = ref(null);
const FormType =ref(null)
const selectedFieldElement =ref(null);
const selectOptionDataResource =ref(null);
const fieldType = ref("");
const fieldLength = ref(null);
const allowNull = ref("");
const activeTab = ref('list');
const FormTypeOptions = ref([]);
const txtquerymodel = ref(null);
const txtqueryoptionmodel = ref(null);
const selectedsequence =ref("");
const DynamicFormoptions = ref([]);

//Adv Search Model
const FormTypeAdvValue = ref("");
const FieldNameAdvValue = ref("");
const FieldTypeAdvValue = ref("");
const FieldLengthAdvValue = ref("");
const MandatoryAdvValue = ref("");
const FieldElementAdvValue = ref("");
const OptionDataResourceAdvValue = ref("");
const DBResourceAdvValue = ref("");
const QueryAdvValue = ref("");
const DataOptionAdvValue = ref("");
const SequenceAdvValue = ref("");
const selectedFieldName = ref(null);
const selecteddbResource = ref(null);
const DynamicFormData = ref([]);
const dynamicModels = ref({});
const existingFieldNames = [];
const datatable = ref([]);
const isAddMode = ref(false);

const rowsPerPage = ref(100);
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
const isviewOnly = ref(true);
const SearchValue = ref('');
const SearchADVValue = ref('');
const triggerFileUpload = () => {
    fileInput.value.click();
};
const isReadOnly = ref(false);
const isReadOnlyFN = ref(false);
const isReadOnlyFT = ref(false);
const invalidDataTable = ref([]);
const TestingQueryDataTable = ref([]);
const dynamicColumns = ref([]);
const dataValidCount = ref(0);
const dataInvalidCount = ref(0);
const rowsPerPageInvaliddata = ref(10);
const rowsPerPageTestQuery = ref(10);
const isInvalidDataDialogVisible = ref(false);
const isTestingQueryDialogVisible = ref(false);

const SequenceOptions = computed(() => {
    
    if (!DynamicFormData.value || DynamicFormData.value.length === 0) {
        return [];
    }

       // Get the selected form type
    const formType = SelectedFormType.value?.text || SelectedFormType.value || ''; 
    const userPlant = store.getters['auth/getUserPlant'];

    // Generate sequence dynamically based on sequence number and field name
    if (!isAddMode.value) {
        return DynamicFormData.value
        .filter((item) => item.FormType === formType &&  item.plant == userPlant)
        .map((item) => {
        return {
            id: parseInt(item.Sequence, 10) || 0,
            name:parseInt(item.Sequence, 10) || 0
            };
        }).sort((a, b) => a.id - b.id); 
    }else{
        return DynamicFormData.value
        .map((item) => {
        return {
            id: parseInt(item.Sequence, 10) || 0,
            name: parseInt(item.Sequence, 10) || 0
            };
        }).sort((a, b) => a.id - b.id); 
    }
});

const isDarkMode = computed(() => store.getters['isDarkMode']);

const isSelectedFormType = computed(() => {
    return SelectedFormType.value || (!SelectedFormType.value  === false)
});
const isselectedFieldElement = computed(() => {
    return selectedFieldElement.value || (!selectedFieldElement.value  === false)
});
const isselectOptionDataResource = computed(() =>{
    return selectOptionDataResource.value || (!selectOptionDataResource.value === false)
})
const isselecteddbResource = computed(() => {
    return selecteddbResource.value || (!selecteddbResource.value  === false)
});
const istxtquerymodel = computed(() => {
    return txtquerymodel.value || (!txtquerymodel.value  === false)
});
const istxtqueryoptionmodel = computed(() => {
    return txtqueryoptionmodel.value || (!txtqueryoptionmodel.value  === false)
});
const isselectedsequence = computed(() => {
    return selectedsequence.value || (!selectedsequence.value  === false)
});
const isselectedFields = computed(() => {
    return selectedFieldName.value || (!selectedFieldName.value === false)
});

    const handleFileUpload = async (event) => {
        file.value = event.target.files[0];

      if (file) {
         await Import();
         await GetDynamicFormConfiguration();
      }
    };

    const hideInvalidDataDialog = () => {
        isInvalidDataDialogVisible.value = false;
        invalidDataTable.value = [];
        dataValidCount.value = 0;
        dataInvalidCount.value = 0;
    };

    const hideTestingQueryDialog = () => {
        isTestingQueryDialogVisible.value = false;
    };

    const invalidDataFilters = ref({
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
        plant : { value: null, matchMode: FilterMatchMode.CONTAINS },
        FormType: { value: null, matchMode: FilterMatchMode.CONTAINS },
        FieldName: { value: null, matchMode: FilterMatchMode.CONTAINS },
        FieldType: { value: null, matchMode: FilterMatchMode.CONTAINS },
        FieldLength: { value: null, matchMode: FilterMatchMode.CONTAINS },
        Mandatory: { value: null, matchMode: FilterMatchMode.CONTAINS },
        FieldElement: { value: null, matchMode: FilterMatchMode.CONTAINS },
        OptionDataResource: { value: null, matchMode: FilterMatchMode.CONTAINS },
        DBResource: { value: null, matchMode: FilterMatchMode.CONTAINS },
        query: { value: null, matchMode: FilterMatchMode.CONTAINS },
        dataOption: { value: null, matchMode: FilterMatchMode.CONTAINS },
        Sequence: { value: null, matchMode: FilterMatchMode.CONTAINS },
        ['Issue Remark']: { value: null, matchMode: FilterMatchMode.CONTAINS }
    });

    const TestingQueryFilters = ref ({
        global: { value: null, matchMode: FilterMatchMode.CONTAINS }
    });

    const filters = ref({
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
        plant : { value: null, matchMode: FilterMatchMode.CONTAINS },
        FormType: { value: null, matchMode: FilterMatchMode.CONTAINS },
        FieldName: { value: null, matchMode: FilterMatchMode.CONTAINS },
        FieldType: { value: null, matchMode: FilterMatchMode.CONTAINS },
        FieldLength: { value: null, matchMode: FilterMatchMode.CONTAINS },
        Mandatory: { value: null, matchMode: FilterMatchMode.CONTAINS },
        FieldElement: { value: null, matchMode: FilterMatchMode.CONTAINS },
        OptionDataResource: { value: null, matchMode: FilterMatchMode.CONTAINS },
        DBResource: { value: null, matchMode: FilterMatchMode.CONTAINS },
        query: { value: null, matchMode: FilterMatchMode.CONTAINS },
        dataOption: { value: null, matchMode: FilterMatchMode.CONTAINS },
        Sequence: { value: null, matchMode: FilterMatchMode.CONTAINS },
        CreatedBy: { value: null, matchMode: FilterMatchMode.CONTAINS },
        CreatedByName: { value: null, matchMode: FilterMatchMode.CONTAINS },
        CreatedDate: { value: null, matchMode: FilterMatchMode.CONTAINS },
        UpdatedBy: { value: null, matchMode: FilterMatchMode.CONTAINS },
        UpdatedByName: { value: null, matchMode: FilterMatchMode.CONTAINS },
        UpdatedDate: { value: null, matchMode: FilterMatchMode.CONTAINS }
    });

    const cancelEdit = () => {
        activeTab.value = 'list';
        // editForm.value = {  DynamicFormConfiguration :'' };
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
        GetDynamicFormConfiguration();
    if (FormTypeAdvValue.value?.text?.trim() !== ''
        || FieldNameAdvValue.value?.id?.trim() !== ''
        || FieldTypeAdvValue.value.trim() !== ''
        || FieldLengthAdvValue.value.trim() !== ''
        || MandatoryAdvValue.value.trim() !== ''
        || FieldElementAdvValue.value?.id?.trim() !== ''
        || OptionDataResourceAdvValue.value?.id?.trim() !== ''
        || DBResourceAdvValue.value?.id?.trim() !== ''
        || QueryAdvValue.value.trim() !== ''
        || DataOptionAdvValue.value.trim() !== ''
        || SequenceAdvValue.value.trim() !== '') {
           searchTriggered.value = true;
        }
        else
        {
            searchTriggered.value = false;
        }
        hideSearchADVDialog();
    }

    const addNewRecord = () => {
        // editForm.value = {  DynamicFormConfiguration : '' };

        SelectedFormType.value =''
        selectedFieldName.value =''
        fieldType.value =''
        fieldLength.value =''
        allowNull.value =''
        selectedFieldElement.value =''
        selectOptionDataResource.value =''
        selecteddbResource.value =''
        txtquerymodel.value = null;
        txtqueryoptionmodel.value = null
        selectedsequence.value =''
        initializeDropdownOptions();
        initializeDropdownOptionss();
        isReadOnly.value = true;
        isReadOnlyFN.value = false;
        isReadOnlyFT.value = false;
        isEditMode.value = false;
        activeTab.value = 'edit';
        isAddMode.value = true;
    };

    const editRecord = (record) =>{
        
        SelectedFormType.value = FormTypeOptions.value.find(option => option.text === record.FormType),
        selectedFieldName.value = TableMappingFieldNameOptions.value.find(option => option.text === record.FieldName),
        fieldType.value = record.FieldType,
        fieldLength.value =  record.FieldLength,
        allowNull.value = record.Mandatory,
        selectedFieldElement.value = FieldElementOptions.value.find(option => option.name === record.FieldElement),
        selectOptionDataResource.value = OptionsDataResource.find(option => option.name === record.OptionDataResource),
        selecteddbResource.value = dbResourceOptions.find(option => option.name === record.DBResource),
        txtquerymodel.value =  record.query,
        txtqueryoptionmodel.value = record.dataOption;
        //Sequwence
        const formType =SelectedFormType.value.text;
        // const filteredSequenceOptions = SequenceOptions.value.filter(option => option.formtype === formType);
        // Set selected sequence
        selectedsequence.value = SequenceOptions.value.find(option => option.id === parseInt(record.Sequence, 10));
        selectedRecord = record;
        isReadOnly.value = false;
        isEditMode.value = true;
        isReadOnlyFN.value = true;
        isReadOnlyFT.value = true;
        activeTab.value = 'edit';
        isAddMode.value = false;
    };

    const rowClass = (data) => {
        
        if (data.delFlag === true && includeDeleted.value) {
            return 'red-background';
        }
            return '';
    };

    const saveEdit = async () => {
        if(selectedFieldElement.value?.name === "Textbox"){
                selecteddbResource.value= "",
                txtquerymodel.value= "",
                txtqueryoptionmodel.value= "",
                selectOptionDataResource.value =""
            }
            if(selectOptionDataResource.value?.name === "Manual Input"){
                selecteddbResource.value= "",
                txtquerymodel.value= ""
            }else{
                txtqueryoptionmodel.value= ""
            }
        if (isEditMode.value) {
            await UpdateData();
            // await GetDynamicFormConfiguration();
            // activeTab.value = 'list';
        } else {
            await InsertNewData();
            // if(IsSuccess)
            // {
            //     await GetDynamicFormConfiguration();
            //     activeTab.value = 'list';
            // }
        }
        // activeTab.value = 'list';
    };

    const handleSearch = () => {
        if (SearchValue.value.trim() !== '') {
            searchTriggered.value = true;
            FormTypeAdvValue.value = '';
            FieldNameAdvValue.value= '';
            FieldTypeAdvValue.value= '';
            FieldLengthAdvValue.value= '';
            MandatoryAdvValue.value= '';
            FieldElementAdvValue.value= '';
            OptionDataResourceAdvValue.value= '';
            DBResourceAdvValue.value= '';
            QueryAdvValue.value= '';
            DataOptionAdvValue.value= '';
            SequenceAdvValue.value= '';
            GetDynamicFormConfiguration();
        } else {
            searchTriggered.value = false;
            FormTypeAdvValue.value = '';
            FieldNameAdvValue.value= '';
            FieldTypeAdvValue.value= '';
            FieldLengthAdvValue.value= '';
            MandatoryAdvValue.value= '';
            FieldElementAdvValue.value= '';
            OptionDataResourceAdvValue.value= '';
            DBResourceAdvValue.value= '';
            QueryAdvValue.value= '';
            DataOptionAdvValue.value= '';
            SequenceAdvValue.value= '';
            GetDynamicFormConfiguration();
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

    
    const updateRowsPerPageTestQuery = (event) => {
        const value = parseInt(event.target.value, 10);
        if (value > 0) {
            rowsPerPageTestQuery.value = value;
        }
        else

        {
            rowsPerPageTestQuery.value = 1;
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

    const exportTestingQueryXLSX = async () => {
    try {
        const dataArray = Array.isArray(TestingQueryDataTable?.value)
            ? TestingQueryDataTable.value
            : [];

        if (dataArray.length === 0) {
            console.warn("No data available to export.");
            return;
        }

        const ExcelJS = require('exceljs');
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Sheet1');

        const fileName = "TestingQueryResult.xlsx";

        const getFilterValue = (filter) => (filter?.value ?? '').toString();
        const globalFilter = getFilterValue(TestingQueryFilters?.global);

        const columns = Array.isArray(dynamicColumns.value)
            ? dynamicColumns.value.map(col => col.field)
            : [];

        if (columns.length === 0) {
            console.warn("No columns available for export.");
            return;
        }

        // Fungsi untuk pencocokan filter (case-insensitive)
        const includesFilter = (dataValue, filterValue) => {
            if (!filterValue) return true;
            const lowerDataValue = (dataValue ?? '').toString().toLowerCase();
            const lowerFilterValue = filterValue.toLowerCase();
            return lowerDataValue.includes(lowerFilterValue);
        };

        const filteredData = dataArray.filter(row => {
            return columns.every(col => includesFilter(row[col], getFilterValue(TestingQueryFilters[col]))) ||
                   columns.some(col => includesFilter(row[col], globalFilter));
        });

        console.log("Filtered Data:", filteredData);

        if (filteredData.length === 0) {
            console.warn("No matching data found after filtering.");
            return;
        }

        const rowsToExport = filteredData;
        
        worksheet.addRow(["Testing Query Export"]);
        worksheet.addRow(columns);

        // Tambahkan data ke worksheet
        rowsToExport.forEach(row => {
            const rowData = columns.map(col => row[col] ?? ""); // Pastikan nilai tidak undefined
            console.log("Adding row:", rowData);
            worksheet.addRow(rowData);
        });

        // Format header
        worksheet.getRow(1).font = { bold: true };
        worksheet.getRow(1).eachCell(cell => {
            cell.fill = {
                type: 'pattern',
                pattern: 'solid',
                fgColor: { argb: '5CA6D3' }
            };
        });

        
        worksheet.columns.forEach((column, index) => {
            let maxLength = columns[index]?.length || 10;
            column.eachCell({ includeEmpty: true }, cell => {
                if (cell.value) {
                    maxLength = Math.max(maxLength, cell.value.toString().length);
                }
            });
            column.width = maxLength + 2;
        });

        // Generate dan download file Excel
        const buffer = await workbook.xlsx.writeBuffer();
        const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });

        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

    } catch (error) {
        console.error('Error generating Excel file:', error);
    }
};

    const exportInvalidDataXLSX = async () => {
    const ExcelJS = require('exceljs');
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Sheet1');

    const fileName = "DynamicFormConfiguration.xlsx";

    const getFilterValue = (filter) => (filter?.value ?? '').toString();
    const global = getFilterValue(invalidDataFilters.value.global);
    const DynamicFormConfiguration = getFilterValue(invalidDataFilters.value.DynamicFormConfiguration);
    const Plant = getFilterValue(invalidDataFilters.value.plant);
    const IssueRemark = getFilterValue(invalidDataFilters.value['Issue Remark']);

    const includesFilter = (dataValue, filterValue) => {
        if (!filterValue) return true;
        const lowerDataValue = (dataValue ?? '').toString().toLowerCase();
        const lowerFilterValue = filterValue.toLowerCase();
        return lowerDataValue.includes(lowerFilterValue);
    };

    const filteredData = invalidDataTable.value.filter(val => {
        return (
            includesFilter(val.DynamicFormConfiguration, DynamicFormConfiguration) &&
            includesFilter(val.Plant, Plant) &&
            includesFilter(val['Issue Remark'], IssueRemark) &&
            (includesFilter(val.DynamicFormConfiguration, global) ||
            includesFilter(val.Plant, global) ||
             includesFilter(val['Issue Remark'], global))
        );
    });

    const rowsToExport = filteredData.slice(0, rowsPerPageInvaliddata.value);

    // Prepare data rows
    const excelRows = [
        ["(Please Don't Delete Highlighted Row)", "", ""],
        ["Mandatory", "Mandatory", "" ],
        ['int',"nvarchar(100)", ""],
        ['Plant','DynamicFormConfiguration', 'Issue Remark'],
        ...rowsToExport.map(row => [
            row['Plant'] || '',
            row['DynamicFormConfiguration'] || '',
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

    const fileName = "DynamicFormConfiguration.xlsx";

    if (DynamicFormData.value.length === 0) {
        toast.warning(t('No data available'));
        return;
    }

    const getFilterValue = (filter) => (filter.value ?? '').toString();
    const global = getFilterValue(filters.value.global);
    const plant = getFilterValue(filters.value.plant);
    const FormType = getFilterValue(filters.value.FormType);
    const FieldName = getFilterValue(filters.value.FieldName);
    const FieldType = getFilterValue(filters.value.FieldType);
    const FieldLength = getFilterValue(filters.value.FieldLength);
    const Mandatory = getFilterValue(filters.value.Mandatory);
    const FieldElement = getFilterValue(filters.value.FieldElement);
    const OptionDataResource = getFilterValue(filters.value.OptionDataResource);
    const DBResource = getFilterValue(filters.value.DBResource);
    const Query = getFilterValue(filters.value.query);
    const DataOption = getFilterValue(filters.value.dataOption);
    const Sequence = getFilterValue(filters.value.Sequence);
    const CreatedBy = getFilterValue(filters.value.CreatedBy);
    const CreatedByName = getFilterValue(filters.value.CreatedByName);
    const CreatedDate = getFilterValue(filters.value.CreatedDate);
    const UpdatedBy = getFilterValue(filters.value.UpdatedBy);
    const UpdatedByName = getFilterValue(filters.value.UpdatedByName);
    const UpdatedDate = getFilterValue(filters.value.UpdatedDate);
    const search = (SearchValue.value ?? '').toString();
    const FormTypeAdvValue = (filters.value.FormTypeAdvValue ?? '').toString();
    const FieldNameAdvValue = (filters.value.FieldNameAdvValue ?? '').toString();
    const FieldTypeAdvValue = (filters.value.FieldTypeAdvValue ?? '').toString();
    const FieldLengthAdvValue = (filters.value.FieldLengthAdvValue ?? '').toString();
    const MandatoryAdvValue = (filters.value.MandatoryAdvValue ?? '').toString();
    const FieldElementAdvValue = (filters.value.FieldElementAdvValue ?? '').toString();
    const OptionDataResourceAdvValue = (filters.value.OptionDataResourceAdvValue ?? '').toString();
    const DBResourceAdvValue = (filters.value.DBResourceAdvValue ?? '').toString();
    const QueryAdvValue = (filters.value.QueryAdvValue ?? '').toString();
    const DataOptionAdvValue = (filters.value.DataOptionAdvValue ?? '').toString();
    const SequenceAdvValue = (filters.value.SequenceAdvValue ?? '').toString();

    // Helper function for filtering
    function includesFilter(dataValue, filterValue) {
        if (!filterValue) return true;
        const lowerDataValue = (dataValue ?? '').toString().toLowerCase();
        const lowerFilterValue = filterValue.toLowerCase();
        return lowerDataValue.includes(lowerFilterValue);
    }

    var filteredData = DynamicFormData.value.filter(val => {
        return (
            includesFilter(val.plant, plant) &&
            includesFilter(val.FormType, FormType) &&
            includesFilter(val.FieldName, FieldName) &&
            includesFilter(val.FieldType, FieldType) &&
            includesFilter(val.FieldLength, FieldLength) &&
            includesFilter(val.Mandatory, Mandatory) &&
            includesFilter(val.FieldElement, FieldElement) &&
            includesFilter(val.OptionDataResource, OptionDataResource) &&
            includesFilter(val.DBResource, DBResource) &&
            includesFilter(val.Query, Query) &&
            includesFilter(val.DataOption, DataOption) &&
            includesFilter(val.Sequence, Sequence) &&
            includesFilter(val.CreatedBy, CreatedBy) &&
            includesFilter(val.CreatedByName, CreatedByName) &&
            includesFilter(val.CreatedDate, CreatedDate) &&
            includesFilter(val.UpdatedBy, UpdatedBy) &&
            includesFilter(val.UpdatedByName, UpdatedByName) &&
            includesFilter(val.UpdatedDate, UpdatedDate) &&
            includesFilter(val.search, search) &&
            //ADV
            (includesFilter(val.FormType, FormTypeAdvValue) ||
            includesFilter(val.FieldName, FieldNameAdvValue) ||
            includesFilter(val.FieldType, FieldTypeAdvValue) ||
            includesFilter(val.FieldLength, FieldLengthAdvValue) ||
            includesFilter(val.Mandatory, MandatoryAdvValue) ||
            includesFilter(val.FieldElement, FieldElementAdvValue) ||
            includesFilter(val.OptionDataResource, OptionDataResourceAdvValue) ||
            includesFilter(val.DBResource, DBResourceAdvValue) ||
            includesFilter(val.Query, QueryAdvValue) ||
            includesFilter(val.DataOption, DataOptionAdvValue) ||
            includesFilter(val.Sequence, SequenceAdvValue)) &&
            //Global
            (includesFilter(val.plant, global) ||
            includesFilter(val.FormType, global) ||
            includesFilter(val.FieldName, global) ||
            includesFilter(val.FieldType, global) ||
            includesFilter(val.FieldLength, global) ||
            includesFilter(val.Mandatory, global) ||
            includesFilter(val.FieldElement, global) ||
            includesFilter(val.OptionDataResource, global) ||
            includesFilter(val.DBResource, global) ||
            includesFilter(val.Query, global) ||
            includesFilter(val.DataOption, global) ||
            includesFilter(val.Sequence, global) ||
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
        ['NO', 'plant','FormType','FieldName','FieldType','FieldLength','Mandatory','FieldElement','OptionDataResource',
        'DBResource','Query','DataOption','Sequence', 'CreatedBy','CreatedByName','CreatedDate','UpdatedBy','UpdatedByName','UpdatedDate','DelFlag'],
        ...rowsToExport.map(row => [
            row['NO'] || '',
            row['plant'] || '',
            row['FormType'] || '',
            row['FieldName'] || '',
            row['FieldType'] || '',
            row['FieldLength'] || '',
            row['Mandatory'] || '',
            row['FieldElement'] || '',
            row['OptionDataResource'] || '',
            row['DBResource'] || '',
            row['query'] || '',
            row['dataOption'] || '',
            row['Sequence'] || '',
            row['CreatedBy'] || '',
            row['CreatedByName'] || '',
            row['CreatedDate'] || '',
            row['UpdatedBy'] || '',
            row['UpdatedByName'] || '',
            row['UpdatedDate'] || '',
            row['delFlag'].toString() || ''
        ])
    ];
    console.log('Excel Rows:', excelRows);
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

    const GetDynamicFormConfiguration = async () => {
    
        const search = SearchValue.value;
        const searchADV = SearchADVValue.value;
        const delflag = includeDeleted.value;
        const userPlant = store.getters['auth/getUserPlant'];

        const data = {
            language : store.state.locale,
            search: search,
            delflag : true,
            formTypeAdv: FormTypeAdvValue.value?.text || '',
            fieldNameAdv: FieldNameAdvValue.value?.id || '',
            fieldTypeAdv: FieldTypeAdvValue.value,
            fieldLengthAdv: FieldLengthAdvValue.value,
            mandatoryAdv: MandatoryAdvValue.value,
            fieldElementAdv: FieldElementAdvValue.value?.id || '',
            optionDataResourceAdv: OptionDataResourceAdvValue.value?.id ||'',
            dbResourceAdv: DBResourceAdvValue.value?.id || '',
            queryAdv: QueryAdvValue.value,
            dataOptionAdv: DataOptionAdvValue.value,
            sequenceAdv: SequenceAdvValue.value,
            Plant : store.getters['auth/getUserPlant'],
            userid: store.getters['auth/getUserId']
        }
        

    const result = await store.dispatch('dfc/GetDynamicFormConfiguration',data);
    if (result != null) {
        // existingFieldNames.value = result.map(item => item.fieldName.trim());
        existingFieldNames.value = result.map(item => ({
            fieldName: item.fieldName ? item.fieldName.trim() : '',
            formType: item.formType ? item.formType.trim() : ''
        }));
        // DynamicFormData.value = result
        // console.log('Initialized Existing Field Names:', existingFieldNames.value);
        // console.log('result:', result);
        DynamicFormData.value = result.map ((item) => ({
            ID: item.id,
            plant : item.plant,
            FormType : item.formType,
            FieldName : item.fieldName,
            FieldType : item.fieldType,
            FieldLength : item.fieldLength,
            Mandatory : item.mandatory,
            FieldElement : item.fieldElement,
            OptionDataResource : item.optionDataResource,
            DBResource : item.dbResource,
            query : item.query,
            dataOption : item.dataOption,
            Sequence : item.sequence,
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
            //datatable
            datatable.value = result
            .filter((item) =>item.plant == userPlant && (includeDeleted.value || item.delFlag === false))
            .map ((item) => ({
            ID: item.id,
            plant : item.plant,
            FormType : item.formType,
            FieldName : item.fieldName,
            FieldType : item.fieldType,
            FieldLength : item.fieldLength,
            Mandatory : item.mandatory,
            FieldElement : item.fieldElement,
            OptionDataResource : item.optionDataResource,
            DBResource : item.dbResource,
            query : item.query,
            dataOption : item.dataOption,
            Sequence : item.sequence,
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
        // modifyqueryField();
         // Initialize `dynamicModels` with default values
         DynamicFormData.value.forEach((field) => {

            if (!dynamicModels.value[field.FieldName]) {
                dynamicModels.value[field.FieldName] = field.FieldElement === 'Checkbox' ? [] : null;
            }
        });
        }
};

    const InsertNewData = async () => {
        
        if(SelectedFormType.value === '' || selectedFieldName.value ==='' || selectedFieldElement.value ===''){
            return toast.warning("Please Select the Mandatory Field First")
        }
        if (selectedFieldElement.value?.name ==="Dropdown" && (selectOptionDataResource.value === null || selectOptionDataResource.value === undefined || selectOptionDataResource.value === ''))
        {
            return toast.warning("Please Select the Option Data Resource")
        }
        if (selectOptionDataResource.value?.name === "Manual Input" && (txtqueryoptionmodel.value === null || txtqueryoptionmodel.value === undefined || txtqueryoptionmodel.value === '' ))
        {
            return toast.warning("Please input Option Value First")
        }
        if (selectOptionDataResource.value?.name === "Execute Query" && (selecteddbResource.value === null || selecteddbResource.value?.id === undefined || selecteddbResource.value === ''))
        {
            return toast.warning("Please Select the Database Resource First")
        }
        if (selectOptionDataResource.value?.name === "Execute Query" && (txtquerymodel.value === null || txtquerymodel.value === undefined || txtquerymodel.value === '' ))
        {
            return toast.warning("Please Input the Query First")
        }

        const queryLower = txtquerymodel?.value?.trim().toLowerCase();
        // Check for forbidden SQL statements
        if (/^\s*(insert|update|delete|drop|alter|truncate|exec|create)\s+/i.test(queryLower)) {
            return toast.error("Only SELECT queries are allowed!");
        }

        // ✅ Check if query has both "label" and "id" as aliases
        const aliasRegex = /\bas\s+(['"]?label['"]?)|\bas\s+(['"]?id['"]?)/gi;
        const aliasMatches = [...queryLower.matchAll(aliasRegex)].map(match => match[1] || match[2]); 
        const hasLabel = aliasMatches.includes("label");
        const hasId = aliasMatches.includes("id");

        if (selectOptionDataResource.value?.name === "Execute Query" && (!hasLabel || !hasId)) {
            return toast.warning("Your query must contain 'AS label' and 'AS id'.\nExample: SELECT plant AS label, plant AS id FROM tplant");
        }

        const data = {
        FormType: SelectedFormType.value.text,
        FieldName: selectedFieldName.value.id,
        fieldType: fieldType.value,
        fieldLength: fieldLength.value,
        Mandatory: allowNull.value || false,
        FieldElement: selectedFieldElement.value.name,
        OptionDataResource: selectOptionDataResource.value?.name,
        DBResource: selecteddbResource.value?.id,
        query: txtquerymodel.value,
        dataOption: txtqueryoptionmodel.value,
        Sequence:selectedsequence.value?.name,
        userid: store.getters['auth/getUserId'],
        plant: store.getters['auth/getUserPlant']
        }
        if (txtquerymodel.value) {
            // Validate the query
            
            if (validateQuery(txtquerymodel.value)) {
                const response = await store.dispatch('dfc/InsertNewData', data);
                if(response.data.success)
                {
                    await GetDynamicFormConfiguration();
                    activeTab.value = 'list';
                }
            } else {
                toast.warning('Cannot insert. Query contains invalid parameters.');
            }
        }
        else
        {
            const response = await store.dispatch('dfc/InsertNewData', data);
            if(response.data.success)
            {
                await GetDynamicFormConfiguration();
                activeTab.value = 'list';
            }
        }
};
const validateQuery = (query) => {
    
  const allowedParams = ['@plant', '@userid'];
  const regex = /@\w+/g; // Matches all parameters starting with @
  const lowerCaseQuery = query.toLowerCase();
  const foundParams = lowerCaseQuery.match(regex) || [];

  // Check if all found parameters are allowed
  const isValid = foundParams.every(param => allowedParams.includes(param));

  return isValid;
};

    const UpdateData = async () => {
        
        if(SelectedFormType.value === '' || selectedFieldName.value ==='' || selectedFieldElement.value ===''){
            return toast.warning("Please Select the Mandatory Field First")
        }
        if (selectedFieldElement.value?.name ==="Dropdown" && (selectOptionDataResource.value === null || selectOptionDataResource.value === undefined || selectOptionDataResource.value === ''))
        {
            return toast.warning("Please Select the Option Data Resource")
        }
        if (selectOptionDataResource.value?.name === "Manual Input" && (txtqueryoptionmodel.value === null || txtqueryoptionmodel.value === undefined || txtqueryoptionmodel.value === '' ))
        {
            return toast.warning("Please input Option Value First")
        }
        if (selectOptionDataResource.value?.name === "Execute Query" && (selecteddbResource.value === null || selecteddbResource.value?.id === undefined || selecteddbResource.value === ''))
        {
            return toast.warning("Please Select the Database Resource First")
        }
        if (selectOptionDataResource.value?.name === "Execute Query" && (txtquerymodel.value === null || txtquerymodel.value === undefined || txtquerymodel.value === '' ))
        {
            return toast.warning("Please Input the Query First")
        }

        const queryLower = txtquerymodel.value.trim().toLowerCase();
        // Check for forbidden SQL statements
        if (/^\s*(insert|update|delete|drop|alter|truncate|exec|create)\s+/i.test(queryLower)) {
            return toast.error("Only SELECT queries are allowed!");
        }

        // ✅ Check if query has both "label" and "id" as aliases
        const aliasRegex = /\bas\s+(['"]?label['"]?)|\bas\s+(['"]?id['"]?)/gi;
        const aliasMatches = [...queryLower.matchAll(aliasRegex)].map(match => match[1] || match[2]); 
        const hasLabel = aliasMatches.includes("label");
        const hasId = aliasMatches.includes("id");
        
        if (selectOptionDataResource.value?.name === "Execute Query" &&(!hasLabel || !hasId)) {
            return toast.warning("Your query must contain 'AS label' and 'AS id'.\nExample: SELECT plant AS label, plant AS id FROM tplant");
        }
        const data = {
            FormType: SelectedFormType.value.text,
            FieldElement: selectedFieldElement.value ? selectedFieldElement.value.name : "",
            OptionDataResource: selectOptionDataResource.value ? selectOptionDataResource.value.name : "",
            DBResource: selecteddbResource.value ? selecteddbResource.value.id : "",
            query: txtquerymodel.value && txtquerymodel.value.trim() !== "" ? txtquerymodel.value : "",
            dataOption: txtqueryoptionmodel.value && txtqueryoptionmodel.value.trim() !== "" ? txtqueryoptionmodel.value : "",
            Sequence:selectedsequence.value ? selectedsequence.value.name : "",
            id: selectedRecord.ID,
            userid: store.getters['auth/getUserId'],
            plant: store.getters['auth/getUserPlant']
        }
        
        if (txtquerymodel.value) {
        // Validate the query
        if (validateQuery(txtquerymodel.value)) {
            const response  = await store.dispatch('dfc/UpdateData', data);
            if(response.data.success)
            {
                await GetDynamicFormConfiguration();
                activeTab.value = 'list';
            }
        } else {
            toast.warning('Cannot insert. Query contains invalid parameters.');
        }
        }
        else
        {
            const response  = await store.dispatch('dfc/UpdateData', data);
            if(response.data.success)
            {
                await GetDynamicFormConfiguration();
                activeTab.value = 'list';
            }

        }
    };

    const confirmDelete = async () => {
        
        if (selectedRecord) {
            const data =
            {
                userid: store.getters['auth/getUserId'],
                id: selectedRecord.ID
            };
            const response = await store.dispatch('dfc/DataDelete', data);
                hideDeleteDialog();
                await GetDynamicFormConfiguration();
        }
    };

    // const DataRecover = async () => {
    //     
    //     if (selectedRecord) {
    //         // await assignNextSequenceOnFieldSelection(selectedRecord.FieldName)
    //         const data = {
    //              userid: store.getters['auth/getUserId'],
    //              id: selectedRecord.ID,
    //              sequence: 
    //             };
    //         const response = await store.dispatch('dfc/DataRecover', data);
    //             hideRecoverDialog();
    //             await GetDynamicFormConfiguration();
    //     };
    // };

const DataRecover = async () => {
    if (selectedRecord) {
        let recoverSequence = selectedRecord.Sequence;
        const userPlant = store.getters['auth/getUserPlant'];

        const existingSequences = DynamicFormData.value
            .filter(item => {
                return (
                    item.FormType.toLowerCase() === selectedRecord.FormType.toLowerCase() &&
                    item.plant == userPlant &&
                    item.delFlag === false
                );
            })
            .map(item => {
                console.log("Filtered item:", item);
                return item.Sequence ? parseInt(item.Sequence, 10) : null;
            })
            .filter(seq => seq !== null && !isNaN(seq));

        let nextSequence = recoverSequence;

        if(existingSequences.includes(recoverSequence))
        {
            // Determine the next available sequence
            nextSequence = 1;
            for (let i = 0; i < existingSequences.length; i++) {
                if (existingSequences[i] !== nextSequence) {
                    break; // Found a gap
                }
                nextSequence++;
            }
        }   
        const data = {
            userid: store.getters['auth/getUserId'],
            id: selectedRecord.ID,
            sequence: nextSequence
        };

        await store.dispatch('dfc/DataRecover', data);
        hideRecoverDialog();
        await GetDynamicFormConfiguration();
    }
};

    const DataPermDelete = async () => {
        if (selectedRecord) {

            const data = { id: selectedRecord.ID };
            const response = await store.dispatch('dfc/DataPermDelete', data);

            hideDelPermanentDialog();
            await GetDynamicFormConfiguration();
        }
    };

    const Template = async () => {
        const response = await store.dispatch('dfc/Template');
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

        const importResult = await store.dispatch('dfc/Import', data);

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
                toast.success('DynamicFormConfiguration uploaded successfully');
            }
        }
        else {
            // toast.error(importResult.message || 'An error occurred during import');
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
            // console.log("Global Setting Result:", result); // Log the API result here
            return result;
        } catch (error) {
            console.error("Error fetching global setting:", error);
            return null;
        }
    }


    const GetIssueFeedbackcolumn = async () => {
    const result = await store.dispatch('dfc/GetIssueFeedbackcolumn');
    if(result != null){
        DynamicFormoptions.value = result.map((item, index) => ({
            text: item.columnName,
            id: item.columnName,
            dataType: item.dataType,
            Length:  item.length,
            allowNull:item.allowNull
        }));
    }
}



// watch(() => store.state.locale, () => {
//   GetTableMappingFieldName(); // Reload the table data when the language changes
// });

const TableMappingFieldNameOptions = ref([]);
const TableMappingFieldNameOptionsForADV = ref([]);
const GetTableMappingFieldName = async () => {
    
    const data = {
        plant: store.getters['auth/getUserPlant']
    }
    const result = await store.dispatch('dfc/TableMappingFieldName', data);
    if(result != null){
        TableMappingFieldNameOptions.value =
          result
          .map((item, index) => ({
           uidisplay : item.uiDisplay,
           //text : item.fieldNameManipulate,
           text: item.fieldName,
           fieldname : item.fieldName,
           id : item.fieldName,
        }));
        TableMappingFieldNameOptionsForADV.value =
          result
          .map((item, index) => ({
           uidisplay : item.uiDisplay,
           //text : item.fieldNameManipulate,
           text: item.fieldName,
           fieldname : item.fieldName,
           id : item.fieldName,
        }));
    }
}

const initializeDropdownOptionss = async () => {
    
    // const allFieldNamesSetting = await getGlobalsetting('CARDynamicFieldOption');
    const data = {
        language : store.state.locale,
        search: '',
        delflag : true,
        formTypeAdv: '',
        fieldNameAdv: '',
        fieldTypeAdv:'',
        fieldLengthAdv: '',
        mandatoryAdv: '',
        fieldElementAdv: '',
        optionDataResourceAdv:'',
        dbResourceAdv: '',
        queryAdv: '',
        dataOptionAdv: '',
        sequenceAdv: '',
        Plant : store.getters['auth/getUserPlant'],
        userid: store.getters['auth/getUserId']
    }
    const allFieldNamesSetting = await store.dispatch('dfc/GetDynamicFormConfiguration',data);
    // const allFieldNamesSetting =  await GetDynamicFormConfiguration();
            if (allFieldNamesSetting != null) {
                
                const allFieldNames = allFieldNamesSetting.map(item => ({
            fieldName: item.fieldName ? item.fieldName.trim() : '',
            formType: item.formType ? item.formType.trim() : ''
            }));
                 // Get form type from editForm
                // const formType =SelectedFormType.value || '';
                const formType =SelectedFormType.value || '';

                const hardcodedDisabledFields = ['FormNo','PICIssuerAuthotizeMail','FinalApprovalIssueEmail','Dept','VendorCode'];

                TableMappingFieldNameOptions.value = TableMappingFieldNameOptions.value.map((option) => {
                // Check if the current form type has the field
                // let isDisabled = existingFieldNames.value.some((field) => {
                    let isDisabled = allFieldNames?.some((field) => {
                    const fieldName = field.fieldName;
                    const fieldFormType = field.formType || '';
                    // return fieldName === option.id.toUpperCase() && fieldFormType === formType.text;
                    return fieldName === option.text && fieldFormType === formType.text;
                }) || hardcodedDisabledFields.includes(option.text.trim());

                return {
                    text: option.text,
                    id: option.id,
                    // dataType: option.dataType,
                    // Length: option.Length,
                    // allowNull: option.allowNull,
                    $isDisabled: isDisabled,
                    };
                });
            }
            
};


const GetTestingQueryResult = async () => {
    
    if (selectOptionDataResource.value?.name === "Execute Query" && (selecteddbResource.value === null || selecteddbResource.value?.id === undefined || selecteddbResource.value === ''))
    {
        return toast.warning("Please Select the Database Resource First")
    }

    if (txtquerymodel.value === null || txtquerymodel.value === undefined || txtquerymodel.value === '' )
    {
        return toast.warning("Please Input the Query First")
    }

    const queryLower = txtquerymodel.value.trim().toLowerCase();
    // Check for forbidden SQL statements
    if (/^\s*(insert|update|delete|drop|alter|truncate|exec|create)\s+/i.test(queryLower)) {
        return toast.error("Only SELECT queries are allowed!");
    }

    const matches = txtquerymodel.value.toLowerCase().match(/@\w+/g); 
    if (matches) {
        const invalidParams = matches.filter(param => param !== "@plant" && param !== "@userid");

        if (invalidParams.length > 0) {
            return toast.warning('Avaliable Paramater to Use\n1.@Userid\n2.@Plant');
        }
    }

     // ✅ Check if query has both "label" and "id" as aliases
     const aliasRegex = /\bas\s+(['"]?label['"]?)|\bas\s+(['"]?id['"]?)/gi;
    const aliasMatches = [...queryLower.matchAll(aliasRegex)].map(match => match[1] || match[2]); 
    const hasLabel = aliasMatches.includes("label");
    const hasId = aliasMatches.includes("id");

    if (!hasLabel || !hasId) {
        return toast.warning("Your query must contain 'AS label' and 'AS id'.\nExample: SELECT plant AS label, plant AS id FROM tplant");
    }

    const data ={
        DBResource: selecteddbResource.value.id,
        query: txtquerymodel.value,
        Plant : store.getters['auth/getUserPlant'],
        userid: store.getters['auth/getUserId']

    }
    const result = await store.dispatch('dfc/GetTestingQueryResult',data);

    if (result) {
        
        updateDynamicTable(result);
        isTestingQueryDialogVisible.value = true;
    }
};

const updateDynamicTable = (result) => {
    
    if (result.length > 0) {
        // Gabungkan semua hasil dari executedQueryResult
        const allData = result.flatMap(item => item.executedQueryResult);

        // Set data tabel
        TestingQueryDataTable.value = allData;

        // Buat kolom secara dinamis berdasarkan kunci dari objek pertama dalam allData
        if (allData.length > 0) {
            dynamicColumns.value = Object.keys(allData[0]).map(key => ({
                field: key,
                header: key
            }));
            dynamicColumns.value.forEach(col => {
                        TestingQueryFilters.value[col.field] = { value: null, matchMode: FilterMatchMode.CONTAINS };
                });
        } else {
            dynamicColumns.value = [];
        }
    } else {
        TestingQueryDataTable.value = [];
        dynamicColumns.value = [];
    }
};

const initializeDropdownOptions = async () => {
    const allFieldNamesSetting = await getGlobalsetting('CARDynamicFieldOption');
            if (allFieldNamesSetting != null) {
                const allFieldNames = allFieldNamesSetting.map((item) => item.settingValue.trim());
                console.log('All Field Names:', allFieldNames);
                // console.log('Existing Field Names:', existingFieldNames.value);

                 // Get form type from editForm
                const formType =SelectedFormType.value || '';

                DynamicFormoptions.value = DynamicFormoptions.value.map((option) => {
                // Check if the current form type has the field
                // let isDisabled = existingFieldNames.value.some((field) => {
                    let isDisabled = existingFieldNames.value?.some((field) => {
                    const fieldName = field.fieldName ? field.fieldName.toUpperCase() : '';
                    const fieldFormType = field.formType || '';
                    return fieldName === option.id.toUpperCase() && fieldFormType === formType.text;
                });

                return {
                    text: option.text,
                    id: option.id,
                    dataType: option.dataType,
                    Length: option.Length,
                    allowNull: option.allowNull,
                    $isDisabled: isDisabled,
                    };
                });
            }
};

const initializeFormTypeDropdownOptions = async () => {

    const allFieldNamesSetting = await getGlobalsetting('CARDynamicFormTypeOption');
        if (allFieldNamesSetting != null) {
            const allFieldNames = allFieldNamesSetting
            .map((item) => item.settingValue.trim())
            .filter((settingValue) => !['NCR', 'QFR'].includes(settingValue));

            FormTypeOptions.value = allFieldNames.map((settingValue) => ({
            text: settingValue,
            id: settingValue,
            $isDisabled: ['NCR', 'QFR'].includes(settingValue)
        }));
    }
};

const assignNextSequenceOnFieldSelection = (fieldName) => {
        
    if (!fieldName) return;

     // Extract existing sequences
     const formType =SelectedFormType.value.text || '';
     const userPlant = store.getters['auth/getUserPlant'];

     const existingSequences = DynamicFormData.value
        .filter((item) => item.FormType === formType && item.plant == userPlant ) 
        .map((item) => parseInt(item.Sequence, 10) || 0)
        .filter((seq) => !isNaN(seq))
        .sort((a, b) => a - b); // Sort sequences to find gaps

    // Determine the next available sequence
    let nextSequence = 1;
    // for (let i = 0; i < existingSequences.length; i++) {
    //     if (existingSequences[i] !== nextSequence) {
    //         break; // Found a gap
    //     }
    //     nextSequence++;
    // }
    for (let seq of existingSequences) {
        if (seq !== nextSequence) break;
        nextSequence++;
    }

    // Add new data to DynamicFormData
    DynamicFormData.value = [
        ...DynamicFormData.value,
        {
            FieldName: fieldName,
            Sequence: nextSequence,
            // FormType : formType,
        }
    ];
    // const filteredSequenceOptions = SequenceOptions.value.filter(option => option.formtype === formType.text);

    // Update the selected sequence
    // selectedsequence.value = filteredSequenceOptions.find(option => option.id === parseInt(nextSequence, 10));
    selectedsequence.value = SequenceOptions.value.find(option => option.id === parseInt(nextSequence, 10));
   // Filter sequence options based on form type
//    const filteredSequenceOptions = SequenceOptions.value.filter(option => option.formtype === formType);
    // Update the selected sequence
    // selectedsequence.value = filteredSequenceOptions.find(option => option.id === parseInt(nextSequence, 10));
};

    const GetFormAuthorize = async () => {
        if(store.getters['auth/getUserPlant']){
            const data = {
                plant: store.getters['auth/getUserPlant'],
                userId:store.getters['auth/getUserId'],
                FormId: ['DynamicFormConfiguration'],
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


watch(
    () => selectedFieldName.value,
    (newValue) => {
        
        if (newValue && newValue.id) {
            const selectedOption = DynamicFormoptions.value.find(option => option.id === newValue.id);
            if (selectedOption) {
                fieldType.value = selectedOption.dataType || "";
                fieldLength.value = selectedOption.Length || null;
                allowNull.value = !!selectedOption.allowNull;
                // Add the new entry
                if (isAddMode.value && SelectedFormType.value !='') {
                assignNextSequenceOnFieldSelection(newValue.id);
                }
            } else {
                fieldType.value = "";
                fieldLength.value =  null;
                allowNull.value = false;
            }
        }
        else {
                fieldType.value = "";
                fieldLength.value =  null;
                allowNull.value = false;
                selectedsequence.value = "";
            }
    },
    selectOptionDataResource, (newValue, oldValue) => {
    if (newValue !== oldValue) {
        // Clear all values if FieldElement changes
        if (oldValue !== null) {
        clearFormFields();
            }
        }
    },
);

// watch(
//     () => SelectedFormType,async (newVal) => {
//     if (isAddMode.value) {
//         initializeDropdownOptionss();
//     assignNextSequenceOnFieldSelection(newValue.id);
//         }
//     }
// );

watch(selectOptionDataResource, (newValue, oldValue) => {
    if (newValue !== oldValue) {
        // Clear all values if FieldElement changes
            if(isAddMode.value){
            clearFormFields();
        }
    }
});
watch(selectedFieldElement, (newValue, oldValue) => {
    if (newValue !== oldValue) {
        // Clear all values if FieldElement changes
        if (oldValue !== null) {
            if(isAddMode.value){
            clearFormFieldElement();
            }
        }
    }
});
const clearFormFields = () => {
    txtquerymodel.value = null;
    txtqueryoptionmodel.value = null;
    // selectOptionDataResource.value = null;
    selecteddbResource.value =null;
    // Add any other fields that need to be cleared here
};
const clearFormFieldElement = () => {
    txtquerymodel.value = null;
    txtqueryoptionmodel.value = null;
    selectOptionDataResource.value = null;
    selecteddbResource.value =null;
    // Add any other fields that need to be cleared here
};

    watch(includeDeleted, async (newVal) => {
    await GetDynamicFormConfiguration();

    });

    watch(
        () => SelectedFormType.value,
        (newValue, oldValue) => {
            if (newValue !== oldValue) {
                
                if (isAddMode.value && SelectedFormType.value !='') {
                    assignNextSequenceOnFieldSelection(selectedFieldName.value.id);
                }
            }
            initializeDropdownOptionss();
        }
    );
    
    onMounted(async () => {
    if(store.getters['auth/getUserPlant']){
        await GetIssueFeedbackcolumn();
        await GetTableMappingFieldName();
        await GetDynamicFormConfiguration();
        // await initializeDropdownOptions();
        initializeDropdownOptionss();
        await initializeFormTypeDropdownOptions();
    }
});
</script>