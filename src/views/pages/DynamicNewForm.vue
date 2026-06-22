<template>
    <div class="layout-px-spacing">
        <teleport to="#breadcrumb">
            <ul class="navbar-nav flex-row">
                <li>
                    <div class="page-header">
                        <nav class="breadcrumb-one" aria-label="breadcrumb">
                            <ol class="breadcrumb">
                                <li class="breadcrumb-item active" aria-current="page"><span>Dynamic New Form</span></li>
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
                        <div class="row  row-space-section">
                            <div class="row">
                                <div class="col-md-12 text-center h4 fw-bold"><label style="font-size: 22px"> {{ FormTitle }} </label></div>
                            </div>
                            <div class="row">
                                <div class="col-md-9">
                                    <div class="row">
                                        <div class="col-md-6">
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="ddlFormType">{{$t('issueFeedbckRpt.formType')}}<span class="text-danger">*</span></label>
                                                </div>
                                                <div class="col-md-7">
                                                    <Multiselect id="ddlFormType"
                                                    v-model="FormType"
                                                    :options="FormTypeoptions"
                                                    :multiple="false"
                                                    :close-on-select="true"
                                                    :preserve-selection="true"
                                                    :placeholder="$t('global.selectoptions')"
                                                    :noOptionsText="$t('global.nooptions')"
                                                    label="text"
                                                    track-by="id"
                                                    :allow-clear="true"
                                                    :disabled="!isddlFormTypeEnb"
                                                    class="custom-multiselect"
                                                    @open="onUserInteraction"
                                                    >
                                                    <template #noResult>
                                                        {{$t('global.nomatchingData')}}
                                                    </template>
                                                    </Multiselect>
                                                    <p v-if="!isFormTypeSelected" class="error-message">
                                                        {{$t('DynamicNewForm.SlectFormType')}}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="col-md-6 text-start">
                                            <label> {{$t('issueFeedbckRpt.formNo')}} : {{ FormNumber }}</label>
                                        </div>
                                    </div>
                                </div>
                                <!-- <div class="col-md-3 text-end"><label> {{$t('issueFeedbckRpt.status')}} : <b> {{ IssueStatus }} </b></label></div> -->
                            </div>
                        </div>    
                        <div class="row row-space-section">
                            <div class="col-md-9">
                                <fieldset class="custom-fieldset">
                                    <legend>
                                        <label class="custom-legend" :class="{ 'dark-mode': isDarkMode }">
                                            <h5>{{$t('issuesubmission.sectionA')}}</h5>
                                        </label>
                                    </legend>
                                    <div class="row row-space">
                                        <!-- Dynamic Fields -->
                                         <div class ="row row-space">
                                            <div v-for="selectedField in sortedAndFilteredDynamicFormData" :key="selectedField.ID" class="col-md-6">
                                                <div class="row">
                                                    <div class="col-md-5">
                                                        <!-- <div :style="{ visibility: selectedField.FieldName === 'Product' ? 'hidden' : 'visible' }">  -->
                                                            <label :for="selectedField.FieldName">
                                                                {{ selectedField.FieldName }}
                                                                <span v-if="selectedField.Mandatory===false" class="text-danger">*</span>
                                                            </label>
                                                        <!-- </div> -->
                                                    </div>
                                                    <!-- Field (7 grid spaces) -->
                                                    <div class="col-md-7">
                                                        <!-- Render based on the field type -->
                                                        <!-- <template v-if="selectedField.FieldElement === 'Textbox' && selectedField.FieldType !== 'datetime' && selectedField.FieldNameForModel!=='MaterialDescription'&& selectedField.FieldNameForModel!=='NcRatio'"> -->
                                                        <template v-if="selectedField.FieldElement === 'Textbox' && selectedField.FieldType !== 'datetime'">
                                                            <textarea
                                                                v-model="dynamicModels[selectedField.FieldNameForModel].value"
                                                                class="form-control form-control-sm text-black"
                                                                :id="selectedField.Name"
                                                                rows="3"
                                                                :maxLength="selectedField.FieldLength"
                                                                :type="computedFieldType(selectedField.FieldType)"
                                                                :disabled="isddlDynamicEnabled(selectedField.FieldNameForModel)"
                                                                @input="validateInput($event,selectedField.FieldNameForModel)"
                                                                >
                                                            </textarea>
                                                            <small v-if="selectedField.FieldType =='String' && !isddlDynamicEnabled(selectedField.FieldNameForModel)" >{{charactersLeft(selectedField.FieldNameForModel)}} character left</small>
                                                        </template>

                                                        <!-- <template v-if="selectedField.FieldElement === 'Textbox' && selectedField.FieldNameForModel==='MaterialDescription'">
                                                            <textarea
                                                                v-model="dynamicModels[selectedField.FieldNameForModel].value"
                                                                class="form-control form-control-sm text-black"
                                                                :id="selectedField.Name"
                                                                rows="1"
                                                                :maxLength="selectedField.FieldLength"
                                                                :type="computedFieldType(selectedField.FieldType)"
                                                                :disabled="isddlDynamicEnabled(selectedField.FieldNameForModel)"
                                                                disabled
                                                                >
                                                            </textarea>
                                                        </template>

                                                        <template v-if="selectedField.FieldElement === 'Textbox' && selectedField.FieldNameForModel==='NcRatio'">
                                                            <textarea
                                                                v-model="dynamicModels[selectedField.FieldNameForModel].value"
                                                                class="form-control form-control-sm text-black"
                                                                :id="selectedField.Name"
                                                                rows="1"
                                                                :maxLength="selectedField.FieldLength"
                                                                :type="computedFieldType(selectedField.FieldType)"
                                                                @input="validateInput($event,selectedField.FieldNameForModel)"
                                                                disabled
                                                                >
                                                            </textarea>
                                                        </template> -->

                                                        <template v-if="selectedField.FieldElement === 'Textbox' && selectedField.FieldType === 'datetime'">
                                                            <VueDatePicker
                                                                :id="selectedField.FieldNameForModel"
                                                                auto-apply  
                                                                :placeholder="$t('global.selectDate')"
                                                                v-model="dynamicModels[selectedField.FieldNameForModel].value"
                                                                :enable-time-picker="false"
                                                                :auto-position="true"
                                                                :range="false"
                                                                :clearable="true"
                                                                :format="dateFormat"
                                                                :min-date="minPastMonthFormatted"
                                                                :max-date="todayFormatted"
                                                                :disabled="isddlDynamicEnabled(selectedField.FieldNameForModel)"
                                                                :class="{ 'input-dark-mode': isDarkMode }"
                                                            >
                                                            </VueDatePicker>
                                                        </template>

                                                        <template v-if="selectedField.FieldNameForModel === 'MaterialCode'">
                                                            <Multiselect id="ddlMatCode"
                                                                    v-model="dynamicModels[selectedField.FieldNameForModel].value"
                                                                    :options="getOptions(selectedField, selectedField.FieldNameForModel)"
                                                                    :multiple="false"
                                                                    :close-on-select="true"
                                                                    :preserve-selection="true"
                                                                    :placeholder="$t('global.selectoptions')"
                                                                    label="label"
                                                                    track-by="id"
                                                                    :reduce="id"
                                                                    :disabled="!isddlMatCodeEnabled"
                                                                    class="custom-multiselect"
                                                                    @open="onUserInteraction"
                                                                    @search-change="onSearchMatChange">
                                                                    <template #noResult>
                                                                        {{ searchTermMatcode.length === 0 ? '' : (searchTermMatcode.length < 3 ? `${t('issuesubmission.minChar')}` : `${t('global.nomatchingData')}`) }}
                                                                    </template>
                                                                    <template #noOptions>
                                                                        Please enter Min 3 char
                                                                    </template>
                                                                    <template #singleLabel="{ option }">
                                                                        {{ option.id }}
                                                                    </template>
                                                                    <template #clear>
                                                                        <button v-if="isShowclearMatSelection(selectedField).value" type="button" @click="clearMatSelection" class="custom-clear-button">
                                                                            <span class="bi bi-x-lg" style="color:red"></span>
                                                                        </button>
                                                                    </template>
                                                                </Multiselect>
                                                        </template>

                                                       <!-- <template v-if="selectedField.FieldElement === 'Dropdown' && selectedField.FieldNameForModel === 'VendorCode'">
                                                            <Multiselect
                                                                v-model="dynamicModels[selectedField.FieldNameForModel].value"
                                                                :options="getOptions(selectedField,selectedField.FieldNameForModel)"
                                                                :multiple="false"
                                                                :close-on-select="true"
                                                                :preserve-selection="true"
                                                                :placeholder="$t('global.selectoptions')"
                                                                :noOptionsText="$t('global.nooptions')"
                                                                label="label"
                                                                track-by="label"
                                                                :allow-clear="true"
                                                                :disabled="!isVendorEnabled"
                                                                class="custom-multiselect"
                                                                @open="onUserInteraction"
                                                                >
                                                                <template #noResult>
                                                                    {{ $t('global.nomatchingData') }}
                                                                </template>
                                                            </Multiselect>
                                                        </template>   -->

                                                        <template v-if="selectedField.FieldElement === 'Dropdown' && selectedField.FieldNameForModel !== 'MaterialCode'">
                                                            <Multiselect
                                                                v-model="dynamicModels[selectedField.FieldNameForModel].value"
                                                                :options="getOptions(selectedField,selectedField.FieldNameForModel)"
                                                                :multiple="false"
                                                                :close-on-select="true"
                                                                :preserve-selection="true"
                                                                :placeholder="$t('global.selectoptions')"
                                                                :noOptionsText="$t('global.nooptions')"
                                                                label="label"
                                                                track-by="id"
                                                                :allow-clear="true"
                                                                class="custom-multiselect"
                                                                :disabled="isddlDynamicEnabled(selectedField.FieldNameForModel)"
                                                                @open="onUserInteraction"
                                                                >
                                                                <template #noResult>
                                                                    {{ $t('global.nomatchingData') }}
                                                                </template>
                                                            </Multiselect>
                                                        </template>
                                                        
                                                        <template v-if="selectedField.FieldElement === 'Checkbox'">
                                                            <div
                                                                v-for="(option, index) in selectedField.dataOption"
                                                                :key="index"
                                                                class="form-check">
                                                                <input
                                                                    v-model="dynamicModels[selectedField.FieldNameForModel].value"
                                                                    :value="option.value"
                                                                    type="checkbox"
                                                                    :id="`${selectedField.FieldName}_${index}`"
                                                                    class="custom-checkbox" 
                                                                    :disabled="isddlDynamicEnabled(selectedField.FieldNameForModel)"
                                                                    />
                                                                <label :for="`${selectedField.FieldName}_${index}`" class="form-check-label ml-2">
                                                                    {{ option.label }}
                                                                </label>
                                                            </div>
                                                        </template>

                                                        <template v-if="selectedField.FieldElement === 'Radiobox'">
                                                            <div
                                                                v-for="(option, index) in selectedField.dataOption"
                                                                :key="index"
                                                                class="form-check">
                                                                <input
                                                                    v-model="dynamicModels[selectedField.FieldNameForModel].value"
                                                                    :value="option.id"
                                                                    :id="`${selectedField.FieldName}_${index}`"
                                                                    :name="selectedField.FieldNameForModel" 
                                                                    class="form-check-input"
                                                                    type="radio" 
                                                                    :disabled="isddlDynamicEnabled(selectedField.FieldNameForModel)"
                                                                    />
                                                                <label :for="`${selectedField.FieldName}_${index}`" class="form-check-label">
                                                                    {{ option.label }}
                                                                </label>
                                                            </div>
                                                        </template>

                                                        <!-- Error Message -->
                                                        <p v-if="selectedField.Mandatory===false && !isFieldSelected(selectedField.FieldNameForModel)" class="error-message">
                                                            <div v-if="selectedField.FieldElement == 'Dropdown' || selectedField.FieldElement == 'Radiobox' ">
                                                                {{ t('DynamicFormConfiguration.SlectDropDown') + selectedField.FieldName }}    
                                                            </div>
                                                            
                                                            <div v-if="selectedField.FieldElement == 'Textbox'">
                                                                {{ t('DynamicFormConfiguration.SlectTextbox') + selectedField.FieldName }}    
                                                            </div>
                                                            <!-- {{ t('DynamicFormConfiguration.Slect'+ selectedField.FieldName) }} -->
                                                            <!-- {{ t('DynamicFormConfiguration.Slect' + selectedField.FieldName) }} -->
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="col-md-12 row-space" v-if="FormType?.id != null">
                                            <div class="col-md-12 line-border-task"></div>
                                        </div>
                                        <div class="row">
                                            <div class="col-md-6">
                                                <!-- <div class="row row-space"> -->
                                                    <!-- <div class="row">
                                                        <div class="col-md-5">
                                                            <label for="ddlSuppOrDept">{{$t('issuesubmission.issueto')}} {{$t('issueFeedbckRpt.dept')}} <span class="text-danger">*</span> </label>
                                                        </div>
                                                        <div class="col-md-7">
                                                            <Multiselect id="ddlSuppOrDept"
                                                                v-model="selectedSuppOrDept"
                                                                :options="SuppOrDeptoptions"
                                                                :multiple="false"
                                                                :close-on-select="true"
                                                                :preserve-selection="true"
                                                                :placeholder="$t('global.selectoptions')"
                                                                label="text"
                                                                track-by="id"
                                                                :disabled="!isddlSuppOrDeptEnabled"
                                                                class="custom-multiselect"
                                                                @open="onUserInteraction"
                                                                >
                                                                <template #noResult>
                                                                    {{$t('global.nomatchingData')}}
                                                                </template>
                                                            </Multiselect>
                                                            <p v-if="!isSuppOrDeptSelected" class="error-message">
                                                                {{$t('issuesubmission.SlectSupplier')}}
                                                            </p>
                                                        </div>
                                                    </div> -->

                                                    <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="ddlSourceOfSupply">{{$t('issuesubmission.sourceOfSupply')}}<span class="text-danger"> *</span></label>
                                                </div>
                                                <div class="col-md-7">
                                                    <Multiselect id="ddlSourceOfSupply"
                                                        v-model="selectedSourceOfSupply"
                                                        :options="SourceOfSupplyOptions"
                                                        :multiple="false"
                                                        :close-on-select="true"
                                                        :preserve-selection="true"
                                                        :placeholder="$t('global.selectoptions')"
                                                        label="text"
                                                        track-by="id"
                                                        :disabled="!isSourceOfSupplyEnabled"
                                                        class="custom-multiselect"
                                                        @open="onUserInteraction"
                                                        @update:modelValue="onSourceOfSupplyChange">
                                                        <template #noResult>
                                                            {{$t('global.nomatchingData')}}
                                                        </template>
                                                    </Multiselect>
                                                    <p v-if="!isSourceOfSupplySelected" class="error-message">
                                                        {{$t('issuesubmission.SelectSourceOfSupply')}}
                                                    </p>
                                                </div>
                                            </div>

                                            <div class="row row-space"v-if="showPlant">
                                                <div class="col-md-5">
                                                    <label for="ddlSourcePlant">{{$t('issuesubmission.plant')}}<span class="text-danger"> *</span></label>
                                                </div>
                                                <div class="col-md-7">
                                                    <Multiselect id="ddlSourcePlant"
                                                        v-model="selectedSourcePlant"
                                                        :options="SourcePlantOptions"
                                                        :multiple="false"
                                                        :close-on-select="true"
                                                        :preserve-selection="true"
                                                        :placeholder="$t('global.selectoptions')"
                                                        label="text"
                                                        track-by="id"
                                                        :disabled="!isSourcePlantEnabled"
                                                        class="custom-multiselect"
                                                        @open="onUserInteraction">
                                                        <template #noResult>
                                                            {{$t('global.nomatchingData')}}
                                                        </template>
                                                    </Multiselect>
                                                    <p v-if="!isSourcePlantSelected" class="error-message">
                                                        {{$t('issuesubmission.SelectSourceOfSupply')}}
                                                    </p>
                                                </div>
                                            </div>

                                            <div class="row row-space" v-if="showIssueToDept">
                                                <div class="col-md-5">
                                                    <label for="ddlSuppOrDept">{{$t('issuesubmission.issueto')}} {{$t('issueFeedbckRpt.dept')}} <span class="text-danger">*</span> </label>
                                                </div>
                                                <div class="col-md-7">
                                                    <Multiselect id="ddlSuppOrDept"
                                                        v-model="selectedSuppOrDept"
                                                        :options="SuppOrDeptoptions"
                                                        :multiple="false"
                                                        :close-on-select="true"
                                                        :preserve-selection="true"
                                                        :placeholder="$t('global.selectoptions')"
                                                        label="text"
                                                        track-by="id"
                                                        :disabled="!isddlSuppOrDeptEnabled"
                                                        class="custom-multiselect"
                                                        @open="onUserInteraction"
                                                        >
                                                        <template #noResult>
                                                            {{$t('global.nomatchingData')}}
                                                        </template>
                                                    </Multiselect>
                                                    <p v-if="!isSuppOrDeptSelected" class="error-message">
                                                        {{$t('issuesubmission.SlectSupplier')}}
                                                    </p>
                                                </div>
                                            </div>
                                            <div class="row row-space" v-if="showVendorField">
                                                <div class="col-md-5">
                                                    <label for="ddlVendor">{{$t('issuesubmission.issueto')}} {{$t('issueFeedbckRpt.vendor')}}</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <Multiselect id="ddlVendor"
                                                        v-model="selectedVendor"
                                                        :options="Vendoroptions"
                                                        :multiple="false"
                                                        :close-on-select="true"
                                                        :preserve-selection="true"
                                                        :placeholder="$t('global.selectoptions')"
                                                        label="text"
                                                        track-by="id"
                                                        :disabled="!isVendorEnabled"
                                                        class="custom-multiselect"
                                                        @open="onUserInteraction"
                                                        >
                                                        <template #noResult>
                                                            {{$t('global.nomatchingData')}}
                                                        </template>
                                                    </Multiselect>
                                                    <p v-if="!isVendorSelected" class="error-message">
                                                        Please select Vendor option from the list.
                                                    </p>
                                                </div>
                                            </div> 

                                                    <!-- FinalApprovalIssueEmail -->
                                                    <div class="row">
                                                        <div class="col-md-5">
                                                            <label>{{$t('DynamicNewForm.FinalApprovalIssueEmail')}} <span class="text-danger">*</span></label>
                                                        </div>
                                                        <div class="col-md-7">
                                                            <Multiselect id="FinalApprovalIssueEmail"
                                                                v-model="selectedFinalApprovalIssueEmail"
                                                                :options="FinalApprovalIssueEmailoptions"
                                                                :multiple="true"
                                                                :close-on-select="true"
                                                                :preserve-selection="true"
                                                                :placeholder="$t('global.selectoptions')"
                                                                label="text"
                                                                track-by="id"
                                                                :disabled="!isddlFinalApprovalIssueEmailEnb"
                                                                class="custom-multiselect flex-grow-1"
                                                                @open="onUserInteraction"
                                                            >
                                                                <template #noResult>
                                                                    {{$t('global.nomatchingData')}}
                                                                </template>
                                                            </Multiselect>
                                                            <p v-if="!isFinalApprovalIssueEmailSelected" class="error-message">
                                                                {{$t('DynamicNewForm.SlectFinalApprovalIssueEmail')}}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <!-- MailToCC -->
                                                    <div class="row">
                                                        <div class="col-md-5">
                                                            <label>{{$t('DynamicNewForm.MailTocc')}}</label>
                                                        </div>
                                                        <div class="col-md-7">
                                                            <Multiselect id="MailTocc"
                                                                v-model="selectedMailTocc"
                                                                :options="MailToccoptions"
                                                                :multiple="true"
                                                                :close-on-select="true"
                                                                :preserve-selection="true"
                                                                :placeholder="$t('global.selectoptions')"
                                                                label="text"
                                                                track-by="id"
                                                                :disabled="!isddlMailToccEnb"
                                                                class="custom-multiselect flex-grow-1"
                                                                @open="onUserInteraction"
                                                            >
                                                                <template #noResult>
                                                                    {{$t('global.nomatchingData')}}
                                                                </template>
                                                            </Multiselect>
                                                        </div>
                                                    </div>
                                                <!-- </div> -->
                                            </div>
                                            <div class="col-md-6">
                                                <!-- <div class="row">
                                                    <div class="col-md-5">
                                                        <label for="ddlVendor">{{$t('issuesubmission.issueto')}} {{$t('issueFeedbckRpt.vendor')}}</label>
                                                    </div>
                                                    <div class="col-md-7">
                                                        <Multiselect id="ddlVendor"
                                                            v-model="selectedVendor"
                                                            :options="Vendoroptions"
                                                            :multiple="false"
                                                            :close-on-select="true"
                                                            :preserve-selection="true"
                                                            :placeholder="$t('global.selectoptions')"
                                                            label="text"
                                                            track-by="id"
                                                            :disabled="!isVendorEnabled"
                                                            class="custom-multiselect"
                                                            @open="onUserInteraction"
                                                            >
                                                            <template #noResult>
                                                                {{$t('global.nomatchingData')}}
                                                            </template>
                                                        </Multiselect>
                                                        <p v-if="!isVendorSelected" class="error-message">
                                                            {{$t('issuesubmission.SlectSuppliervendor')}}
                                                        </p>
                                                    </div>
                                                </div> -->
                                                <!-- IssueUser-->
                                                <!-- <div class="col-md-6"> -->
                                                    <div class="row">
                                                        <div class="col-md-5">
                                                            <label>{{$t('DynamicNewForm.Issueuser')}}</label>
                                                        </div>
                                                        <div class="col-md-7">
                                                            <Multiselect id="issueuser "
                                                                v-model="selectedissueuser"
                                                                :options="issueuseroptions"
                                                                :multiple="true"
                                                                :close-on-select="true"
                                                                :preserve-selection="true"
                                                                :placeholder="$t('global.selectoptions')"
                                                                label="text"
                                                                track-by="id"
                                                                :disabled="!isddlIssueUserEnb"
                                                                class="custom-multiselect flex-grow-1"
                                                                @open="onUserInteraction"
                                                            >
                                                            <template #noResult>
                                                                {{$t('global.nomatchingData')}}
                                                            </template>
                                                            </Multiselect>
                                                            <p v-if="!isIssueUserSelected" class="error-message">
                                                                {{$t('DynamicNewForm.SlectIssueUser')}}
                                                            </p>
                                                        </div>
                                                    </div>
                                                <!-- </div> -->

                                                <!-- PICIssuerAuthotizeMail -->
                                                <!-- <div class="col-md-6"> -->
                                                    <div class="row">
                                                        <div class="col-md-5">
                                                            <label>{{$t('DynamicNewForm.PICIssuerAuthotizeMail')}} <span class="text-danger">*</span></label>
                                                        </div>
                                                        <div class="col-md-7">
                                                            <Multiselect id="PICIssuerAuthotizeMail"
                                                                v-model="selectedPICIssuerAuthotizeMail"
                                                                :options="PICIssuerAuthotizeMailoptions"
                                                                :multiple="true"
                                                                :close-on-select="true"
                                                                :preserve-selection="true"
                                                                :placeholder="$t('global.selectoptions')"
                                                                label="text"
                                                                track-by="id"
                                                                :disabled="!isddlPICIssuerAuthotizeMailEnb"
                                                                class="custom-multiselect flex-grow-1"
                                                                @open="onUserInteraction"
                                                            >
                                                            <template #noResult>
                                                                {{$t('global.nomatchingData')}}
                                                            </template>
                                                            </Multiselect>
                                                            <p v-if="!isPICIssuerAuthotizeMailSelected" class="error-message">
                                                                {{$t('DynamicNewForm.SlectPICIssuerAuthotizeMail')}}
                                                            </p>
                                                        </div>
                                                    </div>
                                                <!-- </div> -->

                                                
                                                </div>
                                            </div>
                                        <!-- </div> -->
                                        <div class="row">
                                            <div class="col-md-12 row-space">
                                                <fieldset class="custom-fieldset">
                                                    <legend><label class="custom-legend" :class="{ 'dark-mode': isDarkMode }">{{$t('issuesubmission.attachment')}} </label> </legend>
                                                    <div class="row">
                                                        <div class="col-md-6">
                                                        <div class="row row-space">
                                                            <div class="col-md-5">
                                                                <label for="FlissuerFileInput">{{$t('issuesubmission.ncPicture')}}</label>
                                                            </div>
                                                            <div class="col-md-7">
                                                                <input type="file" class="file-wrapper" id="FlissuerFileInput" ref="issuerFileInput" 
                                                                multiple @change="(event) => handleFilePctrChange('issuer', event)" accept="image/*" 
                                                                :disabled="!isFlissuerFileInputEnb"/>
                                                                <p v-if="false && !isHaveIssuerFileNCSelected" class="error-message">
                                                                    {{$t('issuesubmission.Slectattachment')}}
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div class="row row-space">
                                                            <div class="col-md-12">
                                                                <div class="image-thumbnails">
                                                                    <div v-for="(image, index) in Issuerimages" :key="index" class="thumbnail">
                                                                        <img :src="image.previewUrl" alt="Image preview" @click="openModalpicture(index, 'issuer')" />
                                                                        <div class="imgfilename">{{ image.fileName }}</div>
                                                                        <span v-if="isFlissuerFileInputEnb" @click="removeImage('issuer', index)" style="background-color: white; padding: 0px 2px 0px 2px;">
                                                                            <b><i class="btn-outline-danger bi bi-x-square-fill" style="color: darkred;"></i></b>
                                                                        </span>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        </div>
                                                        <div class="col-md-6">
                                                            <div class="row row-space">
                                                                <div class="col-md-5">
                                                                    <label for="FlIssuerNCFile">{{$t('issuesubmission.ncFile')}}</label>
                                                                </div>
                                                                <div class="col-md-7 file-wrapper">
                                                                    <input type="file" class="file-wrapper" id="FlIssuerNCFile" ref="IssuerNCFile" 
                                                                    multiple @change="(event) => handleFileNCChange('issuer', event)" accept="*/*" 
                                                                    :disabled="!isFlIssuerNCFileEnb" />
                                                                    <p v-if="false && !isHaveIssuerFileNCSelected" class="error-message">
                                                                        {{$t('issuesubmission.Slectattachment')}}
                                                                    </p>
                                                                </div>
                                                            </div>
                                                            <div class="row row-space">
                                                                <div class="col-md-12">
                                                                    <div v-for="(myfile, index) in IssuerFileNC" :key="index">
                                                                        <i class="bi bi-file-earmark-fill">{{ myfile.fileName }}</i> &nbsp;
                                                                        <i v-if="isPreviewableFile(myfile)" @click="previewFile(myfile)" class="bi bi-eye" style="color: darkblue" ></i>
                                                                        <i @click="downloadFile(myfile)" class="bi bi-download" style="color: darkgreen"></i>
                                                                        <i v-if="isFlIssuerNCFileEnb" @click="removeFile('issuer', index)" class="bi bi-trash" style="color: darkred"></i>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </fieldset>
                                            </div>
                                            <div class="col-md-6">
                                                <div class="row row-space">
                                                    <div class="col-md-5">
                                                        <label for="txtIssueBy">{{IssueerByText}}</label>
                                                    </div>
                                                    <div class="col-md-7">
                                                        <input class="form-control form-control-sm text-black" v-model="IssueBy" id="txtIssueBy" autocomplete="off" readonly/>
                                                    </div>
                                                </div>
                                                <div class="row row-space">
                                                    <div class="col-md-5">
                                                        <label for="txtIssueOn">{{IssueerOnText}}</label>
                                                    </div>
                                                    <div class="col-md-7">
                                                        <input class="form-control form-control-sm text-black" v-model="IssueOn" id="txtIssueOn" autocomplete="off" readonly/>
                                                    </div>
                                                </div>
                                                <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtIssueerComment">{{IssueerCommentText}}</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <textarea ref="IssueerCommentRef" class="form-control form-control-sm text-black" v-model="IssueerComment" id="txtIssueerComment" rows="2" 
                                                    :disabled="!IssueerCommentEnabled" maxlength="150" :placeholder="$t('issuesubmission.maxInputComment')"></textarea>
                                                    <small v-if="IssueerCommentEnabled">{{ CommentcharactersLeft }} character left</small>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="col-md-6">
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtAcknowledgeBy">{{AcknowledgeByText}}</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <input class="form-control form-control-sm text-black" v-model="AcknowledgeBy" id="txtAcknowledgeBy" autocomplete="off" readonly/>
                                                </div>
                                            </div>
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtAcknowledgeOn">{{AcknowledgeOnText}}</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <input class="form-control form-control-sm text-black" v-model="AcknowledgeOn" id="txtAcknowledgeOn" autocomplete="off" readonly/>
                                                </div>
                                            </div>
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtAcknowledgeComment">{{AcknowledgeCommentText}}</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <textarea ref="acknowledgeCommentRef" class="form-control form-control-sm text-black" v-model="AcknowledgeComment" id="txtAcknowledgeComment" rows="2" 
                                                    :disabled="!AcknowledgeCommentEnabled" maxlength="150" :placeholder="$t('issuesubmission.maxInputComment')"></textarea>
                                                    <small v-if="AcknowledgeCommentEnabled">{{ SectionAApproCommentcharactersLeft }} character left</small>
                                                </div>
                                            </div>
                                        </div>                                    
                                        </div>
                                    </div>
                                </fieldset>
                            </div>
                            <div class="col-md-3" v-if="isShowSectionB">
                                <fieldset class="custom-fieldset">
                                    <legend><label class="custom-legend" :class="{ 'dark-mode': isDarkMode }"><h5> {{$t('issuesubmission.sectionB')}}</h5> </label></legend>
                                    <div class="row">
                                        <div class="col-md-12 row-space">
                                            <div class="col-md-12" style="border-bottom: 1px dotted gray;" >
                                                <label >{{$t('issuesubmission.decisionForNCDeposition')}} </label>
                                            </div>
                                        </div>
                                        <div class="col-md-12">
                                            <label for="ddlImmediteActCatPDA">{{$t('issuesubmission.immediateActionCategory')}}<span class="text-danger">*</span></label>
                                            <Multiselect id="ddlImmediteActCatPDA"
                                            v-model="selectedImmediteActCatPDA"
                                            :options="ImmediteActCatPDAoptions"
                                            :multiple="false"
                                            :close-on-select="true"
                                            :preserve-selection="true"
                                            :placeholder="$t('global.selectoptions')"
                                            label="text"
                                            track-by="id"
                                            :disabled="!isImmediteActCatPDAEnabled"
                                            class="custom-multiselect"
                                            @open="onUserInteraction"
                                            >
                                            <template #noResult>
                                                {{$t('global.nomatchingData')}}
                                            </template>
                                            </Multiselect>
                                            <p v-if="!isImmediteActCatPDASelected" class="error-message">
                                                {{$t('issuesubmission.SlectImmActCat')}}
                                            </p>
                                        </div>
                                        <div class="col-md-12">
                                            <label for="txtPDADecComment">{{$t('issuesubmission.Comment')}}</label>
                                            <textarea ref="PdaDecCommentRef" class="form-control form-control-sm text-black" v-model="PDADecComment" id="txtPDAComment" 
                                            rows="2" :disabled="!isPDADecCommentEnabled" maxlength="150" :placeholder="$t('issuesubmission.maxInputComment')"></textarea>
                                            <small v-if="isPDADecCommentEnabled">{{ SectionBCommentcharactersLeft }} character left</small>
                                        </div>
                                        <div class="col-md-12">
                                            <label for="txtPDADecionBy">{{$t('issuesubmission.decisionBy')}}</label>
                                            <input class="form-control form-control-sm text-black" v-model="PDADecionBy" id="txtPDADecionBy" autocomplete="off" readonly/>
                                        </div>
                                        <div class="col-md-12 row-space">
                                            <label for="txtPDADecionOn">{{$t('issuesubmission.decisionOn')}}</label>
                                            <input class="form-control form-control-sm text-black" v-model="PDADecionOn" id="txtPDADecionOn" autocomplete="off" readonly/>
                                        </div>
                                    </div>
                                </fieldset>
                                <div v-if="isShowSectionBCARIssued">
                                    <fieldset class="custom-fieldset">
                                        <legend><label class="custom-legend" :class="{ 'dark-mode': isDarkMode }"><h5> {{$t('issuesubmission.sectionC')}}</h5> </label></legend>
                                        <div class="row">
                                            <!-- <div class="col-md-12 row-space">
                                                <div class="col-md-12" style="border-bottom: 1px dotted gray;" >
                                                    <label >{{$t('issuesubmission.decisionForNCDeposition')}} </label>
                                                </div>
                                            </div> -->
                                            <div class="col-md-12">
                                                <label for="txtPDADecionAckBy">{{PDADecionAckText}}</label>
                                                <input class="form-control form-control-sm text-black" v-model="PDADecionAckBy" id="txtPDADecionAckBy" autocomplete="off" readonly/>
                                            </div>
                                            <div class="col-md-12">
                                                <label for="txtPDADecionAckOn">{{PDADecionAckOnText}}</label>
                                                <input class="form-control form-control-sm text-black" v-model="PDADecionAckOn" id="txtPDADecionAckOn" autocomplete="off" readonly/>
                                            </div>
                                            <div class="col-md-12">
                                                <label for="txtPDADecionAckComment">{{PDADecionAckComentText}}</label>
                                                <textarea ref="PDAAprovalCommentRef" class="form-control form-control-sm text-black" 
                                                v-model="PDAAprovalComment" id="txtPDADecionAckComment" rows="2" :disabled="!isPDADecionAckCommentEnabled"
                                                maxlength="150" :placeholder="$t('issuesubmission.maxInputComment')"></textarea>
                                                <small v-if="isPDADecionAckCommentEnabled">{{ SectionCCommentcharactersLeft }} character left</small>
                                            </div>
                                        </div>
                                    </fieldset>
                                </div>
                            </div>
                        </div>

                        

                        <div class="row row-space-section" v-if="isShowSectionC">
                            <div class="col-md-12">
                                <fieldset class="custom-fieldset">
                                    <legend ><label class="custom-legend" :class="{ 'dark-mode': isDarkMode }"><h5>{{$t('issuesubmission.sectionD')}}</h5></label> </legend>
                                    <div class="row row-space-section">
                                        <div class="col-md-12 row-space-section">
                                            <div class="col-md-12 line-border-task">
                                                <h5>{{$t('issuesubmission.immedieteAction')}}</h5>
                                            </div>
                                        </div>
                                        <div class="col-md-6">
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="ddlImmediteActReceiver">{{$t('issuesubmission.immedieteActionDetail')}}<span class="text-danger">*</span></label>
                                                </div>
                                                <div class="col-md-7">
                                                    <Multiselect id="ddlImmediteActReceiver"
                                                        v-model="SelectedImmedieteActReceiver"
                                                        :options="ImmedieteActReceiveroptions"
                                                        :multiple="false"
                                                        :close-on-select="true"
                                                        :preserve-selection="true"
                                                        :placeholder="$t('global.selectoptions')"
                                                        label="text"
                                                        track-by="id"
                                                        :disabled="!isImmedieteActReceiverEnabled"
                                                        class="custom-multiselect"
                                                        @open="onUserInteraction"
                                                        v-show="false"
                                                        >
                                                        <template #noResult>
                                                            {{$t('global.nomatchingData')}}
                                                        </template>
                                                    </Multiselect>
                                                    <textarea ref="ImmActRecDetailRef" class="form-control form-control-sm text-black" v-model="ImmActRecDetail" id="txtImmActRecDetail" maxlength="1000"
                                                    rows="2" :disabled="!istxtImmActRecDetailEnb" 
                                                    :placeholder="$t('issuesubmission.maxInputComment1000')"
                                                    v-tooltip="{ content: $t('issuesubmission.immedieteActionDetailInfo'), placement: 'right', delay: { show: 100, hide: 2000 }, html: true }"
                                                    ></textarea>
                                                    <small v-if="istxtImmActRecDetailEnb">{{ ImmActRecDetailcharactersLeft }} character left</small>
                                                    <p v-if="!isHaveImmActRecDetail" class="error-message">
                                                        Please Enter Immediate Action Category.
                                                    </p>
                                                </div>
                                            </div>
                                             <!-- Request to take out
                                            <div class="row row-space" style="display:none">
                                                <div class="col-md-5">
                                                    <label for="txtCostPC">{{$t('issuesubmission.costPC')}}<span class="text-danger">*</span></label>
                                                </div>
                                                <div class="col-md-7">
                                                    <div class="input-group mb-3">
                                                        <input class="form-control form-control-sm text-black" type="number" v-model="CostPC" id="txtCostPC" autocomplete="off"
                                                        :disabled="!istxtCostPCEnb" min="0" @input="validateInput($event, 'CostPC')" @keydown="restrictNegativeInput"/>
                                                        <Multiselect id="ddlCurrency"
                                                            v-model="CurencySelected"
                                                            :options="CurrencyOptions"
                                                            :multiple="false"
                                                            :close-on-select="true"
                                                            :preserve-selection="true"
                                                            :showLabels ="false"
                                                            placeholder="Select Option"
                                                            label="text"
                                                            track-by="id"
                                                            :disabled="!isddlCurrencyEnb"
                                                            class="form-select custom-multiselect"
                                                            @open="onUserInteraction"
                                                            >
                                                            <template #noResult>
                                                                {{$t('global.nomatchingData')}}
                                                            </template>
                                                        </Multiselect>
                                                    </div>
                                                    <p v-if="!isHaveCostPerPc" class="error-message">
                                                        Please Enter Cost / PC And Currency.
                                                    </p>
                                                </div>
                                            </div>
                                            
                                            <div class="row row-space" style="display:none">
                                                <div class="col-md-5">
                                                    <label for="txtActionResult">{{$t('issuesubmission.actionResultNCQty')}}<span class="text-danger">*</span></label>
                                                </div>
                                                <div class="col-md-7">
                                                    <input class="form-control form-control-sm text-black" type="number" v-model="ActionResult" id="txtActionResult" autocomplete="off"
                                                        :disabled="!istxtActionResultEnb" min="0" @input="validateInput($event, 'ActionResult')" @keydown="restrictNegativeInput" />
                                                    <p v-if="!isHaveActionResult" class="error-message">
                                                        Please Enter Action Result (NC Qty)
                                                    </p>
                                                </div>
                                            </div>
                                            -->
                                        </div>
                                        <div class="col-md-6">
                                            <div class="col-md-12">
                                                <fieldset class="custom-fieldset">
                                                    <legend ><label class="custom-legend" :class="{ 'dark-mode': isDarkMode }">{{$t('issuesubmission.attachment')}} </label></legend>
                                                    <div class="row">
                                                        <div class="col-md-12">
                                                            <div class="row row-space">
                                                                <div class="col-md-5">
                                                                    <label for="FlrecieverImgImmediteAct">{{$t('global.picture')}}</label>
                                                                </div>
                                                                <div class="col-md-7">
                                                                    <input type="file" class="file-wrapper" id="FlrecieverImgImmediteAct" 
                                                                    multiple @change="(event) => handleFilePctrChange('receiverImmedieteAct', event)" accept="image/*"
                                                                    :disabled="!isFlrecieverImgImmediteActEnabled"
                                                                    />
                                                                </div>
                                                            </div>
                                                            <div class="row row-space">
                                                                <div class="col-md-12">
                                                                    <div class="image-thumbnails">
                                                                        <div v-for="(image, index) in ReceveiverImmediteActimages" :key="index" class="thumbnail">
                                                                            <img :src="image.previewUrl" alt="Image preview" @click="openModalpicture(index, 'receiverImmedieteAct')" />
                                                                            <div class="imgfilename">{{ image.fileName }}</div>
                                                                            <span v-if="isFlrecieverImgImmediteActEnabled" @click="removeImage('receiverImmedieteAct', index)" style="background-color: white; padding: 0px 2px 0px 2px;">
                                                                                <b><i class="btn-outline-danger bi bi-x-square-fill" style="color: darkred;"></i></b>
                                                                            </span>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div class="col-md-12">
                                                            <div class="row row-space">
                                                                <div class="col-md-5">
                                                                    <label for="FlrecieverFlImmediteAct">{{$t('global.file')}}</label>
                                                                </div>
                                                                <div class="col-md-7 file-wrapper">
                                                                    <input type="file" class="file-wrapper" id="FlrecieverFlImmediteAct" ref="recieverFl" 
                                                                    multiple @change="(event) => handleFileNCChange('receiverImmedieteAct', event)" accept="*/*" 
                                                                    :disabled="!isFlrecieverFlImmediteActEnabled"
                                                                    />
                                                                </div>
                                                            </div>
                                                            <div class="row row-space">
                                                                <div class="col-md-12">
                                                                    <div v-for="(myfile, index) in ReceiverFileImmedieteAct" :key="index">
                                                                        <i class="bi bi-file-earmark-fill">{{ myfile.fileName }}</i> &nbsp;
                                                                        <i v-if="isPreviewableFile(myfile)" @click="previewFile(myfile)" class="bi bi-eye" style="color: darkblue" ></i>
                                                                        <i @click="downloadFile(myfile)" class="bi bi-download" style="color: darkgreen"></i>
                                                                        <i v-if="isFlrecieverFlImmediteActEnabled" @click="removeFile('receiverImmedieteAct', index)" class="bi bi-trash" style="color: darkred"></i>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <p v-if="false && !isHaveImmActAtch" class="error-message">
                                                            {{$t('issuesubmission.Slectattachment')}}
                                                        </p>
                                                    </div>
                                                </fieldset>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="row row-space-section">
                                        <div class="col-md-12 row-space-section">
                                            <div class="col-md-12 line-border-task">
                                                <h5>{{$t('issuesubmission.rootCause')}}</h5>
                                            </div>
                                        </div>
                                        <div class="col-md-6">
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="ddlRootCauseReceiver">{{$t('issuesubmission.rootCauseCategory')}}<span class="text-danger">*</span></label>
                                                </div>
                                                <div class="col-md-7">
                                                    <Multiselect id="ddlRootCauseReceiver"
                                                        v-model="SelectedRootCause"
                                                        :options="RootCauseoptions"
                                                        :multiple="false"
                                                        :close-on-select="true"
                                                        :preserve-selection="true"
                                                        :placeholder="$t('issuesubmission.rootCauseCategoryPlaceHolder')"
                                                        v-tooltip="{ content: $t('issuesubmission.rootCauseCategoryPlaceHolder'), placement: 'top', delay: { show: 100, hide: 2000 }, trigger: 'hover click' }"
                                                        label="text"
                                                        track-by="id"
                                                        :disabled="!isddlRootCauseReceiverEnabled"
                                                        class="custom-multiselect"
                                                        @open="onUserInteraction"
                                                        >
                                                        <template #noResult>
                                                            {{$t('global.nomatchingData')}}
                                                        </template>
                                                    </Multiselect>
                                                    <p v-if="!isRootCauseSelected" class="error-message">
                                                        Please select Root Cause Category.
                                                    </p>
                                                </div>
                                            </div>
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtRootCauseDet">{{$t('issuesubmission.rootCauseDetail')}}<span class="text-danger">*</span></label>
                                                </div>
                                                <div class="col-md-7">
                                                    <textarea ref="RootCauseDetRef" class="form-control form-control-sm text-black" v-model="RootCauseDet" id="txtRootCauseDet" rows="2" 
                                                    :disabled="!istxtRootCauseDetEnb"
                                                    :placeholder="$t('issuesubmission.rootCauseDetPlaceHolder')"
                                                    v-tooltip="{ content: $t('issuesubmission.rootCauseDetPlaceInfo'), placement: 'right'
                                                    , delay: { show: 100, hide: 2000 }, html: true }"
                                                    maxlength="1000"
                                                    ></textarea>
                                                    <small v-if="istxtRootCauseDetEnb">{{ RootCauseDetailcharactersLeft }} character left</small>
                                                    <p v-if="!isHaveRootCauseDet" class="error-message">
                                                        Please Enter Root Cause Detail.
                                                    </p>
                                                </div>
                                            </div>
                                            <!-- <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="ddlProcessGrp">{{$t('issuesubmission.processGroup')}}<span class="text-danger">*</span></label>
                                                </div>
                                                <div class="col-md-7">
                                                    <Multiselect id="ddlProcessGrp"
                                                        v-model="ProcessGroupSelected"
                                                        :options="ProcessGrpOptions"
                                                        :multiple="false"
                                                        :close-on-select="true"
                                                        :preserve-selection="true"
                                                        placeholder="Select Option"
                                                        label="text"
                                                        track-by="id"
                                                        :disabled="!isddlProcessGrpEnb"
                                                        class="custom-multiselect"
                                                        @open="onUserInteraction"
                                                        @update:modelValue="ddlProcessGrponChange"
                                                        >
                                                        <template #noResult>
                                                            {{$t('global.nomatchingData')}}
                                                        </template>
                                                    </Multiselect>
                                                    <p v-if="!isProcessGroupSelected" class="error-message">
                                                        Please select Process Group.
                                                    </p>
                                                </div>
                                            </div> -->
                                        </div>
                                        <div class="col-md-6">
                                            <div class="col-md-12" >
                                                <fieldset class="custom-fieldset">
                                                    <legend ><label class="custom-legend" :class="{ 'dark-mode': isDarkMode }">{{$t('issuesubmission.attachment')}} </label> </legend>
                                                    <div class="row">
                                                        <div class="col-md-12">
                                                            <div class="row row-space">
                                                                <div class="col-md-5">
                                                                    <label for="FlrecieverImgRootCause">{{$t('global.picture')}}</label>
                                                                </div>
                                                                <div class="col-md-7">
                                                                    <input type="file" class="file-wrapper" id="FlrecieverImgRootCause" 
                                                                    multiple @change="(event) => handleFilePctrChange('receiverRootCause', event)" accept="image/*"
                                                                    :disabled="!isFlrecieverImgRootCauseEnabled" />
                                                                </div>
                                                            </div>
                                                            <div class="row row-space">
                                                                <div class="col-md-12">
                                                                    <div class="image-thumbnails">
                                                                        <div v-for="(image, index) in ReceveiverRootCauseimages" :key="index" class="thumbnail">
                                                                            <img :src="image.previewUrl" alt="Image preview" @click="openModalpicture(index, 'receiverRootCause')" />
                                                                            <div class="imgfilename">{{ image.fileName }}</div>
                                                                            <span v-if="isFlrecieverImgRootCauseEnabled" @click="removeImage('receiverRootCause', index)" style="background-color: white; padding: 0px 2px 0px 2px;">
                                                                                <b><i class="btn-outline-danger bi bi-x-square-fill" style="color: darkred;"></i></b>
                                                                            </span>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div class="col-md-12">
                                                            <div class="row row-space">
                                                                <div class="col-md-5">
                                                                    <label for="FlrecieverFlRootCause">{{$t('global.file')}}</label>
                                                                </div>
                                                                <div class="col-md-7 file-wrapper">
                                                                    <input type="file" class="file-wrapper" id="FlrecieverFlRootCause" ref="recieverFl" 
                                                                    multiple @change="(event) => handleFileNCChange('receiverRootCause', event)" accept="*/*"  
                                                                    :disabled="!isFlrecieverFlRootCauseEnabled"/>
                                                                </div>
                                                            </div>
                                                            <div class="row row-space">
                                                                <div class="col-md-12">
                                                                    <div v-for="(myfile, index) in ReceiverFileRootCause" :key="index">
                                                                        <i class="bi bi-file-earmark-fill">{{ myfile.fileName }}</i> &nbsp;
                                                                        <i v-if="isPreviewableFile(myfile)" @click="previewFile(myfile)" class="bi bi-eye" style="color: darkblue" ></i>
                                                                        <i @click="downloadFile(myfile)" class="bi bi-download" style="color: darkgreen"></i>
                                                                        <i v-if="isFlrecieverFlRootCauseEnabled" @click="removeFile('receiverRootCause', index)" class="bi bi-trash" style="color: darkred"></i>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <p v-if="false && !isHaveRootCauseAtch" class="error-message">
                                                            {{$t('issuesubmission.Slectattachment')}}
                                                        </p>
                                                    </div>
                                                </fieldset>
                                            </div>
                                            <div class="col-md-12" style="padding-top:20px" v-if="isShowWhysReason">
                                                <fieldset class="custom-fieldset">
                                                    <legend ><label class="custom-legend" :class="{ 'dark-mode': isDarkMode }"> {{ NumberOfNCWhyReason }} {{$t('issuesubmission.Whys')}} </label> </legend>
                                                    <div class="datatable-container">
                                                        <DataTable dataKey="whyid" :value="NcWhyContent" showGridlines stripedRows style="font-size:12px;"
                                                        paginator :rows="tablerowsPerPage" :rowsPerPageOptions="tablerowsPerPageOption"
                                                        paginatorTemplate="RowsPerPageDropdown FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink"
                                                        currentPageReportTemplate="{first} to {last} of {totalRecords}"
                                                        tableStyle="width: 100%" >
                                                        <template #header>
                                                            <div class="d-flex justify-content-between">
                                                                <div>
                                                                    {{$t('issueFeedbckRpt.show')}} 
                                                                    <input type="number" class="form-control-sm showentrieInput" id="txtShowentries" 
                                                                        v-model="tablerowsPerPage" @change="showentriesChange"/> 
                                                                    {{$t('issueFeedbckRpt.entries')}}
                                                                </div>
                                                                <div>
                                                                    <button @click="generateNcTextSentence" class="btn btn-success btn-sm">
                                                                        {{$t('issuesubmission.genRootCauseText')}}
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </template>
                                                            <Column style="width: 2rem;" field="whyid" :header="$t('issuesubmission.whyid')" :sortable= "false"></Column>
                                                            <Column field="whyDesc" :header="$t('issuesubmission.whyDesc')" :sortable= "false">
                                                                <template #body="slotProps">
                                                                    <input
                                                                        type="text"
                                                                        class="form-control form-control-sm"
                                                                        v-model="slotProps.data.whyDesc"
                                                                        placeholder="Enter description"
                                                                    />
                                                                </template>
                                                            </Column>
                                                        </DataTable>
                                                    </div>
                                                </fieldset>
                                            </div>
                                        </div>
                                        <div class="row row-space-section" v-if="fiveWhyData && isShowWhysReason">
                                            <div class="col-md-12">
                                                <FiveWhyAnalysis :data="fiveWhyData" :is-dark-mode="isDarkMode" />
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div class="row row-space-section">
                                        <div class="col-md-12 row-space-section">
                                            <div class="col-md-12 line-border-task">
                                                <h5> {{$t('issuesubmission.correctiveAction')}}</h5>
                                            </div>
                                        </div>

                                        <div class="col-md-6">
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtCorrectiveAct">{{$t('issuesubmission.correctiveActionDetail')}}</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <textarea ref="CorrectiveActRef" class="form-control form-control-sm text-black" v-model="CorrectiveAct" id="txtCorrectiveAct" rows="2" 
                                                    :disabled="!isTxtCorrectvActEnb"
                                                    :placeholder="$t('issuesubmission.correctiveActionDetailPlaceHolder')"
                                                    v-tooltip="{ content: $t('issuesubmission.correctiveActionDetailInfo'), placement: 'right', delay: { show: 100, hide: 2000 }, html: true }"
                                                    maxlength="1000"
                                                    ></textarea>
                                                    <small v-if="isTxtCorrectvActEnb">{{ ReceiveCorrectiveActcharactersLeft }} character left</small>
                                                    <p v-if="!isHaveCorrectiveAct" class="error-message">
                                                        Please Enter Corrective Action Detail.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        <div class="col-md-6">
                                            <div class="col-md-12 row-space">
                                                <fieldset class="custom-fieldset">
                                                    <legend ><label class="custom-legend" :class="{ 'dark-mode': isDarkMode }">{{$t('issuesubmission.attachment')}} </label> </legend>
                                                    <div class="row">
                                                        <div class="col-md-12">
                                                            <div class="row row-space">
                                                                <div class="col-md-5">
                                                                    <label for="FlrecieverImgCorrectiveAct">{{$t('global.picture')}}</label>
                                                                </div>
                                                                <div class="col-md-7">
                                                                    <input type="file" class="file-wrapper" id="FlrecieverImgCorrectiveAct" 
                                                                    multiple @change="(event) => handleFilePctrChange('receiverCorrectiveAct', event)" accept="image/*"
                                                                    :disabled="!isFlrecieverImgCorrectiveActEnabled" />
                                                                </div>
                                                            </div>
                                                            <div class="row row-space">
                                                                <div class="col-md-12">
                                                                    <div class="image-thumbnails">
                                                                        <div v-for="(image, index) in ReceveiverCorrectiveActimages" :key="index" class="thumbnail">
                                                                            <img :src="image.previewUrl" alt="Image preview" @click="openModalpicture(index, 'receiverCorrectiveAct')" />
                                                                            <div class="imgfilename">{{ image.fileName }}</div>
                                                                            <span v-if="isFlrecieverImgCorrectiveActEnabled" @click="removeImage('receiverCorrectiveAct', index)" style="background-color: white; padding: 0px 2px 0px 2px;">
                                                                                <b><i class="btn-outline-danger bi bi-x-square-fill" style="color: darkred;"></i></b>
                                                                            </span>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div class="col-md-12">
                                                            <div class="row row-space">
                                                                <div class="col-md-5">
                                                                    <label for="FlrecieverFlCorrectiveAct">{{$t('global.file')}}</label>
                                                                </div>
                                                                <div class="col-md-7 file-wrapper">
                                                                    <input type="file" class="file-wrapper" id="FlrecieverFlCorrectiveAct" ref="recieverFl" 
                                                                    multiple @change="(event) => handleFileNCChange('receiverCorrectiveAct', event)" accept="*/*"  
                                                                    :disabled="!isFlrecieverFlCorrectiveActEnabled"/>
                                                                </div>
                                                            </div>
                                                            <div class="row row-space">
                                                                <div class="col-md-12">
                                                                    <div v-for="(myfile, index) in  ReceiverFileCorrectiveAct" :key="index">
                                                                        <i class="bi bi-file-earmark-fill">{{ myfile.fileName }}</i> &nbsp;
                                                                        <i v-if="isPreviewableFile(myfile)" @click="previewFile(myfile)" class="bi bi-eye" style="color: darkblue" ></i>
                                                                        <i @click="downloadFile(myfile)" class="bi bi-download" style="color: darkgreen"></i>
                                                                        <i v-if="isFlrecieverFlCorrectiveActEnabled" @click="removeFile('receiverCorrectiveAct', index)" class="bi bi-trash" style="color: darkred"></i>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <p v-if="false && !isHaveCorrectiveActAtch" class="error-message">
                                                            {{$t('issuesubmission.Slectattachment')}}
                                                        </p>
                                                    </div>
                                                </fieldset>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="col-md-12 row-space">
                                        <div class="col-md-12 line-border-task">
                                        </div>
                                    </div>

                                    <div class="row">
                                        <div class="col-md-4">
                                            <!-- <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label>{{FormStatusTitle}}</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <div class="row">
                                                        <div class="col-md-4">
                                                            <input type="radio" id="rbNew" value="New" v-model="selectedNCStatus" name="NCStatus" checked
                                                            :disabled="!isNCR_QFRStatusREnb"/><label for="rbNew">New</label>
                                                        </div>
                                                        <div class="col-md-8">
                                                            <input type="radio" id="rbRepeated" value="Repeated" v-model="selectedNCStatus" name="NCStatus"
                                                            :disabled="!isNCR_QFRStatusREnb"/><label for="rbRepeated">Repeated</label>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div> -->
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtEffectiveDate">{{$t('issueFeedbckRpt.effectivedate')}}<span class="text-danger">*</span></label>
                                                </div>
                                                <div class="col-md-7">
                                                    <VueDatePicker
                                                        id="txtEffectiveDate"
                                                        auto-apply
                                                        :placeholder="$t('global.selectDate')"
                                                        v-model="EffectiveDate"
                                                        :enable-time-picker="false"
                                                        :auto-position="true"
                                                        :range="false"
                                                        :clearable="true"
                                                        :format="dateFormat"
                                                        :min-date="minEffectivedate"
                                                        :disabled="!istxtEffectiveDateEnb"
                                                        :class="{ 'input-dark-mode': isDarkMode }"
                                                    >
                                                    </VueDatePicker>
                                                    <p v-if="!isEffectiveDateSelected" class="error-message">
                                                        Please select Effective Date.
                                                    </p>
                                                </div>
                                            </div>
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtActionComment">{{ActionComentText}}</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <textarea ref="ActionCommentRef" class="form-control form-control-sm text-black" v-model="ActionComment" id="txtIssueerComment" maxlength="150"
                                                    rows="2" :disabled="!isActionCommentEnabled" :placeholder="$t('issuesubmission.maxInputComment')"></textarea>
                                                    <small v-if="isActionCommentEnabled">{{ ActionCommentcharactersLeft }} character left</small>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="col-md-4">
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtActionBy">{{ActionByText}}</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <input class="form-control form-control-sm text-black" v-model="ActionBy" id="txtActionBy" autocomplete="off" readonly/>
                                                </div>
                                            </div>
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtActionOn">{{ActionOnText}}</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <input class="form-control form-control-sm text-black" v-model="ActionOn" id="txtActionOn" autocomplete="off" readonly/>
                                                </div>
                                            </div>
                                            <div class="row row-space" v-if="isRejectReasonResultVisible" >
                                                <div class="col-md-5">
                                                    <label for="txtActionComment">{{$t('global.rejectReason')}}</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <textarea class="form-control form-control-sm text-black" v-model="RejectReasonResult" id="txtRejectReasonResult" rows="2" maxlength="150"
                                                    readonly :placeholder="$t('issuesubmission.maxInputComment')"></textarea>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="col-md-4">
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtActionApprBy">{{ActionApprByText}}</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <input class="form-control form-control-sm text-black" v-model="ActionApprBy" id="txtActionApprBy" autocomplete="off" readonly/>
                                                </div>
                                            </div>
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtActionApprOn">{{ActionApprOnText}}</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <input class="form-control form-control-sm text-black" v-model="ActionApprOn" id="txtActionApprOn" autocomplete="off" readonly/>
                                                </div>
                                            </div>
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtActionApprComment">{{ActionApprComentText}}</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <textarea ref="ActionApprCommentRef" class="form-control form-control-sm text-black" maxlength="150"
                                                    v-model="ActionApprComment" id="txtActionApprComment" rows="2" :disabled="!isActionApprCommentEnabled"
                                                    :placeholder="$t('issuesubmission.maxInputComment')"></textarea>
                                                    <small v-if="isActionApprCommentEnabled">{{ ActionApprCommentcharactersLeft }} character left</small>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="row row-space-section">
                                        <div class="col-md-12" v-if =isShowcommitMessage>
                                            <b><label class="float-end" style="color: darkblue">{{$t('issuesubmission.commitMessage')}}</label></b>
                                        </div>
                                    </div>
                                </fieldset>
                            </div>
                        </div>

                        <div class="row row-space-section" v-if="isShowSectionD">
                            <div class="col-md-12">
                                <fieldset class="custom-fieldset">
                                    <legend ><label class="custom-legend" :class="{ 'dark-mode': isDarkMode }"><h5>{{$t('issuesubmission.sectionE')}}</h5></label> </legend>
                                    <div class="row row-space-section">
                                        <div class="col-md-6">
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtReviewDate">{{$t('issuesubmission.reviewDate')}}</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <input class="form-control form-control-sm text-black" v-model="ReviewDate" id="txtReviewDate" autocomplete="off" readonly/>
                                                    <p v-if="!isHaveReviewDate" class="error-message">
                                                        Review Date Can Not Be Empty 
                                                    </p>
                                                </div>
                                            </div>

                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtPDAReviewComment">{{PDAReviewComentText}}</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <textarea ref="PDAReviewCommentRef" class="form-control form-control-sm text-black" v-model="PDAReviewComment" id="txtReviewComment" rows="2" 
                                                    :disabled="!isPDAReviewCommentEnabled" :placeholder="PDAReviewCommentPlaceHolder" maxlength="150"></textarea>
                                                    <small v-if="isPDAReviewCommentEnabled">{{ SectionECommentcharactersLeft }} character left</small>
                                                </div>
                                            </div>
                                        </div>

                                        <div class="col-md-6">
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtPDAReviewBy">{{ PDAReviewByText }}</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <input class="form-control form-control-sm text-black" v-model="PDAReviewBy" id="txtPDAReviewBy" autocomplete="off" readonly/>
                                                </div>
                                            </div>
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtPDAReviewOn">{{PDAReviewOnText}}</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <input class="form-control form-control-sm text-black" v-model="PDAReviewOn" id="txtReviewOn" autocomplete="off" readonly/>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </fieldset>
                            </div>
                        </div>

                        <div class="row row-space-section" v-if="isShowSectionE">
                            <div class="col-md-12">
                                <fieldset class="custom-fieldset">
                                    <legend ><label class="custom-legend" :class="{ 'dark-mode': isDarkMode }"><h5>{{$t('issuesubmission.sectionF')}}</h5></label> </legend>
                                    <div class="row row-space-section">
                                        <div class="col-md-6">
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtReviewMethod">{{$t('issuesubmission.reviewMethod')}}<span class="text-danger">*</span></label>
                                                </div>
                                                <div class="col-md-7">
                                                    <textarea ref="ReviewMethodRef" class="form-control form-control-sm text-black" v-model="ReviewMethod" maxlength="150"
                                                    id="txtReviewMethod" rows="2" :disabled="!isReviewMethodEnabled" :placeholder="$t('issuesubmission.maxInputComment')"></textarea>
                                                     <small v-if="isReviewMethodEnabled">{{ SectionFReviewMethodcharactersLeft }} character left</small>
                                                    <p v-if="!isHaveReviewMethod" class="error-message">
                                                        Please Enter Review Method
                                                    </p>
                                                </div>
                                            </div>

                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtReviewComment">{{ReviewComentText}}</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <textarea ref="ReviewCommentRef" class="form-control form-control-sm text-black" v-model="ReviewComment" id="txtReviewComment" rows="2" maxlength="150"
                                                    :disabled="!isReviewCommentEnabled" :placeholder="$t('issuesubmission.maxInputComment')"></textarea>
                                                    <small v-if="isReviewCommentEnabled">{{ SectionFCommentcharactersLeft }} character left</small>
                                                </div>
                                            </div>
                                        </div>

                                        <div class="col-md-6">
                                            <div class="col-md-12">
                                                <fieldset class="custom-fieldset">
                                                    <legend ><label class="custom-legend" :class="{ 'dark-mode': isDarkMode }">{{$t('issuesubmission.attachment')}} </label></legend>
                                                    <div class="row">
                                                        <div class="col-md-12">
                                                            <div class="row row-space">
                                                                <div class="col-md-5">
                                                                    <label for="FlImgReview">{{$t('global.picture')}}</label>
                                                                </div>
                                                                <div class="col-md-7">
                                                                    <input type="file" class="file-wrapper" id="FlImgReview" 
                                                                    multiple @change="(event) => handleFilePctrChange('Reviewer', event)" accept="image/*"
                                                                    :disabled="!isFlImgReviewEnabled" />
                                                                </div>
                                                            </div>
                                                            <div class="row row-space">
                                                                <div class="col-md-12">
                                                                    <div class="image-thumbnails">
                                                                        <div v-for="(image, index) in Reviewerimages" :key="index" class="thumbnail">
                                                                            <img :src="image.previewUrl" alt="Image preview" @click="openModalpicture(index, 'Reviewer')" />
                                                                            <div class="imgfilename">{{ image.fileName }}</div>
                                                                            <span v-if="isFlImgReviewEnabled" @click="removeImage('Reviewer', index)" style="background-color: white; padding: 0px 2px 0px 2px;">
                                                                                <b><i class="btn-outline-danger bi bi-x-square-fill" style="color: darkred;"></i></b>
                                                                            </span>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div class="col-md-12">
                                                            <div class="row row-space">
                                                                <div class="col-md-5">
                                                                    <label for="FlReviewFile">{{$t('global.file')}}</label>
                                                                </div>
                                                                <div class="col-md-7 file-wrapper">
                                                                    <input type="file" class="file-wrapper" id="FlReviewFile" ref="FlReviewFile" 
                                                                    multiple @change="(event) => handleFileNCChange('Reviewer', event)" accept="*/*"  
                                                                    :disabled="!isFlReviewFileEnabled"/>
                                                                </div>
                                                            </div>
                                                            <div class="row row-space">
                                                                <div class="col-md-12">
                                                                    <div v-for="(myfile, index) in ReviewerFiles" :key="index">
                                                                        <i class="bi bi-file-earmark-fill">{{ myfile.fileName }}</i> &nbsp;
                                                                        <i v-if="isPreviewableFile(myfile)" @click="previewFile(myfile)" class="bi bi-eye" style="color: darkblue" ></i>
                                                                        <i @click="downloadFile(myfile)" class="bi bi-download" style="color: darkgreen"></i>
                                                                        <i v-if="isFlReviewFileEnabled" @click="removeFile('Reviewer', index)" class="bi bi-trash" style="color: darkred"></i>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <p v-if="false && !isHaveReviewAtch" class="error-message">
                                                            {{$t('issuesubmission.Slectattachment')}}
                                                        </p>
                                                    </div>
                                                </fieldset>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="row row-space-section">
                                        <div class="col-md-12">
                                            <div class="col-md-12" style="border-bottom: 2px outset gray;border-top: 1px outset gray;" ></div>
                                        </div>
                                    </div>

                                    <div class="row">
                                        <div class="col-md-6">
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtReviewBy">{{ ReviewByText }}</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <input class="form-control form-control-sm text-black" v-model="ReviewBy" id="txtReviewBy" autocomplete="off" readonly/>
                                                </div>
                                            </div>
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtReviewOn">{{ReviewOnText}}</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <input class="form-control form-control-sm text-black" v-model="ReviewOn" id="txtReviewOn" autocomplete="off" readonly/>
                                                </div>
                                            </div>
                                        </div>

                                        <div class="col-md-6">
                                        </div>
                                    </div>
                                </fieldset>
                            </div>
                        </div>

                        <div class="row row-space-section" v-if="isShowWorkFlowHistory">
                            <div class="col-md-12">
                                <DataTable ref=dt :value="tableData" :filters="filters" filterDisplay="row" paginator :rows="rowsPerPage"
                                            :paginatorTemplate="customPaginatorTemplate" class="small-input" dataKey="id"
                                            :currentPageReportTemplate="
                                             $t('showing') + ' {first} ' +
                                             $t('to') + ' {last} ' +
                                             $t('of') + ' {totalRecords} ' +
                                             $t('Masterdata.entries')
                                           "
                                            tableStyle="min-width: 100%" >
                                            <Column field="status" :header="$t('WorkFlowHistory.status')" sortable  >
                                                <template #filter>
                                                    <InputText v-model="filters['status'].value" :placeholder="$t('DynamicFlowConfiguration.filterFormType')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <!-- <Column field="role" :header="$t('WorkFlowHistory.role')" sortable  >
                                                <template #filter>
                                                    <InputText v-model="filters['role'].value" :placeholder="$t('DynamicFlowConfiguration.filterFormType')" class="small-input"/>
                                                </template>
                                            </Column> -->
                                            <Column field="performedBy" :header="$t('WorkFlowHistory.performedBy')" sortable  >
                                                <template #filter>
                                                    <InputText v-model="filters['performedBy'].value" :placeholder="$t('DynamicFlowConfiguration.filterFormType')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="performedon" :header="$t('WorkFlowHistory.performedOn')" sortable  >
                                                <template #filter>
                                                    <InputText v-model="filters['performedon'].value" :placeholder="$t('DynamicFlowConfiguration.filterFormType')" class="small-input"/>
                                                </template>
                                            </Column>
                                            <Column field="decision" :header="$t('WorkFlowHistory.Decision')" sortable  >
                                                <template #filter>
                                                    <InputText v-model="filters['decision'].value" :placeholder="$t('DynamicFlowConfiguration.filterFormType')" class="small-input"/>
                                                </template>
                                            </Column> 
                                            <Column field="comment" :header="$t('WorkFlowHistory.Comment')" sortable  >
                                                <template #filter>
                                                    <InputText v-model="filters['comment'].value" :placeholder="$t('DynamicFlowConfiguration.filterFormType')" class="small-input"/>
                                                </template>
                                            </Column>
                                </DataTable>
                            </div>
                        </div>

                        <div class="row">
                            <div class="col-md-12">
                                <button type="button" v-if="isUserStatusAuth" class="btn btn-primary float-end" @click="onClickSubmit">{{ buttonText }}</button>
                                <button type="button" v-if="isUserStatusAuthReject" class="btn btn-danger float-end me-3" @click="openModalreject('Reject')">Reject</button>
                                <button type="button" v-if="isUserStatusAuthVoid" class="btn btn-dark float-end me-3" @click="openModalreject('Void')">Void</button>
                                <button type="button" v-if="isUserStatusAuthAppeal" class="btn btn-dark float-end me-3" @click="openModalreject('Appeal')">Appeal</button>
                                <button type="button" v-if="isUserStatusAuthSaveAsDraft" class="btn btn-warning float-end me-3" @click="SaveASDraft">{{ buttonTextSaveAsDraft }}</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

<!-- Modal preview picture -->
<div class="modal fade" id="imageModal" tabindex="-1" aria-labelledby="imageModalLabel" aria-hidden="true">
    <div class="modal-dialog custom-modal-size modal-dialog-centered">
        <div class="modal-content">
            <div class="modal-body">
                <!-- 
                <div class="image-container" @wheel="handleZoom">
                    <div v-if="currentImage" class="image-filename">
                        {{ currentImage.fileName }}
                    </div>
                    <img v-if="currentImage" :src="currentImage.previewUrl" class="zoomable-image" :style="{ transform: `scale(${zoomLevel})` }" />
                </div>
                 -->

                <button class="btn btn-secondary prev-btn" @click="prevImage(activeType)">Previous</button>

                <div
                class="picasa-viewer"
                ref="pvContainer"               
                tabindex="0"
                @wheel.prevent="onWheel"
                @dblclick="onDblClick"
                @mousedown="onMouseDown"
                @mousemove="onMouseMove"
                @mouseup="onMouseUp"
                @mouseleave="onMouseUp"
                >
                    <div v-if="currentImage" class="image-filename">
                        {{ currentImage.fileName }}
                    </div>

                    <img
                        v-if="currentImage"            
                        ref="pvImage"                  
                        :src="currentImage.previewUrl" 
                        class="pv-image"
                        :style="imageStyle"             
                        draggable="false"
                        @load="onImageLoad"
                    />

                    <div class="pv-toolbar">
                        <button class="btn" @click="minScale = computeFit(); scale = minScale; centerImage()">Fit</button>
                        <button class="btn" @click="setScale(1, 'center')">1:1</button>
                        <button class="btn" @click="nudgeScale(1.2)">+</button>
                        <button class="btn" @click="nudgeScale(1/1.2)">−</button>
                        <div class="pv-zoom">{{ (scale*100).toFixed(0) }}%</div>
                    </div>
                </div>

                <button class="btn btn-secondary next-btn" @click="nextImage(activeType)">Next</button>
            </div>
        </div>
    </div>
</div>

<!-- modal reject -->
<div class="modal fade" id="rejectModal" tabindex="-1" aria-labelledby="rejectModalLabel" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
            <!-- Modal Header -->
            <div class="modal-header">
                <h5 class="modal-title" id="rejectModalLabel">{{ ModalRejTitle }}</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            
            <!-- Modal Body -->
            <div class="modal-body">
                Select Reason <span class="text-danger">*</span>
                <div class="col-md-12 row-space">
                    <Multiselect id="ddlRejectReason"
                    v-model="selectedRejectReason"
                    :options="Rejectoptions"
                    :multiple="false"
                    :close-on-select="true"
                    :preserve-selection="true"
                    :placeholder="$t('global.selectoptions')"
                    :noOptionsText="$t('global.nooptions')"
                    label="text"
                    track-by="id"
                    :allow-clear="true"
                    class="custom-multiselect"
                    @open="onUserInteraction"
                    >
                    <template #noResult>
                        {{$t('global.nomatchingData')}}
                    </template>
                    </Multiselect>
                    <p v-if="!isHaveRejectReason" class="error-message">
                        {{$t('issuesubmission.Rejectreason')}}
                    </p>
                </div>
                <div class="col-md-12">
                    <textarea class="form-control form-control-sm text-black" v-model="RejectRemark" 
                    id="txtRejectReasonRemark" rows="2" v-if="isRejectRemarkVisible" 
                    maxlength="150" :placeholder="$t('issuesubmission.maxInputComment')"></textarea>
                    <small v-if="isRejectRemarkVisible">{{ isRejectRemarkCharractersLeft }} character left</small>

                    <p v-if="!isHaveRejectRemark && isRejectRemarkVisible" class="error-message">
                        {{$t('issuesubmission.inputRejectreason')}}
                    </p>
                </div>
            </div>
            
            <!-- Modal Footer -->
            <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                <button type="button" class="btn btn-primary" @click="SubmitRejectOrVoid">Submit</button>
            </div>
        </div>
    </div>
</div>
</template>
<style scoped>
    .layout-px-spacing {
        min-height: calc(100vh - 170px) !important;
    }
    .v-popper__inner{
    background-color: #333 !important; /* Ensure it overrides default styles */
    color: #fff !important; /* Set the text color */
    border-radius: 4px;
    padding: 5px;
    }

        /* css for image preview */

    #imageModal .modal-dialog {
    max-width: 96vw;   /* biar lebar mendekati penuh */
    margin: 0 auto;
    }
    #imageModal .modal-content {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    }
    
    #imageModal .modal-content {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important; /* optional: remove drop shadow */
    width: 100%;
    height: 100%;
    }

    #imageModal .modal-body {
    position: relative;              /* penting: referensi posisi untuk tombol overlay */
    display: flex;
    align-items: center;
    justify-content: center;
    background: transparent !important;
    padding: 0 !important;
    width: 100% !important;
    height: 100% !important;
    }


    #imageModal .picasa-viewer {
    position: relative;
    width: 100%;
    height: 80vh;                    /* boleh 70–85vh sesuai selera */
    overflow: hidden;
    background: #000;                /* hitam, sama seperti sebelumnya */
    }

    .pv-image {
    will-change: transform;
    -webkit-user-drag: none;
    user-select: none;
    /* no max-width/height; transform controls size */
    }

    .image-filename {
    position: absolute;
    top: 8px; left: 12px;
    z-index: 2;
    padding: 2px 8px;
    background: rgba(0,0,0,0.55);
    color: #fff; border-radius: 6px; font-size: 12px;
    pointer-events: none;
    }

    .pv-toolbar {
    position: absolute; left: 12px; bottom: 12px;
    display: flex; gap: 6px; align-items: center;
    background: rgba(0,0,0,.45); color: #fff;
    padding: 6px 8px; border-radius: 10px; font-size: 12px;
    }
    .pv-zoom { opacity: .85; }


    /* End css for image preview */
</style>

<script setup>
import { useMeta } from '@/utils/use-meta';

import { useI18n } from 'vue-i18n';
const { t } = useI18n();

useMeta({ title: t('DynamicNewForm') });

import { ref, onBeforeMount, onMounted, onUnmounted, computed, watch, nextTick } from 'vue';
import { useToast } from 'vue-toastification';
import Multiselect from '@suadelabs/vue3-multiselect';
import '@suadelabs/vue3-multiselect/dist/vue3-multiselect.css';

import { useStore } from 'vuex';
import { useRouter } from 'vue-router'; // Correct import
import { useRoute } from 'vue-router';

import { debounce } from 'lodash';
import moment from 'moment';
import VueDatePicker from '@vuepic/vue-datepicker';
import '@vuepic/vue-datepicker/dist/main.css';
import { format } from 'date-fns';
import Swal from 'sweetalert2';
import { Modal } from 'bootstrap';
import { FilterMatchMode } from 'primevue/api';

//For UI in Section D
import FiveWhyAnalysis from '@/components/FiveWhyAnalysis.vue';
const fiveWhyData = ref(null);

const components = {
    VueDatePicker,
    FiveWhyAnalysis
};

const route = useRoute()
const store = useStore()
const toast = useToast();
const router = useRouter();


const navigateHome = () => {
    store.dispatch('setParamDashboardToReport', { paramStatus: null});
    store.dispatch('updateIssueData', { FormNumber: null, userAction: null });
    
    router.push({ name: 'home' }); // Use router.push for navigation
};

const isDarkMode = computed(() => store.getters['isDarkMode']);
const issueData = computed(() => store.getters.issueData);

const dateFormat = ref('dd-MM-yyyy');
const IssueFeedbackdata = ref(null);

const ImgAtchExtension = ref(false);
const FileAtchExtension = ref(false);

const modalReject = ref(null);

const iShowModel =  ref(false);
const isShowcommitMessage = ref(false);

const FormNumber  = ref('');
const IssueStatus = computed(() => {
    if(IssueFeedbackdata.value && IssueFeedbackdata.value?.status !== "DRAFT-SUBMIT"){
        return IssueFeedbackdata.value?.status;
    }
    else{
        return 'NEW';
    }
});


const isShowSectionB = computed(() => {
    let isShow = true;
    if (['NEW', 'SUBMITED', 'SUBMITED-REJECT', 'RE-SUBMIT','DRAFT-SUBMIT'].includes(IssueStatus.value)) {
        isShow = false;
    }
    return isShow;
});

const isShowSectionBCARIssued = computed(() => {
    let isShow = true;
    if (['NEW', 'SUBMITED', 'SUBMITED-REJECT', 'RE-SUBMIT','DRAFT-SUBMIT','OPEN','OPEN-REJECT','OPEN-APPEAL'].includes(IssueStatus.value)) {
        isShow = false;
    }
    return isShow;
});

const isShowSectionC = computed(() => {
    let isShow = true; 
    
    if (['NEW', 'SUBMITED', 'SUBMITED-REJECT', 'RE-SUBMIT','OPEN','OPEN-REJECT','PDA-DECISION','DRAFT-SUBMIT'].includes(IssueStatus.value)) {
        isShow = false;
    }
    if(IssueStatus.value === 'OPEN-RECEIVER-REJECT'){
        isShow = true; 
    }
    return isShow;
});

const isShowSectionD = computed(() => {
    let isShow = true; 
    if (['NEW', 'SUBMITED', 'SUBMITED-REJECT', 'SUBMITED-APPEAL', 'RE-SUBMIT', 'RE-SUBMIT-APPEAL','DRAFT-SUBMIT'
    ,'OPEN','OPEN-REJECT','OPEN-APPEAL'
    ,'PDA-DECISION','PDA-DECISION-APPEAL','ISSUED','ISSUED-APPEAL','ACTION-ISSUED','ISSUED-REJECTED (WA)'].includes(IssueStatus.value))
    {
        if(PDAReviewBy.value && (IssueStatus.value === 'ACTION-ISSUED' || IssueStatus.value === 'ANALYZE') ){
            isShow = true;
        }
        else{
            isShow = false;
        }
    }
    return isShow;
});

const isShowSectionE = computed(() => {
    let isShow = true; 
    if (['NEW'
    , 'SUBMITED', 'SUBMITED-REJECT', 'SUBMITED-APPEAL', 'RE-SUBMIT', 'RE-SUBMIT-APPEAL','DRAFT-SUBMIT'
    ,'OPEN','OPEN-REJECT','OPEN-APPEAL'
    ,'PDA-DECISION','PDA-DECISION-APPEAL','ISSUED','ISSUED-APPEAL','ISSUED-REJECT','ACTION-ISSUED','ISSUED-REJECTED (WA)','ISSUED-REJECT','ANALYZE'].includes(IssueStatus.value))
    {
        isShow = false;
    }
    return isShow;
});

const isShowWorkFlowHistory = computed(() => {
    let isShow = true; 
    if (['NEW'].includes(IssueStatus.value))
    {
        isShow = false;
    }
    return isShow;
});

const userAction = ref('NEW');
const FormType  = ref('');
const FormTypeoptions = ref([]);
const isddlFormTypeEnb = computed(() => {
  return IssueStatus.value === 'NEW';
});

const isddlIssueUserEnb = computed(() => {
    // return  !!selectedSuppOrDept.value?.id ||
    // (selectedissueuser.value && selectedSuppOrDept.value?.id !== '' && isddlIssueUserEnb.value)
    return selectedSuppOrDept.value?.id !== 'VEND' && !!selectedSuppOrDept.value?.id  && (['NEW', 'DRAFT-SUBMIT'].includes(IssueStatus.value) || ([ 'SUBMITED-REJECT', 'SUBMITED-APPEAL', 'RE-SUBMIT-APPEAL'].includes(IssueStatus.value) && isUserStatusAuth.value && ["EDIT","ACKNOWLEDGE"].includes(userAction.value))) ;
//   return IssueStatus.value === 'NEW';
});

const isddlPICIssuerAuthotizeMailEnb = computed(() => {
  return ['NEW', 'DRAFT-SUBMIT','SUBMITED-APPEAL'].includes(IssueStatus.value) && selectedSuppOrDept.value?.id !== 'VEND' && !!selectedSuppOrDept.value?.id;
// return ['NEW', 'DRAFT-SUBMIT'].includes(IssueStatus.value) || (['SUBMITED', 'SUBMITED-REJECT', 'SUBMITED-APPEAL', 'RE-SUBMIT-APPEAL'].includes(IssueStatus.value) && isUserStatusAuth.value && ["EDIT","ACKNOWLEDGE"].includes(userAction.value));
});

const isddlFinalApprovalIssueEmailEnb = computed(() => {
  return ['NEW', 'DRAFT-SUBMIT','SUBMITED-APPEAL'].includes(IssueStatus.value)
//   return ['NEW', 'DRAFT-SUBMIT'].includes(IssueStatus.value) || (['SUBMITED', 'SUBMITED-REJECT', 'SUBMITED-APPEAL', 'RE-SUBMIT-APPEAL'].includes(IssueStatus.value) && isUserStatusAuth.value && ["EDIT","ACKNOWLEDGE"].includes(userAction.value));
});

const isddlMailToccEnb = computed(() => {
  return ['NEW', 'DRAFT-SUBMIT','SUBMITED-APPEAL'].includes(IssueStatus.value)
//   return ['NEW', 'DRAFT-SUBMIT'].includes(IssueStatus.value) || (['SUBMITED', 'SUBMITED-REJECT', 'SUBMITED-APPEAL', 'RE-SUBMIT-APPEAL'].includes(IssueStatus.value) && isUserStatusAuth.value && ["EDIT","ACKNOWLEDGE"].includes(userAction.value));
});

const FormTitle = computed(() => {
    let text = '';
    if (FormType.value?.id === 'NCR') {
        text = `${t('issuesubmission.PageTitleNCR')}`;
    } 
    // else if (FormType.value?.id === 'QFR') {
    //     text = `${t('issuesubmission.PageTitleQFR')}`;
    // }
    // else if (FormType.value?.id === 'General') {
    //     text = `${t('issuesubmission.PageTitleGeneral')}`;
    // }
    // else if (FormType.value?.id === '5S') {
    //     text = `${t('issuesubmission.PageTitle5S')}`;
    // }
    // else if (FormType.value?.id === 'Audits') {
    //     text = `${t('issuesubmission.PageTitleAudits')}`;
    // }
    // else if (FormType.value?.id === 'IFMS') {
    //     text = `${t('issuesubmission.PageTitleIFMS')}`;
    // }
    // else if (FormType.value?.id === 'Safety') {
    //     text = `${t('issuesubmission.PageTitleSafety')}`;
    // }
    // else if (FormType.value?.id === 'SSN') {
    //     text = `${t('issuesubmission.PageTitleSSN')}`;
    // }
    // else if (FormType.value?.id === 'Warranty') {
    //     text = `${t('issuesubmission.PageTitleWarranty')}`;
    // }
    else if(FormType.value != '' && FormType.value != null) {
        text = `${FormType.value?.id}`;
    }else{

    }
    return text;
});

const FormStatusTitle = computed(() => {
    let text = '';
    if (FormType.value?.id === 'NCR') {
        text = `${t('issuesubmission.NCRStatus')}`;
    } 
    else if (FormType.value?.id === 'QFR') {
        text = `${t('issuesubmission.QFRStatus')}`;
    }
    else if (FormType.value?.id === 'General') {
        text = `${t('issuesubmission.GeneralStatus')}`;
    }
    else if (FormType.value?.id === '5S') {
        text = `${t('issuesubmission.5SStatus')}`;
    }
    else if (FormType.value?.id === 'Audits') {
        text = `${t('issuesubmission.AuditsStatus')}`;
    }
    else if (FormType.value?.id === 'IFMS') {
        text = `${t('issuesubmission.IFMSStatus')}`;
    }
    else if (FormType.value?.id === 'Safety') {
        text = `${t('issuesubmission.SafetyStatus')}`;
    }
    else if (FormType.value?.id === 'SSN') {
        text = `${t('issuesubmission.SSNStatus')}`;
    }
    else if (FormType.value?.id === 'Warranty') {
        text = `${t('issuesubmission.WarrantyStatus')}`;
    }
    return text;
});

const UserStatusAuth = ref([]);
const isUserStatusAuth = computed(() => {
    return UserStatusAuth.value.includes(IssueStatus.value) && userAction.value !== "PREVIEW" && buttonText.value !== 'Unknown Status';
});
const isUserStatusAuthReject = computed(() => {
    return UserStatusAuth.value.includes(IssueStatus.value) 
    && 
    (
       (userAction.value === 'ACKNOWLEDGE') || (userAction.value === 'PDA-APPROVAL')
    || (userAction.value === 'RECEIVER-APPROVAL' && IssueStatus.value === 'ACTION-ISSUED' )
    || (userAction.value === 'PDA-REVIEW' && isUserStatusAuth.value && IssueStatus.value === 'ANALYZE') 
    || (userAction.value === 'REVIEWER-ACTION' && isUserStatusAuth.value && IssueStatus.value === 'REVIEW') 
    
    );
});
const isUserStatusAuthVoid = computed(() => {
    return UserStatusAuth.value.includes(IssueStatus.value) && isUserStatusAuth.value
    && (
        (userAction.value === 'EDIT' && ['SUBMITED', 'SUBMITED-APPEAL', 'SUBMITED-REJECT'].includes(IssueStatus.value) )
        || (userAction.value === 'ACKNOWLEDGE'  && ['SUBMITED', 'SUBMITED-REJECT'].includes(IssueStatus.value) ) 
        //|| (userAction.value === 'PDA-REVIEW'  && IssueStatus.value === 'ANALYZE')
    )
     ;
});
const isUserStatusAuthAppeal = computed(() => {
    return UserStatusAuth.value.includes(IssueStatus.value) 
    && (userAction.value === 'RECEIVER-ACT' && isUserStatusAuth.value && ['ISSUED', 'ISSUED-REJECT', 'ISSUED-APPEAL'].includes(IssueStatus.value) );
});

const isUserStatusAuthSaveAsDraft = computed(() => {
    return UserStatusAuth.value.includes(IssueStatus.value) 
    && (userAction.value === 'RECEIVER-ACT' && isUserStatusAuth.value && ['ISSUED', 'ISSUED-REJECT', 'ISSUED-APPEAL'].includes(IssueStatus.value)  ||
    ['NEW'].includes(IssueStatus.value) 
    );
});

let userInteraction = ref(false);
const onUserInteraction = () => {
    userInteraction.value = true;
};

// Flag to prevent ddlProduc_onChange / ddlModel_onChange / ddlMatType_onChange
// from running when Product/Model/MaterialType was auto-filled because a
// material code was selected. Mirrors the pattern in issueSubmission.vue.
let isMatCodeDrivingChange = ref(false);

const validateInput = (event, inputName) => {
    const value = event.target.value;
    if (value <= 0) {
        if (inputName === 'AffectedCavity') {
            dynamicModels.value['AffectedCavity'].value = 0;
        } 
        else if (inputName === 'NcQty') {
            dynamicModels.value['NcQty'].value = 0;
            CalculateNcRatio();
        }
        else if (inputName === 'SamplingCheck') {
            dynamicModels.value['SamplingCheck'].value = 0
            CalculateNcRatio();
        }
        else if (inputName === 'TotQty') {
            dynamicModels.value['TotQty'].value = 0;
        }
        else if (inputName === 'CostPC') {
            dynamicModels.value['CostPC'].value = 0;
        }
        else if (inputName === 'ActionResult') {
            dynamicModels.value['ActionResult'].value = 0;
        }
    } 
    else if (value > 0){
        if (inputName === 'TotQty') {
            // if (SamplingCheck.value && value > SamplingCheck.value) {
            //     toast.warning(t('issuesubmission.validateTotQtyMsg'));
            //     TotQty.value = SamplingCheck.value;
            // }
        }
        else if (inputName === 'SamplingCheck') {
            // if (value < TotQty.value ) {
                // toast.warning(t('issuesubmission.validateTotQtyMsg'));
                // TotQty.value = SamplingCheck.value;
            // }
            CalculateNcRatio();
        }
        else if (inputName === 'NcQty') {
            CalculateNcRatio();
        }
    }
};

const CalculateNcRatio = () => {
    if (dynamicModels.value['NcQty'].value > 0 && dynamicModels.value['SamplingCheck'].value > 0) {
        let NcRat = (dynamicModels.value['NcQty'].value / dynamicModels.value['SamplingCheck'].value) * 100;   
        dynamicModels.value['NcRatio'].value = parseFloat(NcRat.toFixed(2)); // Ensures 5 digits after the decimal
    } else {
        dynamicModels.value['NcRatio'].value = null;
    }
};

const restrictNegativeInput = (event) => {
    if (event.key === '-' || event.key === 'e' || event.key === '+' || event.key === 'E') {
    event.preventDefault(); // Prevent negative sign and non-numeric characters
    }
};

const selectedRejectReason = ref('');
const Rejectoptions = ref([]);
const RejectRemark = ref('');
const isRejectRemarkVisible = computed(() => {
  return selectedRejectReason.value?.id === "OTHERS";
});
const RejectReasonResult = ref('');
const isRejectReasonResultVisible = computed(() => {
  return IssueStatus.value === 'ISSUED-REJECTED (WA)';
});

const SettDetectionDt = ref(0);
const SetFormTypeStatusRange = ref(0);
const DetectionDate = ref('');
const minPastMonth = ref(new Date());
const minPastMonthFormatted = computed(() => {
  return moment(minPastMonth.value).format('YYYY-MM-DD');
});
const todayFormatted = computed(() => {
    return moment().format('YYYY-MM-DD');
});
const minEffectivedate = computed(() => {
    return moment(new Date()).format('YYYY-MM-DD');
});

const istxtDetectionDateEnabled = computed(() => {
  return IssueStatus.value === 'NEW' || (userAction.value === "EDIT" && ['SUBMITED', 'SUBMITED-REJECT', 'SUBMITED-APPEAL'].includes(IssueStatus.value) && isUserStatusAuth.value );
});

const productAuthorize = ref([]);
// const selectedProduct = ref('');
// const Productoptions = ref([]);
const isddlProducEnabled = computed(() => {
  return IssueStatus.value === 'NEW';
});

const selectedStatusOfFinding = ref('');
const StatusOfFindingoptions = ref([]);
const isddlStatusOfFindingEnabled = computed(() => {
    return IssueStatus.value === 'NEW';
});

// const ddlProduc_onChange = async () => {
//     selectedModel.value = "";
//     await getModel();
//     selectedMatType.value = "";
//     selectedMatCode.value = "";
//     MatCodeDesc.value = "";
// };

// const selectedModel = ref('');
// const Modeloptions = ref([]);
const isddlModelEnabled = computed(() => {
    return IssueStatus.value === 'NEW';
});
// const ddlModel_onChange = async () => {
//     selectedMatCode.value = "";
//     MatCodeDesc.value = "";
// };

// const selectedMatType = ref('');
const MatTypeoptions = ref([]);
const isddlMatTypeEnabled = computed(() => {
    return IssueStatus.value === 'NEW';
});
// const ddlMatType_onChange = async () => {
//     selectedMatCode.value = "";
//     MatCodeDesc.value = "";
// };

// const selectedMatCode = ref('');
const MatCodeoptions = ref([]);
// const isddlMatCodeEnabled = computed(() => {
//   return IssueStatus.value === 'NEW';
// });
// const isShowclearMatSelection = computed(() => {
//   return (IssueStatus.value === 'NEW' && selectedMatCode.value);
// });
// const MatCodeDesc  = ref('');

const NcQty = ref(null);
const isNcQtyEnabled = computed(() => {
    return IssueStatus.value === 'NEW' || (userAction.value === "EDIT" && ['SUBMITED', 'SUBMITED-REJECT', 'SUBMITED-APPEAL'].includes(IssueStatus.value) && isUserStatusAuth.value);
});

const SamplingCheck = ref(null);
const istxtSamplingCheckEnabled = computed(() => {
    return IssueStatus.value === 'NEW' || (userAction.value === "EDIT" && ['SUBMITED', 'SUBMITED-REJECT', 'SUBMITED-APPEAL'].includes(IssueStatus.value) && isUserStatusAuth.value);
});

const NcRatio = ref(null);

const DeptAuth = ref([]);
const selectedSuppOrDept = ref('');
const SuppOrDeptoptions = ref([]);
const isddlSuppOrDeptEnabled = computed(() => {
  return ['NEW', 'DRAFT-SUBMIT'].includes(IssueStatus.value) || (['SUBMITED', 'SUBMITED-REJECT', 'SUBMITED-APPEAL', 'RE-SUBMIT-APPEAL'].includes(IssueStatus.value) && isUserStatusAuth.value && ["EDIT","ACKNOWLEDGE"].includes(userAction.value));
});


const selectedVendor = ref('');
const Vendoroptions = ref([]);
const isVendorEnabled = computed(() => {
  return selectedSourceOfSupply.value?.id === 'Vendor' && (['NEW', 'DRAFT-SUBMIT'].includes(IssueStatus.value) || (['SUBMITED', 'SUBMITED-REJECT', 'SUBMITED-APPEAL', 'RE-SUBMIT-APPEAL'].includes(IssueStatus.value) && isUserStatusAuth.value && ["EDIT","ACKNOWLEDGE"].includes(userAction.value))) ;
});

const TotQty = ref(null);
const selectedTtlQtyUOM = ref('');
const TtlQtyUOMoptions = ref([]);
const istxtTotQtyEnb = computed(() => {
    return IssueStatus.value === 'NEW' || (userAction.value === "EDIT" && ['SUBMITED', 'SUBMITED-REJECT', 'SUBMITED-APPEAL'].includes(IssueStatus.value) && isUserStatusAuth.value);
});

const AffectedCavity = ref(null);
const istxtAffectedCavityEnabled = computed(() => {
    return IssueStatus.value === 'NEW' || (userAction.value === "EDIT" && ['SUBMITED', 'SUBMITED-REJECT', 'SUBMITED-APPEAL'].includes(IssueStatus.value) && isUserStatusAuth.value);
});

const selectedNCStatus = ref('New');
const isNCR_QFRStatusREnb = computed(() => {
//   return IssueStatus.value === 'NEW';
  return false;
});

const selectedNCCategory = ref('');
const NCCategoryoptions = ref([]);
const isddlNCCategoryEnb = computed(() => {
  return IssueStatus.value === 'NEW';
});

const NCDescription = ref('');
const istxtNCDescriptionEnb = computed(() => {
    return IssueStatus.value === 'NEW' || (userAction.value === "EDIT" && ['SUBMITED', 'SUBMITED-REJECT', 'SUBMITED-APPEAL'].includes(IssueStatus.value) && isUserStatusAuth.value);
});


const isFlissuerFileInputEnb = computed(() => {
    return IssueStatus.value === 'NEW' || (userAction.value === "EDIT" && ['SUBMITED', 'SUBMITED-REJECT', 'SUBMITED-APPEAL'].includes(IssueStatus.value) && isUserStatusAuth.value);
});
const isFlIssuerNCFileEnb = computed(() => {
    return IssueStatus.value === 'NEW' || (userAction.value === "EDIT" && ['SUBMITED', 'SUBMITED-REJECT', 'SUBMITED-APPEAL'].includes(IssueStatus.value) && isUserStatusAuth.value);
});

const Issuerimages = ref([]);
const IssuerFileNC = ref([]);

const ReceveiverImmediteActimages = ref([]);
const ReceiverFileImmedieteAct = ref([]);

const ReceveiverRootCauseimages = ref([]);
const ReceiverFileRootCause = ref([]);

const ReceveiverCorrectiveActimages = ref([]);
const ReceiverFileCorrectiveAct = ref([]);

const Reviewerimages = ref([]);
const ReviewerFiles = ref([]);

const currentIndex = ref(0);
const activeType = ref(''); // issuer or 'receiverImmedieteAct'
const zoomLevel = ref(1);
const minZoom = 0.5;
const maxZoom = 3;
const zoomFactor = 0.1;

const IssueBy = ref('');
const IssueOn  = ref('');
const IssueerComment  = ref('');
const IssueerCommentEnabled = computed(() => {
    return IssueStatus.value === 'NEW' || (userAction.value === "EDIT" && ['SUBMITED', 'SUBMITED-REJECT', 'SUBMITED-APPEAL'].includes(IssueStatus.value) && isUserStatusAuth.value);
});
const IssueerByText = computed(() => {
    let text = '';
    if (IssueStatus.value === 'VOID') {
        text = t('issueFeedbckRpt.issueBy');
        if(IssueFeedbackdata.value){
            if(IssueFeedbackdata.value.acknowledgeByDate < (IssueFeedbackdata.value.issueUpdatedDate == null ? IssueFeedbackdata.value.issueDate : IssueFeedbackdata.value.issueUpdatedDate) ){
                text = t('issuesubmission.issueVoidBy');
            }
        }
    } 
    else{
        text = t('issueFeedbckRpt.issueBy');
    }
    return text;
});
const IssueerOnText = computed(() => {
    let text = '';
    if (IssueStatus.value === 'VOID') {
        text = t('issuesubmission.issueDate');
        if(IssueFeedbackdata.value){
            if(IssueFeedbackdata.value.acknowledgeByDate < (IssueFeedbackdata.value.issueUpdatedDate == null ? IssueFeedbackdata.value.issueDate : IssueFeedbackdata.value.issueUpdatedDate) ){
                text = t('issuesubmission.issueVoidUpdatedDate');
            }
        }
    } 
    else{
        text = t('issueFeedbckRpt.issueDate');
    }
    return text;
});
const IssueerCommentText = computed(() => {
    let text = '';
    if (IssueStatus.value === 'VOID') {
        text = t('issuesubmission.issueByComment');
        if(IssueFeedbackdata.value){
            if(IssueFeedbackdata.value.acknowledgeByDate < (IssueFeedbackdata.value.issueUpdatedDate == null ? IssueFeedbackdata.value.issueDate : IssueFeedbackdata.value.issueUpdatedDate) ){
                text = t('issuesubmission.issueVoidByComment');
            }
        }
    } 
    else{
        text = t('issueFeedbckRpt.issueByComment');
    }
    return text;
});


const AcknowledgeBy = computed(() => {
    if(IssueFeedbackdata.value){
        if(IssueFeedbackdata.value.acknowledgeBy){
            return IssueFeedbackdata.value.acknowledgeBy+ ' - ' + IssueFeedbackdata.value.acknowledgeByname;
        }
    }
});
const AcknowledgeOn = computed(() => {
    if(IssueFeedbackdata.value){
        if(IssueFeedbackdata.value.acknowledgeBy){
            return moment(IssueFeedbackdata.value.acknowledgeByDate).format('DD-MM-YYYY HH:mm:ss');
        }
    }
});
const AcknowledgeComment  = ref('');
const AcknowledgeCommentEnabled = computed(() => {
  return ['SUBMITED', 'RE-SUBMIT', 'RE-SUBMIT-APPEAL'].includes(IssueStatus.value) && userAction.value === "ACKNOWLEDGE" && isUserStatusAuth.value;
});
const AcknowledgeByText = computed(() => {
    let text = '';
    if (IssueStatus.value === 'VOID') {
        text = t('issuesubmission.acknowledgeBy');
        if(IssueFeedbackdata.value){
            if(IssueFeedbackdata.value.acknowledgeByDate > (IssueFeedbackdata.value.issueUpdatedDate == null ? IssueFeedbackdata.value.issueDate : IssueFeedbackdata.value.issueUpdatedDate) ){
                text = t('issuesubmission.acknowledgeVoidBy');
            }
        }
    } 
    else if (['SUBMITED-REJECT', 'RE-SUBMIT'].includes(IssueStatus.value)) {
        text = t('issuesubmission.acknowledgeRejBy');
    } 
    else{
        text = t('issuesubmission.acknowledgeBy');
    }
    return text;
});
const AcknowledgeOnText = computed(() => {
    let text = '';
    if (IssueStatus.value === 'VOID') {
        text = t('issuesubmission.acknowledgeOn');
        if(IssueFeedbackdata.value){
            if(IssueFeedbackdata.value.acknowledgeByDate > (IssueFeedbackdata.value.issueUpdatedDate == null ? IssueFeedbackdata.value.issueDate : IssueFeedbackdata.value.issueUpdatedDate) ){
                text = t('issuesubmission.acknowledgeVoidOn');
            }
        }
    } 
    else if (['SUBMITED-REJECT', 'RE-SUBMIT'].includes(IssueStatus.value)) {
        text = t('issuesubmission.acknowledgeRejOn');
    } 
    else{
        text = t('issuesubmission.acknowledgeOn');
    }
    return text;
});
const AcknowledgeCommentText = computed(() => {
    let text = '';
    if (IssueStatus.value === 'VOID') {
        text = t('issuesubmission.Comment');
        if(IssueFeedbackdata.value){
            if(IssueFeedbackdata.value.acknowledgeByDate > (IssueFeedbackdata.value.issueUpdatedDate == null ? IssueFeedbackdata.value.issueDate : IssueFeedbackdata.value.issueUpdatedDate) ){
                text = t('issuesubmission.acknowledgeVoidReason');
            }
        }
    } 
    else if (['SUBMITED-REJECT', 'RE-SUBMIT'].includes(IssueStatus.value)) {
        text = t('issuesubmission.rejectReason');
    } 
    else{
        text = t('issuesubmission.Comment');
    }
    return text;
});

const selectedPICIssuerAuthotizeMail = ref('');
const PICIssuerAuthotizeMailoptions = ref([]);
const isPICIssuerAuthotizeMailEnabled = computed(() => {
  return( ['OPEN', 'OPEN-REJECT', 'OPEN-APPEAL'].includes(IssueStatus.value) && userAction.value === "PDA-DECISION") && isUserStatusAuth.value 
});


const selectedFinalApprovalIssueEmail = ref('');
const FinalApprovalIssueEmailoptions = ref([]);
const FinalApprovalIssueEmailEnabled = computed(() => {
  return( ['OPEN', 'OPEN-REJECT', 'OPEN-APPEAL'].includes(IssueStatus.value) && userAction.value === "PDA-DECISION") && isUserStatusAuth.value 
});

const selectedissueuser  = ref('');
const issueuseroptions = ref([]);
const isissueuserEnabled = computed(() => {
  return( ['OPEN', 'OPEN-REJECT', 'OPEN-APPEAL'].includes(IssueStatus.value) && userAction.value === "PDA-DECISION") && isUserStatusAuth.value 
});

const selectedImmediteActCatPDA = ref('');
const ImmediteActCatPDAoptions  = ref([]);
const isImmediteActCatPDAEnabled = computed(() => {
  return( ['OPEN', 'OPEN-REJECT', 'OPEN-APPEAL'].includes(IssueStatus.value) && userAction.value === "PDA-DECISION") && isUserStatusAuth.value 
});

const selectedMailTocc = ref('');
const MailToccoptions = ref([]);
const MailToccEnabled = computed(() => {
  return( ['OPEN', 'OPEN-REJECT', 'OPEN-APPEAL'].includes(IssueStatus.value) && userAction.value === "PDA-DECISION") && isUserStatusAuth.value 
});


const PDADecComment = ref('');
const PDADecionBy = computed(() => {
    if(IssueFeedbackdata.value){
        if(IssueFeedbackdata.value.pdaActionBy){
            return IssueFeedbackdata.value.pdaActionBy+ ' - ' + IssueFeedbackdata.value.pdaActionByName;
        }
    }
});
const PDADecionOn = computed(() => {
    if(IssueFeedbackdata.value){
        if(IssueFeedbackdata.value.pdaActionBy){
            return moment(IssueFeedbackdata.value.acknowledgeByDate).format('DD-MM-YYYY HH:mm:ss');
        }
    }
});
const isPDADecCommentEnabled = computed(() => {
  return( ['OPEN', 'OPEN-REJECT', 'OPEN-APPEAL'].includes(IssueStatus.value) && userAction.value === "PDA-DECISION") && isUserStatusAuth.value 
});


const PDAAprovalComment = ref('');
const PDADecionAckBy = computed(() => {
    if(IssueFeedbackdata.value){
        if(IssueFeedbackdata.value.pdaAprovalBy){
            return IssueFeedbackdata.value.pdaAprovalBy+ ' - ' + IssueFeedbackdata.value.pdaAprovalByName;
        }
    }
});
const PDADecionAckOn = computed(() => {
    if(IssueFeedbackdata.value){
        if(IssueFeedbackdata.value.pdaAprovalBy){
            if(IssueFeedbackdata.value.acknowledgeBy){
                return moment(IssueFeedbackdata.value.pdaAprovalDate).format('DD-MM-YYYY HH:mm:ss');
            }
        }
    }
});
const isPDADecionAckCommentEnabled = computed(() => {
  return (['PDA-DECISION', 'PDA-DECISION-APPEAL'].includes(IssueStatus.value) && userAction.value === "PDA-APPROVAL" && isUserStatusAuth.value);
});
const PDADecionAckText = computed(() => {
    let text = '';
    if (IssueStatus.value === 'OPEN-REJECT') {
        text = t('issuesubmission.rejectBy');
    } 
    else{
        text = t('issuesubmission.acknowledgeBy');
    }
    return text;
});
const PDADecionAckOnText = computed(() => {
    let text = '';
    if (IssueStatus.value === 'OPEN-REJECT') {
        text = t('issuesubmission.rejecton');
    } 
    else{
        text = t('issuesubmission.acknowledgeOn');
    }
    return text;
});
const PDADecionAckComentText = computed(() => {
    let text = '';
    if (IssueStatus.value === 'OPEN-REJECT') {
        text = t('issuesubmission.rejectReason');
    } 
    else{
        text = t('issuesubmission.Comment');
    }
    return text;
});


const SelectedImmedieteActReceiver = ref('');
const ImmedieteActReceiveroptions = ref([]);
const isImmedieteActReceiverEnabled = computed(() => {
    return false;
    //   return (IssueStatus.value === 'ISSUED' || IssueStatus.value === 'ACTION-ISSUED') && userAction.value === "RECEIVER-ACT" && isUserStatusAuth.value;
});
const ImmActRecDetail = ref('');
const istxtImmActRecDetailEnb = computed(() => {
  return ['ISSUED', 'ISSUED-REJECT', 'ISSUED-APPEAL'].includes(IssueStatus.value) && userAction.value === "RECEIVER-ACT" && isUserStatusAuth.value;
});
const CostPC = ref('');
const istxtCostPCEnb = computed(() => {
  return ['ISSUED', 'ISSUED-REJECT', 'ISSUED-APPEAL'].includes(IssueStatus.value) && userAction.value === "RECEIVER-ACT" && isUserStatusAuth.value;
});
const CurencySelected = ref('');
const CurrencyOptions = ref([]);
const isddlCurrencyEnb = computed(() => {
  return ['ISSUED', 'ISSUED-REJECT', 'ISSUED-APPEAL'].includes(IssueStatus.value) && userAction.value === "RECEIVER-ACT" && isUserStatusAuth.value;
});
const ActionResult = ref('');
const istxtActionResultEnb = computed(() => {
  return ['ISSUED', 'ISSUED-REJECT', 'ISSUED-APPEAL'].includes(IssueStatus.value) && userAction.value === "RECEIVER-ACT" && isUserStatusAuth.value;
});

const isFlrecieverImgImmediteActEnabled = computed(() => {
  return ['ISSUED', 'ISSUED-REJECT', 'ISSUED-APPEAL'].includes(IssueStatus.value) && userAction.value === "RECEIVER-ACT" && isUserStatusAuth.value;
});
const isFlrecieverFlImmediteActEnabled = computed(() => {
  return ['ISSUED', 'ISSUED-REJECT', 'ISSUED-APPEAL'].includes(IssueStatus.value) && userAction.value === "RECEIVER-ACT" && isUserStatusAuth.value;
});

const SelectedRootCause = ref('');
const RootCauseoptions = ref([]);
const isddlRootCauseReceiverEnabled = computed(() => {
  return ['ISSUED', 'ISSUED-REJECT', 'ISSUED-APPEAL'].includes(IssueStatus.value) && userAction.value === "RECEIVER-ACT" && isUserStatusAuth.value;
});
const RootCauseDet = ref('');
const istxtRootCauseDetEnb = computed(() => {
  return ['ISSUED', 'ISSUED-REJECT', 'ISSUED-APPEAL'].includes(IssueStatus.value) && userAction.value === "RECEIVER-ACT" && isUserStatusAuth.value;
});
const ProcessGroupSelected = ref('');
const ProcessGrpOptions = ref([]);
const isddlProcessGrpEnb = computed(() => {
  return ['ISSUED', 'ISSUED-REJECT', 'ISSUED-APPEAL'].includes(IssueStatus.value) && userAction.value === "RECEIVER-ACT" && isUserStatusAuth.value;
});
const isFlrecieverImgRootCauseEnabled = computed(() => {
  return ['ISSUED', 'ISSUED-REJECT', 'ISSUED-APPEAL'].includes(IssueStatus.value) && userAction.value === "RECEIVER-ACT" && isUserStatusAuth.value;
});
const isFlrecieverFlRootCauseEnabled = computed(() => {
  return ['ISSUED', 'ISSUED-REJECT', 'ISSUED-APPEAL'].includes(IssueStatus.value) && userAction.value === "RECEIVER-ACT" && isUserStatusAuth.value;
});

const tablerowsPerPage = ref(5);
const tablerowsPerPageOption = ref([5]);
const showentriesChange = async () => {
    tablerowsPerPageOption.value = [tablerowsPerPage];
}
const NumberOfNCWhyReason = ref(1);
const isShowWhysReason = computed(() => {
    let isShow = false; 
    if (isShowSectionC.value === true && userAction.value === "RECEIVER-ACT") {
        isShow = true;
    }
    return isShow;
});

const NcWhyContent = ref([]);
const DataNcTextSentence = ref([]);
const generateNcTextSentence = () => {
    if(NcWhyContent.value && NcWhyContent.value.length >0){
        if(DataNcTextSentence.value.length > 0){
            var texts = '';
            var nctextfilter1 = DataNcTextSentence.value.filter(item => item.isFirstSentence === true);
            var FirstSentence = nctextfilter1[0].textSentence; 

            var nctextfilter2 = DataNcTextSentence.value.filter(item => item.isLastSentence === true);
            var lastSentence = nctextfilter2[0].textSentence;
            var sentenceTaken = [];

            var ncWhycontentFilter = NcWhyContent.value.filter(item => (item.whyDesc == null ? '' :item.whyDesc) !== ''); 
            var filtercount = ncWhycontentFilter.length;
            if(filtercount > 0){
                texts += FirstSentence + " " + (ncWhycontentFilter[0].whyDesc == null ? '' : ncWhycontentFilter[0].whyDesc) ;
                for(var i = 1 ; i < filtercount; i++)
                {
                    var whyd = ncWhycontentFilter[i].whyDesc == null ? '' : ncWhycontentFilter[i].whyDesc;
                    if(i === (filtercount - 1) ){
                        texts += " " + lastSentence + " " + whyd;
                    }
                    else{
                        const filteredSentences = DataNcTextSentence.value.filter(sentence => !sentence.isFirstSentence && !sentence.isLastSentence && !sentenceTaken.includes(sentence.textSentence));
                        const randomSentence = filteredSentences[Math.floor(Math.random() * filteredSentences.length)];
                        sentenceTaken.push(randomSentence.textSentence);

                        texts += " " + randomSentence.textSentence + " " + whyd;
                    }
                }
                if(texts.length > 500){
                    Swal.fire({
                        title: '',
                        text: 'Root Cause Detail Max 500 Char',
                        icon: 'warning',
                        confirmButtonText: 'OK',
                        allowOutsideClick: false 
                    }).then((result) => {
                        if (result.isConfirmed) {
                        }
                    });
                    RootCauseDet.value = '';
                }
                else{
                    RootCauseDet.value = texts;
                }
            }
        }
        else{
            Swal.fire({
                title: '',
                text: 'Data NC Text Sentence Not Available, please contact Administrator',
                icon: 'warning',
                confirmButtonText: 'OK',
                allowOutsideClick: false 
            }).then((result) => {
                if (result.isConfirmed) {
                }
            });
        }
    }
    else{
        Swal.fire({
            title: '',
            text: 'Data Whys Content Not Setup, please contact Administrator',
            icon: 'warning',
            confirmButtonText: 'OK',
            allowOutsideClick: false 
        }).then((result) => {
            if (result.isConfirmed) {
            }
        });
    }
};
const GetDataNcTextSentence = async () => {
    const data = {
        search: "",
        searchADV:"",
        delflag : false
    }
    const result = await store.dispatch('ncts/GetDataNcTextSentence', data);
    if (result != null) {
        DataNcTextSentence.value =result;
    }
};

const CorrectiveAct = ref('');
const isTxtCorrectvActEnb = computed(() => {
  return ['ISSUED', 'ISSUED-REJECT', 'ISSUED-APPEAL'].includes(IssueStatus.value) && userAction.value === "RECEIVER-ACT" && isUserStatusAuth.value;
});
const isFlrecieverImgCorrectiveActEnabled = computed(() => {
  return ['ISSUED', 'ISSUED-REJECT', 'ISSUED-APPEAL'].includes(IssueStatus.value) && userAction.value === "RECEIVER-ACT" && isUserStatusAuth.value;
});
const isFlrecieverFlCorrectiveActEnabled = computed(() => {
  return ['ISSUED', 'ISSUED-REJECT', 'ISSUED-APPEAL'].includes(IssueStatus.value) && userAction.value === "RECEIVER-ACT" && isUserStatusAuth.value;
});

const ActionBy = computed(() => {
    if(IssueFeedbackdata.value){
        if(IssueFeedbackdata.value.receiveActionBy){
            return IssueFeedbackdata.value.receiveActionBy + '-' + IssueFeedbackdata.value.receiveActionByName;
        }
    }
});
const ActionOn = computed(() => {
    if(IssueFeedbackdata.value){
        if(IssueFeedbackdata.value.receiveActionBy){
            return moment(IssueFeedbackdata.value.receiveActionDate).format('YYYY-MM-DD HH:mm:ss');
        }
    }
});
const ActionComment  = ref('');
const EffectiveDate  = ref('');
const isActionCommentEnabled = computed(() => {
    return ['ISSUED', 'ISSUED-REJECT', 'ISSUED-APPEAL'].includes(IssueStatus.value) && userAction.value === "RECEIVER-ACT" && isUserStatusAuth.value;
});
const istxtEffectiveDateEnb = computed(() => {
    return ['ISSUED', 'ISSUED-REJECT', 'ISSUED-APPEAL'].includes(IssueStatus.value) && userAction.value === "RECEIVER-ACT" && isUserStatusAuth.value;
});
const ActionByText = computed(() => {
    let text = '';
    if (IssueStatus.value === 'OPEN-RECEIVER-REJECT') {
        text = t('issuesubmission.actionRejBy');
    }
    else{
        text = t('issuesubmission.actionBy');
    }
    return text;
});
const ActionOnText = computed(() => {
    let text = '';
    if (IssueStatus.value === 'OPEN-RECEIVER-REJECT') {
        text = t('issuesubmission.actionRejOn');
    } 
    else{
        text = t('issuesubmission.actionOn');
    }
    return text;
});
const ActionComentText = computed(() => {
    let text = '';
    if (IssueStatus.value === 'OPEN-RECEIVER-REJECT') {
        text = t('issuesubmission.rejectReason');
    } 
    else{
        text = t('issuesubmission.Comment');
    }
    return text;
});


const ActionApprByText = computed(() => {
    let text = '';
    if (IssueStatus.value === 'ISSUE-REJECT') {
        text = t('issuesubmission.actionApprToRejBy');
    }
    else{
        text = t('issuesubmission.actionApprovedBy');
    }
    return text;
});
const ActionApprOnText = computed(() => {
    let text = '';
    if (IssueStatus.value === 'ISSUE-REJECT') {
        text = t('issuesubmission.actionApprToRejOn');
    } 
    else{
        text = t('issuesubmission.actionApprovedOn');
    }
    return text;
});
const ActionApprComentText = computed(() => {
    let text = '';
    if (IssueStatus.value === 'ISSUE-REJECT') {
        text = t('issuesubmission.rejectReason');
    } 
    else{
        text = t('issuesubmission.Comment');
    }
    return text;
});
const ActionApprBy = computed(() => {
    if(IssueFeedbackdata.value){
        if(IssueFeedbackdata.value.receiveAprovalBy){
            return IssueFeedbackdata.value.receiveAprovalBy + '-' + IssueFeedbackdata.value.receiveAprovalByName;
        }
    }
});
const ActionApprOn = computed(() => {
    if(IssueFeedbackdata.value){
        if(IssueFeedbackdata.value.receiveAprovalBy){
            return moment(IssueFeedbackdata.value.receiveAprovalDate).format('DD-MM-YYYY HH:mm:ss');
        }
    }
});
const ActionApprComment  = ref('');
const isActionApprCommentEnabled = computed(() => {
  return (IssueStatus.value === 'ACTION-ISSUED' && userAction.value === "RECEIVER-APPROVAL" && isUserStatusAuth.value);
});

const ReviewDateRange = ref(0);
const ReviewDate = computed(() => {
    if(IssueFeedbackdata.value){
        if(IssueFeedbackdata.value.reviewBy){
            const revdate = new Date(IssueFeedbackdata.value.reviewDate);
            return moment(revdate).format('DD-MM-YYYY');
        }
        else{
            if(IssueFeedbackdata.value.effectivedate){
                const effectiveDate = moment(IssueFeedbackdata.value.effectivedate, 'YYYY-MM-DD'); // Adjust the format as per your data format
                const newDate = effectiveDate.clone().add(ReviewDateRange.value, 'months');
                return newDate.format('DD-MM-YYYY');
            }else {
                const today = moment(); 
                const newDate = today.clone().add(ReviewDateRange.value, 'months');
                return newDate.format('DD-MM-YYYY');
            }
        }
    }
});

const PDAReviewComment  = ref('');
const PDAReviewCommentPlaceHolder = computed(() => {
    let text = '';
    if (IssueStatus.value === 'ANALYZE' && userAction.value === 'PDA-REVIEW') {
        if(IssueFeedbackdata.value){
            if(IssueFeedbackdata.value.pdaReviewComment){
                text = t('issuesubmission.rejectDueOn') + IssueFeedbackdata.value.pdaReviewComment; 
            }
        }
    } 
    else{
        text = t('issuesubmission.maxInputComment');
    }
    return text;
});

const PDAReviewComentText = computed(() => {
    let text = '';
    if (IssueStatus.value === 'VOID') {
        text = t('issuesubmission.reviewReviewVoidReason');
    } 
    else if (IssueStatus.value === 'NOT EFFECTIVE') {
        text = t('issuesubmission.reviewReviewRejectReason');
    } 
    else if (
        (IssueStatus.value === 'ACTION-ISSUED' && PDAReviewBy.value) 
        || (IssueStatus.value === 'ISSUED-REJECT') 
        || (IssueStatus.value === 'ANALYZE' && userAction.value === "PREVIEW" && PDAReviewBy.value) ) {
        text = t('issuesubmission.reviewReviewRejectReason');
    }
    else{
        text = t('issuesubmission.reviewComent');
    }
    return text;
});
const PDAReviewByText = computed(() => {
    let text = '';
    if (IssueStatus.value === 'VOID') {
        text = t('issuesubmission.reviewVoidBy');
    } 
    else if (IssueStatus.value === 'NOT EFFECTIVE') {
        text = t('issuesubmission.reviewRejectBy');
    } 
    else if (IssueStatus.value === 'REVIEW') {
        text = t('issuesubmission.ApproveBy');
    } 
    else{
        text = t('issuesubmission.reviewBy');
    }
    return text;
});
const PDAReviewOnText = computed(() => {
    let text = '';
    if (IssueStatus.value === 'VOID') {
        text = t('issuesubmission.reviewVoidDate');
    } 
    else if (IssueStatus.value === 'NOT EFFECTIVE') {
        text = t('issuesubmission.reviewRejectDate');
    } 
    else if (
        (IssueStatus.value === 'ACTION-ISSUED' && PDAReviewBy.value) 
        || (IssueStatus.value === 'ISSUED-REJECT') 
        || (IssueStatus.value === 'ANALYZE' && userAction.value === "PREVIEW" && PDAReviewBy.value) ) {
        text = t('issuesubmission.reviewRejectDate');
    }
    else if (IssueStatus.value === 'REVIEW') {
        text = t('issuesubmission.approveDate');
    } 
    else{
        text = t('issuesubmission.reviewSubmitDate');
    }
    return text;
});
const PDAReviewBy = computed(() => {
    if(IssueFeedbackdata.value){
        if(IssueFeedbackdata.value.pdaReviewBy){
            return IssueFeedbackdata.value.pdaReviewBy + '-' + IssueFeedbackdata.value.pdaReviewByName;
        }
    }
});
const PDAReviewOn = computed(() => {
    if(IssueFeedbackdata.value){
        if(IssueFeedbackdata.value.pdaReviewBy){
            return moment(IssueFeedbackdata.value.pdaReviewDate).format('DD-MM-YYYY HH:mm:ss');
        }
    }
});
const isPDAReviewCommentEnabled = computed(() => {
  return isUserStatusAuth.value && IssueStatus.value === 'ANALYZE' && userAction.value === 'PDA-REVIEW';
});

const ReviewBy = computed(() => {
    if(IssueFeedbackdata.value){
        if(IssueFeedbackdata.value.reviewBy){
            return IssueFeedbackdata.value.reviewBy + '-' + IssueFeedbackdata.value.reviewByName;
        }
    }
});
const ReviewOn = computed(() => {
    if(IssueFeedbackdata.value){
        if(IssueFeedbackdata.value.reviewBy){
            return moment(IssueFeedbackdata.value.reviewSubmitDate).format('DD-MM-YYYY HH:mm:ss');
        }
    }
});
const ReviewComment = ref('');
const isReviewCommentEnabled = computed(() => {
  return isUserStatusAuth.value && IssueStatus.value === 'REVIEW';
});

const ReviewMethod = ref('');
const isReviewMethodEnabled = computed(() => {
  return IssueStatus.value === 'REVIEW' && userAction.value ==="REVIEWER-ACTION" && isUserStatusAuth;
});
const isFlImgReviewEnabled = computed(() => {
  return IssueStatus.value === 'REVIEW' && isUserStatusAuth.value;
});
const isFlReviewFileEnabled = computed(() => {
  return IssueStatus.value === 'REVIEW' && isUserStatusAuth.value;
});
const ReviewByText = computed(() => {
    let text = '';
    if (IssueStatus.value === 'VOID') {
        text = t('issuesubmission.reviewVoidBy');
    } 
    else if (IssueStatus.value === 'NOT EFFECTIVE') {
        text = t('issuesubmission.reviewRejectBy');
    } 
    else{
        text = t('issuesubmission.issuerReviewBy');'Review By';
    }
    return text;
});
const ReviewOnText = computed(() => {
    let text = '';
    if (IssueStatus.value === 'VOID') {
        text = t('issuesubmission.reviewVoidDate');
    } 
    else if (IssueStatus.value === 'NOT EFFECTIVE') {
        text = t('issuesubmission.reviewRejectDate');
    } 
    else{
        text = t('issuesubmission.issuerReviewDate');
    }
    return text;
});
const ReviewComentText = computed(() => {
    let text = '';
    if (IssueStatus.value === 'VOID') {
        text = t('issuesubmission.reviewReviewVoidReason');
    } 
    else if (IssueStatus.value === 'NOT EFFECTIVE') {
        text = t('issuesubmission.reviewReviewRejectReason');
    } 
    else{
        text = t('issuesubmission.reviewComent');
    }
    return text;
});

const currentImage = computed(() => {
  if (activeType.value === 'issuer') {
    return Issuerimages.value[currentIndex.value];
  } else if (activeType.value === 'receiverImmedieteAct') {
    return ReceveiverImmediteActimages.value[currentIndex.value];
  }
  else if (activeType.value === 'receiverRootCause') {
    return ReceveiverRootCauseimages.value[currentIndex.value];
  }
  else if (activeType.value === 'receiverCorrectiveAct') {
    return ReceveiverCorrectiveActimages.value[currentIndex.value];
  }
  else if (activeType.value === 'Reviewer') {
    return Reviewerimages.value[currentIndex.value];
  }
});

const isFormTypeSelected = computed(() => {
    return FormType.value || (!FormType.value && isddlFormTypeEnb.value === false)
});
const isDetectionDateSelected = computed(() => {
    return DetectionDate.value || (!DetectionDate.value && istxtDetectionDateEnabled.value === false)
});
const isProductSelected = computed(() => {
    return selectedProduct.value || (!selectedProduct.value && isddlProducEnabled.value === false)
});
const isModelSelected = computed(() => {
    return true;
    // return selectedModel.value || (!selectedModel.value && isddlModelEnabled.value === false)
});
const isStatusOfFindingSelected = computed(() => {
    return selectedStatusOfFinding.value || (!selectedStatusOfFinding.value && isddlStatusOfFindingEnabled.value === false)
});
const isMatTypeSelected = computed(() => {
    return selectedMatType.value || (!selectedMatType.value && isddlMatTypeEnabled.value === false)
});
const isMatCodeSelected = computed(() => {
    return selectedMatCode.value || (!selectedMatCode.value && isddlMatCodeEnabled.value === false)
});
const isSuppOrDeptSelected = computed(() => {

    return selectedSuppOrDept.value || (!selectedSuppOrDept.value && isddlSuppOrDeptEnabled.value === false)
});
//const isVendorSelected = computed(() => {
//  return selectedSuppOrDept.value?.id !== 'VEND' 
//  || (isSuppOrDeptSelected.value && selectedSuppOrDept.value?.id === 'VEND' && selectedVendor.value)
//});
const isIssueUserSelected = computed(() => {
    if (!selectedSuppOrDept.value) return true;
    // return selectedissueuser.value || (!selectedissueuser.value && isddlIssueUserEnb.value === false)
    return selectedSuppOrDept.value?.id === 'VEND' 
  || !(isSuppOrDeptSelected.value && selectedSuppOrDept.value?.id !== 'VEND' && (!selectedissueuser.value || selectedissueuser.value.length === 0))
});
// const isPICIssuerAuthotizeMailSelected = computed(() => {
//     return selectedSuppOrDept.value || (!selectedSuppOrDept.value && isddlSuppOrDeptEnabled.value === false)
// });
// const isFinalApprovalIssueEmailSelected = computed(() => {
//     return selectedSuppOrDept.value || (!selectedSuppOrDept.value && isddlSuppOrDeptEnabled.value === false)
// });
const isTotQtySelected = computed(() => {
    return (TotQty.value && selectedTtlQtyUOM.value) || ((!TotQty.value || !selectedTtlQtyUOM.value) && istxtTotQtyEnb.value === false)
});
const isNCCategorySelected = computed(() => {
    return selectedNCCategory.value || (!selectedNCCategory.value && isddlNCCategoryEnb.value === false)
} );
const isHaveIssuerFileNCSelected = computed(() => {
  return (IssuerFileNC.value.length > 0 || Issuerimages.value.length > 0) 
  || ((IssuerFileNC.value.length === 0 || Issuerimages.value.length === 0) && isFlissuerFileInputEnb.value === false)
});

const isImmediteActCatPDASelected = computed(() => {
    return selectedImmediteActCatPDA.value || (!selectedImmediteActCatPDA.value && isImmediteActCatPDAEnabled.value === false)
} );

const isPICIssuerAuthotizeMailSelected = computed(() => {
    return !(isddlPICIssuerAuthotizeMailEnb.value && (!selectedPICIssuerAuthotizeMail.value || selectedPICIssuerAuthotizeMail.value.length === 0))
} );

const isFinalApprovalIssueEmailSelected = computed(() => {

  return !(isddlFinalApprovalIssueEmailEnb.value && (!selectedFinalApprovalIssueEmail.value || selectedFinalApprovalIssueEmail.value.length === 0));
    // return selectedFinalApprovalIssueEmail.value || (!selectedFinalApprovalIssueEmail.value && isddlFinalApprovalIssueEmailEnb.value === false)
} );

const isMailToccSelected = computed(() => {
return !(isddlMailToccEnb.value && (!selectedMailTocc.value || selectedMailTocc.value.length === 0));
  // return selectedFinalApprovalIssueEmail.value || (!selectedFinalApprovalIssueEmail.value && isddlFinalApprovalIssueEmailEnb.value === false)
} );

const isHaveImmActRecDetail = computed(() => {
    return ImmActRecDetail.value || (!ImmActRecDetail.value && isImmedieteActReceiverEnabled.value === false)
} );
const isHaveCostPerPc = computed(() => {
    return true;
    //return (CostPC.value && CurencySelected.value) || ((!CostPC.value || !CurencySelected.value?.id) && istxtCostPCEnb.value === false)
});
const isHaveActionResult = computed(() => {
    return true;
    //return ActionResult.value || (!ActionResult.value && istxtActionResultEnb.value === false)
});
const isHaveImmActAtch = computed(() => {
    return (ReceveiverImmediteActimages.value.length > 0 || ReceiverFileImmedieteAct.value.length > 0) 
    || ((ReceveiverImmediteActimages.value.length === 0 || ReceiverFileImmedieteAct.value.length === 0) && (isFlrecieverImgImmediteActEnabled.value === false || isFlrecieverFlImmediteActEnabled.value === false))
});
const isRootCauseSelected = computed(() => {
    return SelectedRootCause.value || (!SelectedRootCause.value && isddlRootCauseReceiverEnabled.value === false)
} );
const isHaveRootCauseDet = computed(() => RootCauseDet.value || (!RootCauseDet.value && istxtRootCauseDetEnb.value === false) );
const isProcessGroupSelected = computed(() => ProcessGroupSelected.value?.id || (!ProcessGroupSelected.value?.id && isddlProcessGrpEnb.value === false) );
const isHaveRootCauseAtch = computed(() => {
    return (ReceveiverRootCauseimages.value.length > 0 || ReceiverFileRootCause.value.length > 0) 
    || ((ReceveiverRootCauseimages.value.length === 0 || ReceiverFileRootCause.value.length === 0) && (isFlrecieverImgRootCauseEnabled.value === false || isFlrecieverFlRootCauseEnabled.value === false))
});
const isHaveCorrectiveAct = computed(() => CorrectiveAct.value || (!CorrectiveAct.value && isTxtCorrectvActEnb.value === false));
const isHaveCorrectiveActAtch = computed(() => {
    return (ReceveiverCorrectiveActimages.value.length > 0 || ReceiverFileCorrectiveAct.value.length > 0) 
    || ((ReceveiverCorrectiveActimages.value.length == 0 || ReceiverFileCorrectiveAct.value.length == 0) && (isFlrecieverImgCorrectiveActEnabled.value === false || isFlrecieverFlCorrectiveActEnabled.value === false))
});
const isEffectiveDateSelected = computed(() => EffectiveDate.value || (!EffectiveDate.value && istxtEffectiveDateEnb.value === false) );

const isHaveReviewDate = computed(() => ReviewDate.value );
const isHaveReviewMethod = computed(() => {return ReviewMethod.value || (!ReviewMethod.value && isReviewMethodEnabled.value === false) });
const isHaveReviewAtch = computed(() => {
    return (Reviewerimages.value.length > 0 || ReviewerFiles.value.length > 0) 
    || ( (Reviewerimages.value.length == 0 || ReviewerFiles.value.length == 0) && (isFlImgReviewEnabled.value === false || isFlReviewFileEnabled.value === false))
});

const isHaveRejectReason = computed(() => selectedRejectReason.value);
const isHaveRejectRemark = computed(() => RejectRemark.value);

const buttonTextSaveAsDraft = computed(() => {
    let text = 'Save As Draft';
    return text;
});

const buttonText = computed(() => {
    let text = '';
    if (['DRAFT-SUBMIT','NEW'].includes(userAction.value)) {
        text = 'Submit';
    } 
    else if (userAction.value === 'EDIT' && ['SUBMITED', 'SUBMITED-REJECT', 'SUBMITED-APPEAL'].includes(IssueStatus.value)) {
        text = 'Update';
    }
    else if (userAction.value === 'ACKNOWLEDGE' && ['SUBMITED', 'RE-SUBMIT', 'RE-SUBMIT-APPEAL'].includes(IssueStatus.value)) {
        text = 'Approve';
    } else if (userAction.value === 'PDA-DECISION' && IssueStatus.value === 'OPEN') {
        text = 'Submit';
    } else if (userAction.value === 'PDA-DECISION' && ['OPEN-REJECT', 'OPEN-APPEAL'].includes(IssueStatus.value)) {
        text = 'Update';
    }else if (userAction.value === 'PDA-APPROVAL' && ['PDA-DECISION', 'PDA-DECISION-APPEAL'].includes(IssueStatus.value)) {
        text = 'Approve';
    }else if (userAction.value === 'RECEIVER-ACT' && IssueStatus.value === 'ISSUED') {
        text = 'Submit';
    }else if (userAction.value === 'RECEIVER-ACT' && ['ISSUED-REJECT', 'ISSUED-APPEAL'].includes(IssueStatus.value)) {
        text = 'Update';
    }else if (userAction.value === 'RECEIVER-APPROVAL' && IssueStatus.value === 'ACTION-ISSUED') {
        text = 'Approve';
    }
    else if (userAction.value === 'PDA-REVIEW' && IssueStatus.value === 'ANALYZE') {
        text = 'Approve';
    }else if (userAction.value === 'REVIEWER-ACTION' && IssueStatus.value === 'REVIEW') {
        text = 'Approve';
    }else {
        text = 'Unknown Status';
    }
    
    return text;
});

const RejectOrVoid  = ref('');
const ModalRejTitle = computed(() => {
    let text = '';
    if (RejectOrVoid.value === 'REJECT') {
        text = 'Reject Reason';
    } 
    else if (RejectOrVoid.value === 'APPEAL') {
        text = 'Appeal Reason';
    } 
    else {
        text = 'Void Reason';
    }
    return text;
});

const isFileDuplicate = (file, existingFiles) => {
  return existingFiles.some(existingFile => 
    existingFile.fileName === file.fileName
  );
};
const handleFileNCChange = (type, event) => {
  const files = event.target.files;
  if (files) {
    const newFiles = Array.from(files).map(file => {
      const fileName = file.name;
      const fileExtension = fileName.split('.').pop(); // Extract file extension
      return {
        file,
        fileName,
        fileExtension, // Add file extension here
      };
    });

    // Determine the existing files based on the type
    let existingFiles;
    switch (type) {
        case 'issuer': existingFiles = IssuerFileNC.value;
        break;
        case 'receiverImmedieteAct': existingFiles = ReceiverFileImmedieteAct.value;
        break;
        case 'receiverRootCause': existingFiles = ReceiverFileRootCause.value;
        break;
        case 'receiverCorrectiveAct': existingFiles = ReceiverFileCorrectiveAct.value;
        break;
        case 'Reviewer': existingFiles = ReviewerFiles.value;
        break;
        default: existingFiles = null; // or handle other types if needed
        break;
    }

    // Separate duplicates and non-duplicates
    const duplicates = [];
    const nonDuplicates = [];
    const invalidfile = [];

    newFiles.forEach(newFile => {
      if (isFileDuplicate(newFile, existingFiles)) {
        duplicates.push(newFile.fileName);
      } else {
        if(FileAtchExtension.value.includes(newFile.fileExtension)){
            nonDuplicates.push(newFile);
        }
        else{
            invalidfile.push(newFile.fileName);
        }
      }
    });

    if (duplicates.length > 0) {
      const duplicateMessage = `Duplicate files: ${duplicates.join(', ')}`;
      toast.warning(duplicateMessage);
    }

    if (invalidfile.length > 0) {
      const msg = `Invalid files Extension: ${invalidfile.join(', ')} please select File with extension ${FileAtchExtension.value.join(', ')} only` ;
      toast.warning(msg);
    }

    // Update the appropriate list with non-duplicate files
    let fileInputId = ''
    let FileArray;
    if (type === 'issuer') {
      IssuerFileNC.value.push(...nonDuplicates);
      fileInputId = 'FlIssuerNCFile';
      FileArray = IssuerFileNC.value;
    } else if (type === 'receiverImmedieteAct') {
        ReceiverFileImmedieteAct.value.push(...nonDuplicates);
        fileInputId = 'FlrecieverFlImmediteAct';
        FileArray = ReceiverFileImmedieteAct.value;
    }
    else if (type === 'receiverRootCause') {
        ReceiverFileRootCause.value.push(...nonDuplicates);
        fileInputId = 'FlrecieverFlRootCause';
        FileArray = ReceiverFileRootCause.value;
    }
    else if (type === 'receiverCorrectiveAct') {
        ReceiverFileCorrectiveAct.value.push(...nonDuplicates);
        fileInputId = 'FlrecieverFlCorrectiveAct';
        FileArray = ReceiverFileCorrectiveAct.value;
    }
    else if (type === 'Reviewer') {
        ReviewerFiles.value.push(...nonDuplicates);
        fileInputId = 'FlReviewFile';
        FileArray = ReviewerFiles.value;
    }

    const InputFile = document.getElementById(fileInputId);
    if (InputFile) {
        let dataTransfer = new DataTransfer();
        FileArray.forEach(fl => dataTransfer.items.add(fl.file));
        InputFile.files = dataTransfer.files;
    }
  }
};
const handleFilePctrChange = (type, event) => {
  const files = event.target.files;
  if (files) {
    const newImages = Array.from(files).map(file => {
      const fileName = file.name;
      const fileExtension = fileName.split('.').pop();
      return {
        file,
        previewUrl: URL.createObjectURL(file),
        fileName,
        fileExtension, 
      };
    });

    let existingFiles;
    switch (type) {
        case 'issuer': existingFiles = Issuerimages.value;
        break;
        case 'receiverImmedieteAct': existingFiles = ReceveiverImmediteActimages.value;
        break;
        case 'receiverRootCause': existingFiles = ReceveiverRootCauseimages.value;
        break;
        case 'receiverCorrectiveAct': existingFiles = ReceveiverCorrectiveActimages.value;
        break;
        case 'Reviewer': existingFiles = Reviewerimages.value;
        break;
        default: existingFiles = null; // or handle other types if needed
        break;
    }
    
    const duplicates = [];
    const nonDuplicates = [];
    const invalidfile = [];
    
    newImages.forEach(newImage => {
      if (isFileDuplicate(newImage, existingFiles)) {
        duplicates.push(newImage.fileName);
      } else {
        if(ImgAtchExtension.value.includes(newImage.fileExtension)){
            nonDuplicates.push(newImage);
        }
        else{
            invalidfile.push(newImage.fileName);
        }
      }
    });

    if (duplicates.length > 0) {
      const duplicateMessage = `Duplicate files: ${duplicates.join(', ')}`;
      toast.warning(duplicateMessage);
    }

    if (invalidfile.length > 0) {
      const msg = `Invalid files Extension: ${invalidfile.join(', ')} please select File with extension ${ImgAtchExtension.value.join(', ')} only` ;
      toast.warning(msg);
    }

    let fileInputId = ''
    let imagesArray;
    if (type === 'issuer') {
      Issuerimages.value.push(...nonDuplicates);
      fileInputId = 'FlissuerFileInput';
      imagesArray = Issuerimages.value;
    } else if (type === 'receiverImmedieteAct') {
        ReceveiverImmediteActimages.value.push(...nonDuplicates);
        fileInputId = 'FlrecieverImgImmediteAct';
        imagesArray = ReceveiverImmediteActimages.value;
    } else if (type === 'receiverRootCause') {
        ReceveiverRootCauseimages.value.push(...nonDuplicates);
        fileInputId = 'FlrecieverImgRootCause';
        imagesArray = ReceveiverRootCauseimages.value;
    } else if (type === 'receiverCorrectiveAct') {
        ReceveiverCorrectiveActimages.value.push(...nonDuplicates);
        fileInputId = 'FlrecieverImgCorrectiveAct';
        imagesArray = ReceveiverCorrectiveActimages.value;
    } else if (type === 'Reviewer') {
        Reviewerimages.value.push(...nonDuplicates);
        fileInputId = 'FlImgReview';
        imagesArray = Reviewerimages.value;
    }

    const fileInputImg = document.getElementById(fileInputId);
    if (fileInputImg) {
        let dataTransfer = new DataTransfer();
        imagesArray.forEach(image => dataTransfer.items.add(image.file));
        fileInputImg.files = dataTransfer.files;
    }
  }
};
const removeImage = (type, index) => {
    let imagesArray;
    let fileInputId;

    if (type === 'issuer') {
        imagesArray = Issuerimages.value;
        fileInputId = 'FlissuerFileInput';
    } else if (type === 'receiverImmedieteAct') {
        imagesArray = ReceveiverImmediteActimages.value;
        fileInputId = 'FlrecieverImgImmediteAct';
    } else if (type === 'receiverRootCause') {
        imagesArray = ReceveiverRootCauseimages.value;
        fileInputId = 'FlrecieverImgRootCause';
    } else if (type === 'receiverCorrectiveAct') {
        imagesArray = ReceveiverCorrectiveActimages.value;
        fileInputId = 'FlrecieverImgCorrectiveAct';
    } else if (type === 'Reviewer') {
        imagesArray = Reviewerimages.value;
        fileInputId = 'FlImgReview';
    }

    if (imagesArray && imagesArray[index]) {
        URL.revokeObjectURL(imagesArray[index].previewUrl); // Free up memory
        imagesArray.splice(index, 1);
        // Update the file input
        const fileInput = document.getElementById(fileInputId);
        if (fileInput) {
            let dataTransfer = new DataTransfer();
            imagesArray.forEach(image => dataTransfer.items.add(image.file));
            fileInput.files = dataTransfer.files;
        }
    }
};
const removeFile = (type, index) => {
    let imagesArray;
    let fileInputId;

    if (type === 'issuer') {
        imagesArray = IssuerFileNC.value;
        fileInputId = 'FlIssuerNCFile';
    } else if (type === 'receiverImmedieteAct') {
        imagesArray = ReceiverFileImmedieteAct.value;
        fileInputId = 'FlrecieverFlImmediteAct';
    }else if (type === 'receiverRootCause') {
        imagesArray = ReceiverFileRootCause.value;
        fileInputId = 'FlrecieverFlRootCause';
    } else if (type === 'receiverCorrectiveAct') {
        imagesArray = ReceiverFileCorrectiveAct.value;
        fileInputId = 'FlrecieverFlCorrectiveAct';
    } else if (type === 'Reviewer') {
        imagesArray = ReviewerFiles.value;
        fileInputId = 'FlReviewFile';
    }

    if (imagesArray && imagesArray[index]) {
        URL.revokeObjectURL(imagesArray[index].previewUrl); // Free up memory
        imagesArray.splice(index, 1);

        // Update the file input
        const fileInput = document.getElementById(fileInputId);
        if (fileInput) {
            let dataTransfer = new DataTransfer();
            imagesArray.forEach(image => dataTransfer.items.add(image.file));
            fileInput.files = dataTransfer.files;
        }
    }
};
const openModalpicture = (index, type) => {
    activeType.value = type; // Set the active type
    currentIndex.value = index;
    const modal = new bootstrap.Modal(document.getElementById('imageModal'));
    modal.show();
};
const handleZoom = (event) => {
  event.preventDefault();
  if (event.deltaY < 0) {
    zoomLevel.value = Math.min(maxZoom, zoomLevel.value + zoomFactor);
  } else {
    zoomLevel.value = Math.max(minZoom, zoomLevel.value - zoomFactor);
  }
};
const prevImage = (type) => {
    let imagesArray;

    if (type === 'issuer') {
        imagesArray = Issuerimages.value;
    } else if (type === 'receiverImmedieteAct') {
        imagesArray = ReceveiverImmediteActimages.value;
    }
    else if (type === 'receiverRootCause') {
        imagesArray = ReceveiverRootCauseimages.value;
    }
    else if (type === 'receiverRootCause') {
        imagesArray = ReceveiverRootCauseimages.value;
    }
    else if (type === 'receiverCorrectiveAct') {
        imagesArray = ReceveiverCorrectiveActimages.value;
    }
    else if (type === 'Reviewer') {
        imagesArray = Reviewerimages.value;
    }

    if (imagesArray && imagesArray.length > 0) {
        currentIndex.value = (currentIndex.value - 1 + imagesArray.length) % imagesArray.length;
    }
};
const nextImage = (type) => {
    let imagesArray;

    if (type === 'issuer') {
        imagesArray = Issuerimages.value;
    } else if (type === 'receiverImmedieteAct') {
        imagesArray = ReceveiverImmediteActimages.value;
    } else if (type === 'receiverRootCause') {
        imagesArray = ReceveiverRootCauseimages.value;
    } else if (type === 'receiverCorrectiveAct') {
        imagesArray = ReceveiverRootCauseimages.value;
    } else if (type === 'Reviewer') {
        imagesArray = Reviewerimages.value;
    }

    if (imagesArray && imagesArray.length > 0) {
        currentIndex.value = (currentIndex.value + 1) % imagesArray.length;
    }
};
const handleKeydown = (event) => {
  if (event.key === 'ArrowLeft') {
    prevImage(activeType.value); // Pass activeType as a parameter
  } else if (event.key === 'ArrowRight') {
    nextImage(activeType.value); // Pass activeType as a parameter
  }
};

const getUserStatusAuthorize = async () => {
    if(store.getters['auth/getUserPlant']){
        const data = {
            plant: store.getters['auth/getUserPlant'],
            Userid: store.getters['auth/getUserId']
        }

        return await store.dispatch('dnf/getUserStatusAuthorize', data);   
    }
}

const getReason = async (reasontype) => {
    const data = {
        plant: store.getters['auth/getUserPlant'],
        reasontype: reasontype
    }

    return await store.dispatch('dnf/getReason', data);
}

const getGlobalsetting = async (settingid) => {
    const data = {
        plant: store.getters['auth/getUserPlant'],
        settingID: settingid,
        system: "CAR",
    }

    return await store.dispatch('common/GetGlobalsetting', data);
    
}

const getFormType = async () => {
    FormTypeoptions.value = [
    { id: 'NCR', text: 'NCR' },
    { id: 'QFR', text: 'QFR' },
    { id: 'SSN', text: 'SSN' },
    { id: 'Warranty', text: 'Warranty' },
    { id: 'Audits', text: 'Audits' },
    { id: '5S', text: '5S' },
    { id: 'Safety', text: 'Safety' },
    { id: 'IFMS', text: 'IFMS' },
    { id: 'General', text: 'General' }
    ];
}

const getProduct = async () => {
    const data = {
        plant: store.getters['auth/getUserPlant'],
        Userid: store.getters['auth/getUserId']
    }

    const result = await store.dispatch('dnf/GetProduct', data);
    if(result != null){
        Productoptions.value = result.map((item, index) => ({
            id: item.product, 
            text: item.product
        }));
        productAuthorize.value = result.map((item) => item.product);
    }
}

const getModel = async () => {
    const productauthrz = Productoptions.value.map(item => item.id);
    const data = {
        plant: store.getters['auth/getUserPlant'],
        product: selectedProduct.value?.id,
        productAuthList : productauthrz
    }

    const result = await store.dispatch('dnf/GetMatGrp', data);
    if(result != null){
        Modeloptions.value = result.map((item, index) => ({
            id: item.matgrp, 
            text: item.matgrp
        }));
    }
}

const getMatType = async () => {
    const data = {
        plant: store.getters['auth/getUserPlant']
    }

    const result = await store.dispatch('dnf/GetMatType', data);
    if(result != null){
        MatTypeoptions.value = result.map((item, index) => ({
            id: item.materialType, 
            text: (item.materialType + ' - ' + item.mesDesc),
        }));
    }
}

// const searchTermMatcode = ref('');
// const clearMatSelection = () => {
//   selectedMatCode.value = ''; 
//   MatCodeDesc.value = ''; 
// };
// const onSearchMatChange = debounce(async (searchText) => {
//     searchTermMatcode.value = searchText;
//     if (searchTermMatcode.value.length < 3) {
//         MatCodeoptions.value = []; // Clear options if less than 3 chars
//     } else {
//         await GetMaterial();
//     }
// }, 500);
// Helper: derive the product authorization list from the dynamic Product
// field's ExecutedQueryResult. Falls back to the (legacy) Productoptions ref
// so the API still works even if the dynamic field hasn't been configured.
const getProductAuthList = () => {
    if (Productoptions.value && Productoptions.value.length > 0) {
        return Productoptions.value.map(item => item.id);
    }
    const productField = (sortedAndFilteredDynamicFormData.value || [])
        .find(f => f.FieldNameForModel === 'Product');
    if (productField && Array.isArray(productField.ExecutedQueryResult)) {
        // Each row may expose the product code under `product`, `id`, or `label`.
        const seen = new Set();
        const list = [];
        productField.ExecutedQueryResult.forEach(row => {
            const code = row.product || row.id || row.label;
            if (code && !seen.has(code)) {
                seen.add(code);
                list.push({ id: code, text: code });
            }
        });
        // Cache into Productoptions so subsequent calls skip the recompute.
        Productoptions.value = list;
        return list.map(item => item.id);
    }
    return [];
};

const GetMaterial = async () => {
    const productauthrz = getProductAuthList();
    const data = {
        plant: store.getters['auth/getUserPlant'],
        product: selectedProduct.value?.id,
        productAuthList : productauthrz,
        matgroup: selectedModel.value?.id,
        mattype: selectedMatType.value?.id,
        searchTerm: searchTermMatcode.value
    }

    const result = await store.dispatch('dnf/getMaterial', data);
    if(result != null){
        // IMPORTANT: include BOTH `label` (used by <Multiselect label="label">)
        // and `text` (used by legacy code paths). Use lowercase `materialtype`
        // so the watch can match against MaterialType options which use the
        // same lowercase key from the dynamic field's ExecutedQueryResult.
        MatCodeoptions.value = result.map((item, index) => ({
            id: item.material,
            label: item.material + ' - ' + item.materialDesc,
            text: item.material + ' - ' + item.materialDesc,
            desc: item.materialDesc,
            materialdesc: item.materialDesc,
            product: item.product,
            matgrp: item.matgrp,
            materialtype: item.materialType,
            materialType: item.materialType
        }));
    }
}

const getNCCategory = async () => {
    const data = {
        plant: store.getters['auth/getUserPlant']
    }

    const result = await store.dispatch('dnf/GetNCCategory', data);
    if(result != null){
        NCCategoryoptions.value = result.map((item, index) => ({
            id: item.id, 
            text: item.ncReason,
            ncCode: item.ncCode,
            ncCategory: item.ncCategory, 
            ncReason: item.ncReason, 
        }));
    }
}

const GetUsr = async () => {
     const data = {
            VendorCode: '',
            Dept: '',
            plant: store.getters['auth/getUserPlant']
        }
    const result = await store.dispatch('dnf/GetUsr',data);
    if(result != null){
        FinalApprovalIssueEmailoptions.value = result.map((item, index) => ({
            id: item.useID, 
            text: item.useID + ' - ' + item.useNam,
            UseNam : item.useNam,
            UseEmail :item.useEmail
        }));
        MailToccoptions.value = result.map((item, index) => ({
            id: item.useID, 
            text: item.useID + ' - ' + item.useNam,
            UseNam : item.useNam,
            UseEmail :item.useEmail
        }));
    }
}


const GetissueUsr = async () => {
    
    const vendorId = selectedVendor.value?.id || '';
    const deptId = selectedSuppOrDept.value?.id || '';

    const data = {
           VendorCode: encodeURIComponent(vendorId), 
        Dept: encodeURIComponent(deptId),
            plant: store.getters['auth/getUserPlant']
        }
    const result = await store.dispatch('dnf/GetUsr',data);
    if(result != null){
        issueuseroptions.value = result.map((item, index) => ({
            id: item.useID, 
            text: item.useID + ' - ' + item.useNam,
            UseNam : item.useNam,
            UseEmail :item.useEmail
        }));
    }
}

const GetissueUsrPIC = async () => {
    const data = {
           VendorCode: '', 
            Dept: '',
            plant: store.getters['auth/getUserPlant']
        }
    const result = await store.dispatch('dnf/GetUsr',data);
    if(result != null){
        PICIssuerAuthotizeMailoptions.value = result.map((item, index) => ({
            id: item.useID, 
            text: item.useID + ' - ' + item.useNam,
            UseNam : item.useNam,
            UseEmail :item.useEmail
        }));
    }
}

const GetSystemDeptVsUser = async () => {
    if(store.getters['auth/getUserPlant']){
        const data = {
            plant: store.getters['auth/getUserPlant'],
            Userid: store.getters['auth/getUserId']
        }

        let result ='';
        if(store.getters['auth/getUserDept'] == 'VEND'){
            if(vendorAllowAllDataToAcc.value ){
                result = await store.dispatch('dnf/GetSystemDeptVsUserDynamic', data);
            }else{
                result = await store.dispatch('ism/GetSystemDeptVsUser', data);
            }
        }else{
            result = await store.dispatch('dnf/GetSystemDeptVsUserDynamic', data);
        }
        if(result != null){
            SuppOrDeptoptions.value = result.map((item, index) => ({
                id: item.dept, 
                text: (item.dept + ' - ' + item.deptName),
            }));
            DeptAuth.value = result.map((item) => item.dept);
        }
    }
}

const GetVendor = async () => {
    const data = {
        plant: store.getters['auth/getUserPlant']
    }

    const result = await store.dispatch('dnf/GetVendor', data);
    if(result != null){
        Vendoroptions.value = result.map((item, index) => ({
            id: item.vendorCode, 
            text: (item.vendorCode + ' - ' + item.vendDesc),
            vendDesc: item.vendDesc,
        }));
    }
}

const GetCurrency = async () => {
    const data = {
        plant: store.getters['auth/getUserPlant']
    }

    const result = await store.dispatch('dnf/GetCurrency', data);
    if(result != null){
        CurrencyOptions.value = result.map((item, index) => ({
            id: item.currencyCode, 
            text: item.currencyCode,
            Desc: item.currencyDescription,
        }));
    }
}

const getImmidateActionList = async () => {
    const data = {
        plant: store.getters['auth/getUserPlant']
    }

    const result = await store.dispatch('dnf/getImmidateActionList', data);
    if(result != null){
        ImmediteActCatPDAoptions.value = result.map((item, index) => ({
            id: item, 
            text: item,
        }));
    }
}

const getRootCauseList = async () => {
    const data = {
        plant: store.getters['auth/getUserPlant']
    }

    const result = await store.dispatch('dnf/getRootCauseList', data);
    if(result){
        RootCauseoptions.value = result.map((item, index) => ({
            id: item, 
            text: item,
        }));
    }
}

const getProcessGrp = async () => {
    const data = {
        plant: store.getters['auth/getUserPlant']
    }

    const result = await store.dispatch('dnf/getProcessGrp', data);
    if(result != null){
        ProcessGrpOptions.value = result.map((item, index) => ({
            id: item.procecessGrpCode, 
            text: (item.procecessGrpCode + ' - ' + item.procecessGrpDesc),
            desc: item.procecessGrpDesc,
        }));
    }
}

const ddlProcessGrponChange = async () => {
    const data = {
        plant: store.getters['auth/getUserPlant'],
        // material: selectedMatCode.value?.id,
        nccategory: selectedNCCategory.value?.ncCategory,
        formType: FormType.value?.id,
        ncreason: selectedNCCategory.value?.ncReason,
        dept: selectedSuppOrDept.value?.id,
        vendor: (selectedVendor.value !== undefined ? (selectedVendor.value?.id?.toString() || '') : null),
        processgroup: (ProcessGroupSelected.value !== undefined ? (ProcessGroupSelected.value?.id?.toString() || '') : null),
        SetFormTypeStatusRange: SetFormTypeStatusRange.value,
    }

    const result = await store.dispatch('dnf/cekAvailableCompletePastIssue', data);
    if(result != null){
        if(result.content){
            selectedNCStatus.value = "Repeated"
        }
        else{
            selectedNCStatus.value = "New"
        }
    }
}

const submitValidation = async () => {
    // 1. Validasi awal Form Type
    if (!FormType.value) {
        toast.warning("Please Select Form Type First");
        return false;
    }

    // Helper untuk memanggil toast dan mengembalikan nilai true (bahwa data invalid)
    const setInvalid = () => {
        toast.warning("Please Complete Mandatory Form Info");
        return true; 
    };

    const action = userAction.value;
    const status = IssueStatus.value;

    // 2. Gunakan .some() untuk mencari apakah ada kondisi yang melanggar (invalid)
    const isInvalid = sortedAndFilteredDynamicFormData.value.some(() => {
        
        // --- BLOK: NEW / EDIT / DRAFT ---
        if ((action === "NEW" && status === "NEW") ||
            (action === "EDIT" && status === "SUBMITED") ||
            (action === "DRAFT-SUBMIT")) {
            
            // Jika supply belum dipilih
            if (!isSourceOfSupplySelected.value) return setInvalid();

            const supplyId = selectedSourceOfSupply.value?.id;
            
            if (supplyId === 'Inhouse Dept' && !isSuppOrDeptSelected.value) return setInvalid();
            if (supplyId === 'Vendor' && !isVendorSelected.value) return setInvalid();
            if (supplyId === 'TEAM SEA Plant' && (!isSourcePlantSelected.value || !isSuppOrDeptSelected.value)) return setInvalid();
        }

        // --- BLOK: PDA DECISION ---
        else if (action === "PDA-DECISION" && ['OPEN', 'OPEN-REJECT', 'OPEN-APPEAL'].includes(status)) {
            if (!isImmediteActCatPDASelected.value) return setInvalid();
        }

        // --- BLOK: RECEIVER ACTION ---
        else if (action === "RECEIVER-ACT" && ["ISSUED", "ACTION-ISSUED"].includes(status)) {
            if (!isHaveImmActRecDetail.value || !isHaveCostPerPc.value || !isHaveActionResult.value || 
                !isRootCauseSelected.value || !isHaveRootCauseDet.value || !isEffectiveDateSelected.value) {
                return setInvalid();
            }
        }

        // --- BLOK: RECEIVER APPROVAL ---
        else if (action === "RECEIVER-APPROVAL" && status === "ACTION-ISSUED" && buttonText.value === "Approve") {
            if (!isHaveImmActRecDetail.value || !isHaveCostPerPc.value || !isHaveActionResult.value || 
                !isRootCauseSelected.value || !isHaveRootCauseDet.value || !isProcessGroupSelected.value || 
                !isHaveCorrectiveAct.value || !isEffectiveDateSelected.value) {
                return setInvalid();
            }
        }

        // --- BLOK: REVIEW ---
        else if (action === "PDA-REVIEW" && status === "ANALYZE") {
            if (!isHaveReviewDate.value) return setInvalid();
        } 
        else if (action === "REVIEWER-ACTION" && status === "REVIEW") {
            if (!isHaveReviewMethod.value) return setInvalid();
        }

        return false; // Lolos validasi untuk baris ini
    });

    // Jika isInvalid bernilai true, maka submitValidation mengembalikan false
    return !isInvalid; 
};

const ProcessSubmit = async () => {
    var data = new FormData();
    let url= '';
    let issendemail = true;
    await GetTableMappingFieldName();
    data.append('FormType', FormType.value?.id);
    data.append('FormNumber', FormNumber.value !== undefined ? FormNumber.value : null);
    data.append('UserId', store.getters['auth/getUserId']);
    data.append('UserName', store.getters['auth/getUserName']);
    data.append('UserPlant', store.getters['auth/getUserPlant']);
    data.append('IssueType', selectedNCStatus.value);
    data.append('Dept', selectedSuppOrDept.value!== undefined ? (selectedSuppOrDept.value?.id?.toString() || '') : null);
    data.append('VendorCode', selectedVendor.value !== undefined ? (selectedVendor.value?.id?.toString() || '') : null);
    data.append('VendorDesc', selectedVendor.value !== undefined ? (selectedVendor.value?.vendDesc?.toString() || '') : null);
    data.append('SourceofSupply', selectedSourceOfSupply.value !== undefined ? (selectedSourceOfSupply.value?.id?.toString() || '') : null);
    data.append('TeamSeaPlant', selectedSourcePlant.value !== undefined ? (selectedSourcePlant.value?.id?.toString() || '') : null);

    const Language = localStorage.getItem('i18n_locale');
    data.append('FiveWhyLang', Language);
   ;
    data.set('buttonText',buttonText.value !==undefined && buttonText.value !== null ? buttonText.value : '');
    
    let dynamicIndex = 0;
    Object.entries(dynamicModels.value).forEach(([key, { value, fieldType }]) => {
    let fieldValue = value;

    if (typeof value === 'object' && value !== null && value !== '') {
      if (value.id !== undefined) {
        fieldValue = value.id;
      } else if (value instanceof Date) {
        fieldValue = new Date(value.getTime() - value.getTimezoneOffset() * 60000).toISOString().slice(0, -1);
      } else if (value.value !== undefined) {
        fieldValue = value.value;
      }
    }
    const fieldMapping = TableMappingFieldName.value.find(
    f => f.FieldName === key
  )
    if (fieldValue !== undefined && fieldValue !== null && fieldValue !== '') {
      data.append(`DynamicParameters[${dynamicIndex}].FieldName`, fieldMapping.FieldName);
      data.append(`DynamicParameters[${dynamicIndex}].FieldValue`, fieldValue);

      data.append(fieldMapping.FieldName, fieldValue);
      dynamicIndex++;
    }
    });

    // const allFormTypes = DynamicFlow.value.map(item => item.FormType);
    // const hasFormTypes = DynamicFlow.value.some(item => item.FormType === FormType.value?.id);
    await GetDynamicFlowConfiguration();
    const hasRaiseCar = DynamicFlow.value.some(item => item.FormType === FormType.value?.id && item.flow.map(f => f.trim()).includes("RAISE CAR"));
    const hasDisposition = DynamicFlow.value.some(item => item.FormType === FormType.value?.id && item.flow.map(f => f.trim()).includes("DISPOSITION"));
    const hasCarIssued = DynamicFlow.value.some(item => item.FormType === FormType.value?.id && item.flow.map(f => f.trim()).includes("CAR ISSUED"));
    const hasReceiver = DynamicFlow.value.some(item => item.FormType === FormType.value?.id && item.flow.map(f => f.trim()).includes("RECEIVER"));
    const hasReceiverApproval = DynamicFlow.value.some(item => item.FormType === FormType.value?.id && item.flow.map(f => f.trim()).includes("RECEIVER APPROVAL"));
    const hasIssuerApproval = DynamicFlow.value.some(item => item.FormType === FormType.value?.id && item.flow.map(f => f.trim()).includes("ISSUER APPROVAL"));
    const hasVerification = DynamicFlow.value.some(item => item.FormType === FormType.value?.id && item.flow.map(f => f.trim()).includes("VERIFICATION"));
    if(!hasRaiseCar && !hasDisposition && !hasCarIssued && !hasReceiver && !hasReceiverApproval && !hasIssuerApproval &&!hasVerification){
        return toast.warning("Please Maintain Dynamic Flow Configuration First")
    }
    
    if(IssueStatus.value === "NEW"){
        
        url= 'dnf/ProcessSubmit';
        // data.append('Dept', selectedSuppOrDept.value!== undefined ? (selectedSuppOrDept.value?.id?.toString() || '') : null);
        // data.append('VendorCode', selectedVendor.value !== undefined ? (selectedVendor.value?.id?.toString() || '') : null);
        // data.append('VendorDesc', selectedVendor.value !== undefined ? (selectedVendor.value?.vendDesc?.toString() || '') : null);
        Issuerimages.value.forEach(image => {
            data.append('NCCategoryImgFiles', image.file);
        });

        IssuerFileNC.value.forEach(files => {
            data.append('NCCategoryFiles', files.file);
        });

        const combined = [
    ...(selectedPICIssuerAuthotizeMail.value ? selectedPICIssuerAuthotizeMail.value.map(item => ({
        ...item,
        UserLevel: 'PIC'
    })) : []),
    ...(selectedFinalApprovalIssueEmail.value ? selectedFinalApprovalIssueEmail.value.map(item => ({
        ...item,
        UserLevel: 'Approval'
    })) : []),
    ...(selectedissueuser.value ? selectedissueuser.value.map(item => ({
        ...item,
        UserLevel: 'IssueUser'
    })) : []),
    ...(selectedMailTocc.value ? selectedMailTocc.value.map(item => ({
        ...item,
        UserLevel: 'MailToCC'
    })) : []),

];

const uniqueData = new Map();
combined.forEach(item => {
    const key = `${item.id}-${item.UserLevel}`;  
    if (!uniqueData.has(key)) {
        uniqueData.set(key, item);
    }
});

// Masukkan ke FormData
let index = 0;
uniqueData.forEach(item => {
    data.append(`IssueFeedBackEmailRecipients[${index}].UseID`, item.id);
    data.append(`IssueFeedBackEmailRecipients[${index}].UseNam`, item.UseNam);
    data.append(`IssueFeedBackEmailRecipients[${index}].UseEmail`, item.UseEmail);
    data.append(`IssueFeedBackEmailRecipients[${index}].UserLevel`, item.UserLevel);
    console.log(`IssueFeedBackEmailRecipients[${index}]`, item.id, item.UseNam, item.UseEmail, item.UserLevel);
    index++;
});
        if(hasRaiseCar)
        {
            data.append('IssueStatus', 'SUBMITED');
            data.append('MainStatus', "CAR RAISE");
            data.append('sendmailUserAction', "Submitted");
            data.append('FlowStatus', "RAISE CAR");
            data.append('mailactionType', "ProcessSubmit");
        }

        // if( !selectedPICIssuerAuthotizeMail.value || selectedPICIssuerAuthotizeMail.value.length === 0 ||
        //     !selectedFinalApprovalIssueEmail.value || selectedFinalApprovalIssueEmail.value.length === 0 ||
        //     !selectedSuppOrDept.value || !(selectedVendor.value || selectedissueuser.value || selectedissueuser.value.length === 0))
        // {
        //     issendemail = false;
        //     data.append('IssueStatus', 'DRAFT-SUBMIT');
        //     data.append('MainStatus', "CAR RAISE");
        // }
        else if(hasDisposition)
        {
            if(IssueStatus.value == "RE-SUBMIT-APPEAL"){
                data.append('IssueStatus', 'OPEN-APPEAL');
            }
            else{
                data.append('IssueStatus', 'OPEN');
            }
            data.append('MainStatus', "CAR RAISE");
            data.append('sendmailUserAction', "Updated");
        }
        else if(hasCarIssued)
        {
            data.append('IssueStatus', 'PDA-DECISION');
            data.append('MainStatus', "CAR RAISE");
            data.append('sendmailUserAction', "Submit The Decision ");
        }
        else if(hasReceiver)
        {
            if(IssueStatus.value == "PDA-DECISION-APPEAL"){
                data.append('IssueStatus', 'ISSUED-APPEAL');
            }
            else{
                data.append('IssueStatus', 'ISSUED');

                data.append('mailWStatus', "ISSUED");
                data.append('mailactionType', "ProcessSubmit");
                
            }
                data.append('MainStatus', "CAR RAISE");
                // data.append('useraction', "RECEIVER-ACT");
                data.append('sendmailUserAction', "Supplier Submitted");
                data.append('FlowStatus', "RAISE CAR");
                
        }
        else if(hasReceiverApproval)
        {
            let issuestts = "";
        if(!isHaveImmActRecDetail.value || !isHaveCostPerPc.value|| !isHaveActionResult.value
        //|| !isHaveImmActAtch.value
        || !isRootCauseSelected.value|| !isHaveRootCauseDet.value|| !isProcessGroupSelected.value
        //|| !isHaveRootCauseAtch.value
        || !isHaveCorrectiveAct.value
        //|| !isHaveCorrectiveActAtch.value
        || !isEffectiveDateSelected.value){
            issendemail = false;
            issuestts =  'ISSUED';
            if(IssueStatus.value == 'ISSUED-REJECT'){
                issuestts =  'ISSUED-REJECT';
                }
            }
            else{
            issuestts =  'ACTION-ISSUED';
            }
        
        data.append('IssueStatus', issuestts);
        data.append('MainStatus', "OPEN");
        data.append('sendmailUserAction', "Supplier Action Approved");

        }
        else if(hasIssuerApproval)
        {
            data.append('IssueStatus', 'ANALYZE');
            data.append('MainStatus', "OPEN");
            data.append('sendmailUserAction', "Review & Approved");
        }
        else if(hasVerification)
        {
            data.append('IssueStatus', 'REVIEW');
            data.append('MainStatus', "PENDING APPROVAL");
            data.append('sendmailUserAction', "Issue Approve To Complete");
        }
        else
        {
            return toast.warning("Please Maintain Dynamic Flow First");
        }
        data.append('Comment', IssueerComment.value !== undefined && IssueerComment.value !== null ? IssueerComment.value : '');

        // data.append('mailWStatus', "SUBMITED");
        // data.append('mailactionType', "ProcessSubmit");
        // data.append('sendmailUserAction', "Submitted");
    }
    else if (userAction.value === 'EDIT' && ['SUBMITED', 'SUBMITED-REJECT', 'SUBMITED-APPEAL'].includes(IssueStatus.value) && buttonText.value == 'Update'){
        url= 'dnf/issuerUpdate';
        Issuerimages.value.forEach(image => {
            data.append('NCCategoryImgFiles', image.file);
        });

        IssuerFileNC.value.forEach(files => {
            data.append('NCCategoryFiles', files.file);
        });
        
        const combined = [
    ...(selectedPICIssuerAuthotizeMail.value ? selectedPICIssuerAuthotizeMail.value.map(item => ({
        ...item,
        UserLevel: 'PIC'
    })) : []),
    ...(selectedFinalApprovalIssueEmail.value ? selectedFinalApprovalIssueEmail.value.map(item => ({
        ...item,
        UserLevel: 'Approval'
    })) : []),
    ...(selectedissueuser.value ? selectedissueuser.value.map(item => ({
        ...item,
        UserLevel: 'IssueUser'
    })) : []),
    ...(selectedMailTocc.value ? selectedMailTocc.value.map(item => ({
        ...item,
        UserLevel: 'MailToCC'
    })) : [])
];

const uniqueData = new Map();
combined.forEach(item => {
    const key = `${item.id}-${item.UserLevel}`;  
    if (!uniqueData.has(key)) {
        uniqueData.set(key, item);
    }
});

// Masukkan ke FormData
let index = 0;
uniqueData.forEach(item => {
    data.append(`IssueFeedBackEmailRecipients[${index}].UseID`, item.id);
    data.append(`IssueFeedBackEmailRecipients[${index}].UseNam`, item.UseNam);
    data.append(`IssueFeedBackEmailRecipients[${index}].UseEmail`, item.UseEmail);
    data.append(`IssueFeedBackEmailRecipients[${index}].UserLevel`, item.UserLevel);
    console.log(`IssueFeedBackEmailRecipients[${index}]`, item.id, item.UseNam, item.UseEmail, item.UserLevel);
    index++;
});

        if(hasDisposition)
        {
            if(IssueStatus.value == "RE-SUBMIT-APPEAL"){
                data.append('IssueStatus', 'OPEN-APPEAL');
            }
            else{
                data.append('IssueStatus', 'OPEN');
            }
            data.append('MainStatus', "CAR RAISE");
            data.append('sendmailUserAction', "Updated");
        }
        else if(hasCarIssued)
        {
            data.append('IssueStatus', 'PDA-DECISION');
            data.append('MainStatus', "CAR RAISE");
            data.append('sendmailUserAction', "Submit The Decision ");
        }
        else if(hasReceiver)
        {
            if(IssueStatus.value == "PDA-DECISION-APPEAL"){
                data.append('IssueStatus', 'ISSUED-APPEAL');
            }
            else{
                data.append('IssueStatus', 'ISSUED');

                data.append('mailWStatus', "ISSUED");
                data.append('mailactionType', "ProcessSubmit");
                
            }
                data.append('MainStatus', "CAR RAISE");
                data.append('useraction', "RECEIVER-ACT");
                data.append('sendmailUserAction', "Supplier Submitted");
                data.append('FlowStatus', "RAISE CAR");
                
        }
        else if(hasReceiverApproval)
        {
            let issuestts = "";
        if(!isHaveImmActRecDetail.value || !isHaveCostPerPc.value|| !isHaveActionResult.value
        //|| !isHaveImmActAtch.value
        || !isRootCauseSelected.value|| !isHaveRootCauseDet.value|| !isProcessGroupSelected.value
        //|| !isHaveRootCauseAtch.value
        || !isHaveCorrectiveAct.value
        //|| !isHaveCorrectiveActAtch.value
        || !isEffectiveDateSelected.value){
            issendemail = false;
            issuestts =  'ISSUED';
            if(IssueStatus.value == 'ISSUED-REJECT'){
                issuestts =  'ISSUED-REJECT';
                }
            }
            else{
            issuestts =  'ACTION-ISSUED';
            }
        
        data.append('IssueStatus', issuestts);
        data.append('MainStatus', "OPEN");
        data.append('sendmailUserAction', "Supplier Action Approved");

        }
        else if(hasIssuerApproval)
        {
            data.append('IssueStatus', 'ANALYZE');
            data.append('MainStatus', "OPEN");
            data.append('sendmailUserAction', "Review & Approved");
        }
        else if(hasVerification)
        {
            data.append('IssueStatus', 'REVIEW');
            data.append('MainStatus', "PENDING APPROVAL");
            data.append('sendmailUserAction', "Issue Approve To Complete");
        }
        else{
            data.append('IssueStatus', 'COMPLETE');
            data.append('MainStatus', "CLOSED");
            data.append('sendmailUserAction', "Issue Approve To Complete");
        }

        // if(IssueStatus.value == "SUBMITED-APPEAL"){
        //     data.append('IssueStatus', 'RE-SUBMIT-APPEAL');
        // }
        // else{
        //     data.append('IssueStatus', 'RE-SUBMIT');
        // }
        data.append('Comment', IssueerComment.value !== undefined && IssueerComment.value !== null ? IssueerComment.value : '');

        // data.append('mailWStatus', "RE-SUBMIT");
        // data.append('mailactionType', "issuerUpdate");
        // data.append('sendmailUserAction', "Re-Submit");
    }
    else if (userAction.value === 'ACKNOWLEDGE' && ['SUBMITED', 'RE-SUBMIT', 'RE-SUBMIT-APPEAL'].includes(IssueStatus.value) && buttonText.value == 'Approve'){
        url= 'dnf/issuerMngUpdate';

        if(hasDisposition)
        {
            if(IssueStatus.value == "RE-SUBMIT-APPEAL"){
                data.append('IssueStatus', 'OPEN-APPEAL');
            }
            else{
                data.append('IssueStatus', 'OPEN');
            }
            data.append('MainStatus', "CAR RAISE");
            data.append('sendmailUserAction', "Updated");
        }
        else if(hasCarIssued)
        {
            data.append('IssueStatus', 'PDA-DECISION');
            data.append('MainStatus', "CAR RAISE");
            data.append('sendmailUserAction', "Submit The Decision ");
        }
        else if(hasReceiver)
        {
            if(IssueStatus.value == "PDA-DECISION-APPEAL"){
                data.append('IssueStatus', 'ISSUED-APPEAL');
            }
            else{
                data.append('IssueStatus', 'ISSUED');

                data.append('mailWStatus', "ISSUED");
                data.append('mailactionType', "ProcessSubmit");
                
            }
                data.append('MainStatus', "CAR RAISE");
                data.append('useraction', "RECEIVER-ACT");
                data.append('sendmailUserAction', "Supplier Submitted");
                data.append('FlowStatus', "RAISE CAR");
                
        }
        else if(hasReceiverApproval)
        {
            let issuestts = "";
        if(!isHaveImmActRecDetail.value || !isHaveCostPerPc.value|| !isHaveActionResult.value
        //|| !isHaveImmActAtch.value
        || !isRootCauseSelected.value|| !isHaveRootCauseDet.value|| !isProcessGroupSelected.value
        //|| !isHaveRootCauseAtch.value
        || !isHaveCorrectiveAct.value
        //|| !isHaveCorrectiveActAtch.value
        || !isEffectiveDateSelected.value){
            issendemail = false;
            issuestts =  'ISSUED';
            if(IssueStatus.value == 'ISSUED-REJECT'){
                issuestts =  'ISSUED-REJECT';
                }
            }
            else{
            issuestts =  'ACTION-ISSUED';
            }
        
        data.append('IssueStatus', issuestts);
        data.append('MainStatus', "OPEN");
        data.append('sendmailUserAction', "Supplier Action Approved");

        }
        else if(hasIssuerApproval)
        {
            data.append('IssueStatus', 'ANALYZE');
            data.append('MainStatus', "OPEN");
            data.append('sendmailUserAction', "Review & Approved");
        }
        else if(hasVerification)
        {
            data.append('IssueStatus', 'REVIEW');
            data.append('MainStatus', "PENDING APPROVAL");
            data.append('sendmailUserAction', "Issue Approve To Complete");
        }
        else{
            data.append('IssueStatus', 'COMPLETE');
            data.append('MainStatus', "CLOSED");
            data.append('sendmailUserAction', "Issue Approve To Complete");
        }
        // if(IssueStatus.value == "RE-SUBMIT-APPEAL"){
        //     data.append('IssueStatus', 'OPEN-APPEAL');
        // }
        // else{
        //     data.append('IssueStatus', 'OPEN');
        // }
        
        data.append('Comment', AcknowledgeComment.value !== undefined && AcknowledgeComment.value !== null ? AcknowledgeComment.value : '');

        // data.append('mailWStatus', "OPEN");
        // data.append('mailactionType', "issuerMngUpdate");
        // data.append('sendmailUserAction', "Updated");
    }
    else if (userAction.value === 'PDA-DECISION' && IssueStatus.value === 'OPEN' && buttonText.value == 'Submit'){
    
        url= 'dnf/pdaDecision';
        
        if(hasCarIssued)
        {
            data.append('IssueStatus', 'PDA-DECISION');
            data.append('MainStatus', "CAR RAISE");
            data.append('sendmailUserAction', "Submit The Decision ");
        }
        else if(hasReceiver)
        {
            if(IssueStatus.value == "PDA-DECISION-APPEAL"){
                data.append('IssueStatus', 'ISSUED-APPEAL');
            }
            else{
                data.append('IssueStatus', 'ISSUED');

                data.append('mailWStatus', "ISSUED");
                data.append('mailactionType', "ProcessSubmit");
                
            }
                data.append('MainStatus', "CAR RAISE");
                data.append('useraction', "RECEIVER-ACT");
                data.append('sendmailUserAction', "Supplier Submitted");
                
        }
        else if(hasReceiverApproval)
        {
            let issuestts = "";
        if(!isHaveImmActRecDetail.value || !isHaveCostPerPc.value|| !isHaveActionResult.value
        //|| !isHaveImmActAtch.value
        || !isRootCauseSelected.value|| !isHaveRootCauseDet.value|| !isProcessGroupSelected.value
        //|| !isHaveRootCauseAtch.value
        || !isHaveCorrectiveAct.value
        //|| !isHaveCorrectiveActAtch.value
        || !isEffectiveDateSelected.value){
            issendemail = false;
            issuestts =  'ISSUED';
            if(IssueStatus.value == 'ISSUED-REJECT'){
                issuestts =  'ISSUED-REJECT';
                }
            }
            else{
            issuestts =  'ACTION-ISSUED';
            }
        
        data.append('IssueStatus', issuestts);
        data.append('MainStatus', "OPEN");
        data.append('sendmailUserAction', "Supplier Action Approved");

        }
        else if(hasIssuerApproval)
        {
            data.append('IssueStatus', 'ANALYZE');
            data.append('MainStatus', "OPEN");
            data.append('sendmailUserAction', "Review & Approved");
        }
        else if(hasVerification)
        {
            data.append('IssueStatus', 'REVIEW');
            data.append('MainStatus', "PENDING APPROVAL");
            data.append('sendmailUserAction', "Issue Approve To Complete");
        }
        else{
            data.append('IssueStatus', 'COMPLETE');
            data.append('MainStatus', "CLOSED");
            data.append('sendmailUserAction', "Issue Approve To Complete");
        }
        // data.append('IssueStatus', 'PDA-DECISION');
        data.append('PDAImmediteAct', selectedImmediteActCatPDA.value !== undefined ? (selectedImmediteActCatPDA.value?.id?.toString() || '') : null);
        data.append('Comment', PDADecComment.value !== undefined && PDADecComment.value !== null ? PDADecComment.value : '');

        // data.append('mailWStatus', "PDA-DECISION");
        // data.append('mailactionType', "pdaDecision");
        // data.append('sendmailUserAction', "Submit The PDA Decision ");
    }
    else if (userAction.value === 'PDA-DECISION' && ['OPEN-REJECT', 'OPEN-APPEAL'].includes(IssueStatus.value) && buttonText.value == 'Update'){
        url= 'dnf/pdaDecisionUpdate';
        if(hasCarIssued)
        {
            data.append('IssueStatus', 'PDA-DECISION');
            data.append('MainStatus', "CAR RAISE");
            data.append('sendmailUserAction', "Submit The Decision ");
        }
        else if(hasReceiver)
        {
            if(IssueStatus.value == "PDA-DECISION-APPEAL"){
                data.append('IssueStatus', 'ISSUED-APPEAL');
            }
            else{
                data.append('IssueStatus', 'ISSUED');

                data.append('mailWStatus', "ISSUED");
                data.append('mailactionType', "ProcessSubmit");
                
            }
                data.append('MainStatus', "CAR RAISE");
                data.append('useraction', "RECEIVER-ACT");
                data.append('sendmailUserAction', "Supplier Submitted");
                
        }
        else if(hasReceiverApproval)
        {
            let issuestts = "";
        if(!isHaveImmActRecDetail.value || !isHaveCostPerPc.value|| !isHaveActionResult.value
        //|| !isHaveImmActAtch.value
        || !isRootCauseSelected.value|| !isHaveRootCauseDet.value|| !isProcessGroupSelected.value
        //|| !isHaveRootCauseAtch.value
        || !isHaveCorrectiveAct.value
        //|| !isHaveCorrectiveActAtch.value
        || !isEffectiveDateSelected.value){
            issendemail = false;
            issuestts =  'ISSUED';
            if(IssueStatus.value == 'ISSUED-REJECT'){
                issuestts =  'ISSUED-REJECT';
                }
            }
            else{
            issuestts =  'ACTION-ISSUED';
            }
        
        data.append('IssueStatus', issuestts);
        data.append('MainStatus', "OPEN");
        data.append('sendmailUserAction', "Supplier Action Approved");

        }
        else if(hasIssuerApproval)
        {
            data.append('IssueStatus', 'ANALYZE');
            data.append('MainStatus', "OPEN");
            data.append('sendmailUserAction', "Review & Approved");
        }
        else if(hasVerification)
        {
            data.append('IssueStatus', 'REVIEW');
            data.append('MainStatus', "PENDING APPROVAL");
            data.append('sendmailUserAction', "Issue Approve To Complete");
        }
        else{
            data.append('IssueStatus', 'COMPLETE');
            data.append('MainStatus', "CLOSED");
            data.append('sendmailUserAction', "Issue Approve To Complete");
        }
        // if(IssueStatus.value == "OPEN-APPEAL"){
        //     data.append('IssueStatus', 'PDA-DECISION-APPEAL');
        // }
        // else{
        //     data.append('IssueStatus', 'PDA-DECISION');
        // }
        data.append('PDAImmediteAct', selectedImmediteActCatPDA.value !== undefined ? (selectedImmediteActCatPDA.value?.id?.toString() || '') : null);
        data.append('Comment', PDADecComment.value !== undefined && PDADecComment.value !== null ? PDADecComment.value : '');

        // data.append('mailWStatus', "PDA-DECISION");
        // data.append('mailactionType', "pdaDecisionUpdate");
        // data.append('sendmailUserAction', "PDA Decision Update");
    }
    else if (userAction.value === 'PDA-APPROVAL' && ['PDA-DECISION', 'PDA-DECISION-APPEAL'].includes(IssueStatus.value) && buttonText.value == 'Approve'){
        url= 'dnf/pdaApproval';
        if(hasReceiver)
        {
            if(IssueStatus.value == "PDA-DECISION-APPEAL"){
                data.append('IssueStatus', 'ISSUED-APPEAL');
            }
            else{
                data.append('IssueStatus', 'ISSUED');

                data.append('mailWStatus', "ISSUED");
                data.append('mailactionType', "ProcessSubmit");
                
            }
                data.append('MainStatus', "CAR RAISE");
                data.append('useraction', "RECEIVER-ACT");
                data.append('sendmailUserAction', "Supplier Submitted");
                
        }
        else if(hasReceiverApproval)
        {
            let issuestts = "";
        if(!isHaveImmActRecDetail.value || !isHaveCostPerPc.value|| !isHaveActionResult.value
        //|| !isHaveImmActAtch.value
        || !isRootCauseSelected.value|| !isHaveRootCauseDet.value|| !isProcessGroupSelected.value
        //|| !isHaveRootCauseAtch.value
        || !isHaveCorrectiveAct.value
        //|| !isHaveCorrectiveActAtch.value
        || !isEffectiveDateSelected.value){
            issendemail = false;
            issuestts =  'ISSUED';
            if(IssueStatus.value == 'ISSUED-REJECT'){
                issuestts =  'ISSUED-REJECT';
                }
            }
            else{
            issuestts =  'ACTION-ISSUED';
            }
        
        data.append('IssueStatus', issuestts);
        data.append('MainStatus', "OPEN");
        data.append('sendmailUserAction', "Supplier Action Approved");

        }
        else if(hasIssuerApproval)
        {
            data.append('IssueStatus', 'ANALYZE');
            data.append('MainStatus', "OPEN");
            data.append('sendmailUserAction', "Review & Approved");
        }
        else if(hasVerification)
        {
            data.append('IssueStatus', 'REVIEW');
            data.append('MainStatus', "PENDING APPROVAL");
            data.append('sendmailUserAction', "Issue Approve To Complete");
        }
        else{
            data.append('IssueStatus', 'COMPLETE');
            data.append('MainStatus', "CLOSED");
            data.append('sendmailUserAction', "Issue Approve To Complete");
        }
        // if(IssueStatus.value == "PDA-DECISION-APPEAL"){
        //     data.append('IssueStatus', 'ISSUED-APPEAL');
        // }
        // else{
        //     data.append('IssueStatus', 'ISSUED');
        // }
        
        data.append('Comment', PDAAprovalComment.value !== undefined && PDAAprovalComment.value !== null ? PDAAprovalComment.value : '');

        // data.append('mailWStatus', "ISSUED");
        // data.append('mailactionType', "pdaDecisionApprove");
        // data.append('sendmailUserAction', "PDA Decision Approved");
    }
    else if (userAction.value === 'RECEIVER-ACT' && ['ISSUED', 'ISSUED-REJECT', 'ISSUED-APPEAL'].includes(IssueStatus.value) 
    && (buttonText.value == 'Submit' || buttonText.value == 'Update')){
        let issuestts = "";
        // if(!isHaveImmActRecDetail.value || !isHaveCostPerPc.value|| !isHaveActionResult.value
        // //|| !isHaveImmActAtch.value
        // || !isRootCauseSelected.value|| !isHaveRootCauseDet.value|| !isProcessGroupSelected.value
        // //|| !isHaveRootCauseAtch.value
        // || !isHaveCorrectiveAct.value
        // //|| !isHaveCorrectiveActAtch.value
        // || !isEffectiveDateSelected.value){
        //     issendemail = false;
        //     issuestts =  'ISSUED';
        //     if(IssueStatus.value == 'ISSUED-REJECT'){
        //         issuestts =  'ISSUED-REJECT';
        //     }
        // }
        // else{
        //     issuestts =  'ACTION-ISSUED';
        // }
        if(hasReceiverApproval)
        {
            let issuestts = "";
        if(!isHaveImmActRecDetail.value || !isHaveCostPerPc.value|| !isHaveActionResult.value
        //|| !isHaveImmActAtch.value
        || !isRootCauseSelected.value|| !isHaveRootCauseDet.value
        // || !isProcessGroupSelected.value
        //|| !isHaveRootCauseAtch.value
        || !isHaveCorrectiveAct.value
        //|| !isHaveCorrectiveActAtch.value
        || !isEffectiveDateSelected.value){
            issendemail = false;
            issuestts =  'ISSUED';
            if(IssueStatus.value == 'ISSUED-REJECT'){
                issuestts =  'ISSUED-REJECT';
                }
            }
            else{
            issuestts =  'ACTION-ISSUED';
            }
        
        data.append('IssueStatus', issuestts);
        data.append('MainStatus', "OPEN");
        data.append('sendmailUserAction', "Supplier Action Approved");
        
        data.append('IssueStatus', issuestts);
        data.append('useraction', "RECEIVER-APPROVAL");
        data.append('FlowStatus', "RECEIVER");
        }
        else if(hasIssuerApproval)
        {
            data.append('IssueStatus', 'ANALYZE');
            data.append('MainStatus', "OPEN");
            data.append('sendmailUserAction', "Review & Approved");
        }
        else if(hasVerification)
        {
            data.append('IssueStatus', 'REVIEW');
            data.append('MainStatus', "PENDING APPROVAL");
            data.append('sendmailUserAction', "Issue Approve To Complete");
        }
        else{
            data.append('IssueStatus', 'COMPLETE');
            data.append('MainStatus', "CLOSED");
            data.append('sendmailUserAction', "Issue Approve To Complete");
        }  
       
        
        if(buttonText.value == 'Submit' && IssueStatus.value === 'ISSUED'){
            url= 'dnf/ReceiverAction';
            data.append('mailWStatus', "ACTION-ISSUED");
            data.append('sendmailUserAction', "Supllier Submited");
            data.append('mailactionType', "ReceiverAction");
        } 
        else if(buttonText.value == 'Update' && ['ISSUED', 'ISSUED-REJECT', 'ISSUED-APPEAL'].includes(IssueStatus.value)){
            url= 'dnf/ReceiverActionUpdate';
            data.append('mailWStatus', "ISSUED");
            data.append('sendmailUserAction', "Supllier Action Update");
            data.append('mailactionType', "ReceiverActionUpdate");
        }

        data.append('IssueStatus', issuestts);
        data.append('ImmActRecDetail', ImmActRecDetail.value !== undefined && ImmActRecDetail.value !== null ? ImmActRecDetail.value : '');
        data.append('CostPC', CostPC.value !== undefined ? (CostPC.value?.toString() || '') :null );
        data.append('Curency', CurencySelected.value !== undefined ? (CurencySelected.value?.id?.toString() || '') : null);
        data.append('ActionResult', ActionResult.value !== undefined ? (ActionResult.value?.toString() || '') :null );
        data.append('rootcause', SelectedRootCause.value !== undefined ? (SelectedRootCause.value?.id?.toString() || '') : null);
        data.append('RootCauseDetail', RootCauseDet.value !== undefined && RootCauseDet.value !== null ? RootCauseDet.value : '');
        data.append('procecessGrpCode', ProcessGroupSelected.value !== undefined ? (ProcessGroupSelected.value?.id?.toString() || '') : null);
        data.append('correctiveAct', CorrectiveAct.value !== undefined && CorrectiveAct.value !== null ? CorrectiveAct.value : '');
        let formattedDate = EffectiveDate.value;
        if(formattedDate){
            formattedDate = EffectiveDate.value?.toISOString();
            data.append('EffectiveDate', formattedDate);
        }
        
        data.append('Comment', ActionComment.value !== undefined && ActionComment.value !== null ? ActionComment.value : '');
        ReceveiverImmediteActimages.value.forEach(image => {
            data.append('immediteActReceiverImgFiles', image.file);
        });
        ReceiverFileImmedieteAct.value.forEach(files => {
            data.append('immediteActReceiverFiles', files.file);
        });

        ReceveiverRootCauseimages.value.forEach(image => {
            data.append('rootCauseReceiverImgFiles', image.file);
        });
        ReceiverFileRootCause.value.forEach(files => {
            data.append('rootCauseReceiverFiles', files.file);
        });

        ReceveiverCorrectiveActimages.value.forEach(image => {
            data.append('correctiveActReceiverImgFiles', image.file);
        });
        ReceiverFileCorrectiveAct.value.forEach(files => {
            data.append('correctiveActReceiverFiles', files.file);
        });

       
    }
    else if (userAction.value === 'RECEIVER-APPROVAL' && IssueStatus.value === 'ACTION-ISSUED' && buttonText.value == 'Approve'){
        url= 'dnf/ReceiverApproval';
        // data.append('IssueStatus', 'ANALYZE');
        if(hasIssuerApproval)
        {
            data.append('IssueStatus', 'ANALYZE');
            data.append('MainStatus', "OPEN");
            data.append('sendmailUserAction', "Review & Approved");
            data.append('FlowStatus', "RECEIVER APPROVAL");
        }
        else if(hasVerification)
        {
            data.append('IssueStatus', 'REVIEW');
            data.append('MainStatus', "PENDING APPROVAL");
            data.append('sendmailUserAction', "Issue Approve To Complete");
        }
        else{
            data.append('IssueStatus', 'COMPLETE');
            data.append('MainStatus', "CLOSED");
            data.append('sendmailUserAction', "Issue Approve To Complete");
        } 

        data.append('Comment', ActionApprComment.value !== undefined && ActionApprComment.value !== null ? ActionApprComment.value : '');

        data.append('mailWStatus', "ANALYZE");
        // data.append('sendmailUserAction', "Supllier Action Approved");
        data.append('mailactionType', "ReceiverApproval");
    }
    else if (userAction.value === 'RECEIVER-APPROVAL' && IssueStatus.value === 'ISSUED-REJECTED (WA)' && buttonText.value == 'Approve To Reject'){
        url= 'dnf/ReceiverApprovalToReject';
        data.append('IssueStatus', 'ISSUED-REJECTED');

        data.append('mailWStatus', "ANALYZE");
        data.append('sendmailUserAction', "Supllier Approve To Rejec");
        data.append('mailactionType', "ReceiverApprovalToReject");
    }
    else if (userAction.value === 'PDA-REVIEW' && IssueStatus.value === 'ANALYZE' && buttonText.value == 'Approve'){
        url= 'dnf/PDAReviewerAprove';
        // data.append('IssueStatus', 'REVIEW');
       if(hasVerification)
        {
            data.append('IssueStatus', 'REVIEW');
            data.append('MainStatus', "PENDING APPROVAL");
            data.append('sendmailUserAction', "Issue Approve To Complete");
            data.append('FlowStatus', "ISSUER APPROVAL");
        }
        else{
            data.append('IssueStatus', 'COMPLETE');
            data.append('MainStatus', "CLOSED");
            data.append('sendmailUserAction', "Issue Approve To Complete");
        } 
        
        const dateStr = ReviewDate.value;
        const [day, month, year] = dateStr.split('-').map(Number);
        const date = new Date(year, month - 1, day);
        date.setHours(23, 59, 59, 999);
        
        data.append('ReviewDate', date.toISOString());
        data.append('Comment', PDAReviewComment.value !== undefined && PDAReviewComment.value !== null ? PDAReviewComment.value : '');

        data.append('mailWStatus', "REVIEW");
        data.append('sendmailUserAction', "PDA Review & Approved");
        data.append('mailactionType', "PDAReviewerAprove");
        data.append('useraction', "REVIEWER-ACTION");
    }
    else if (userAction.value === 'REVIEWER-ACTION' && IssueStatus.value === 'REVIEW' && buttonText.value == 'Approve'){
        url= 'dnf/ReviewerSubmit';
        data.append('IssueStatus', 'COMPLETE');
        
        data.append('Comment', ReviewComment.value !== undefined && ReviewComment.value !== null ? ReviewComment.value : '');
        data.append('ReviewMethod', ReviewMethod.value !== undefined && ReviewMethod.value !== null ? ReviewMethod.value : '');
        Reviewerimages.value.forEach(image => {
            data.append('reviewerImgFiles', image.file);
        });

        ReviewerFiles.value.forEach(files => {
            data.append('reviewerFiles', files.file);
        });

        data.append('mailWStatus', "COMPLETE");
        data.append('sendmailUserAction', "Issue Approve To Complete");
        data.append('mailactionType', "ReviewerSubmit");
        data.append('useraction', "PREVIEW");
        data.append('FlowStatus', "VERIFICATION");
    }
    if(url != ''){
    
        var result = await store.dispatch(url, data);
        if(result){
            if(result.success ==true){
                if(!FormNumber.value){
                    data.set('FormNumber', result.content);
                }
                if(issendemail == true){
                    let urlsendemail= 'sms/sendemail';
                    var sendmailresult = await store.dispatch(urlsendemail, data);
                    if(sendmailresult){
                        if(sendmailresult.success ==true){
                            if(!sendmailresult.message){
                                toast.success("Mail notif Sent");
                            }
                            else{
                                toast.warning(sendmailresult.message);
                            }
                        }
                        else{
                            toast.warning(sendmailresult.message);
                        }
                    }
                }
                Swal.fire({
                    title: 'Success!',
                    text: result.message,
                    icon: 'success',
                    confirmButtonText: 'OK',
                    allowOutsideClick: false 
                }).then((result) => {
                    if (result.isConfirmed) {
                        navigateHome();
                    }
                });
            }
            else{
                toast.error(result.message);
            }
        }
    }
}


const SaveASDraft = async () => {
    var data = new FormData();
    let url= '';
    let issendemail = true;
    await GetTableMappingFieldName();
    data.append('FormType', FormType.value?.id);
    data.append('FormNumber', FormNumber.value !== undefined ? FormNumber.value : null);
    data.append('UserId', store.getters['auth/getUserId']);
    data.append('UserName', store.getters['auth/getUserName']);
    data.append('UserPlant', store.getters['auth/getUserPlant']);
    data.append('IssueType', selectedNCStatus.value);
    data.append('Dept', selectedSuppOrDept.value!== undefined ? (selectedSuppOrDept.value?.id?.toString() || '') : null);
    data.append('VendorCode', selectedVendor.value !== undefined ? (selectedVendor.value?.id?.toString() || '') : null);
    data.append('VendorDesc', selectedVendor.value !== undefined ? (selectedVendor.value?.vendDesc?.toString() || '') : null);
    data.append('SourceofSupply', selectedSourceOfSupply.value !== undefined ? (selectedSourceOfSupply.value?.id?.toString() || '') : null);
    data.append('TeamSeaPlant', selectedSourcePlant.value !== undefined ? (selectedSourcePlant.value?.id?.toString() || '') : null);
    data.set('buttonText',buttonText.value !==undefined && buttonText.value !== null ? buttonText.value : '');
    let dynamicIndex = 0;
    
    Object.entries(dynamicModels.value).forEach(([key, { value, fieldType }]) => {
    let fieldValue = value;

    if (typeof value === 'object' && value !== null && value !== '') {
      if (value.id !== undefined) {
        fieldValue = value.id;
      } else if (value instanceof Date) {
        fieldValue = new Date(value.getTime() - value.getTimezoneOffset() * 60000).toISOString().slice(0, -1);
      } else if (value.value !== undefined) {
        fieldValue = value.value;
      }
    }
    const fieldMapping = TableMappingFieldName.value.find(
    f => f.FieldName === key
  )
    if (fieldValue !== undefined && fieldValue !== null && fieldValue !== '') {
      data.append(`DynamicParameters[${dynamicIndex}].FieldName`, fieldMapping.FieldName);
      data.append(`DynamicParameters[${dynamicIndex}].FieldValue`, fieldValue);

      data.append(fieldMapping.FieldName, fieldValue);
      dynamicIndex++;
    }
    });

    // const allFormTypes = DynamicFlow.value.map(item => item.FormType);
    // const hasFormTypes = DynamicFlow.value.some(item => item.FormType === FormType.value?.id);

    if(FormType.value == null || FormType.value == ''){
        return toast.warning("Please Selected Form Type First")
    }

    await GetDynamicFlowConfiguration();
    const hasRaiseCar = DynamicFlow.value.some(item => item.FormType === FormType.value?.id && item.flow.map(f => f.trim()).includes("RAISE CAR"));
    const hasDisposition = DynamicFlow.value.some(item => item.FormType === FormType.value?.id && item.flow.map(f => f.trim()).includes("DISPOSITION"));
    const hasCarIssued = DynamicFlow.value.some(item => item.FormType === FormType.value?.id && item.flow.map(f => f.trim()).includes("CAR ISSUED"));
    const hasReceiver = DynamicFlow.value.some(item => item.FormType === FormType.value?.id && item.flow.map(f => f.trim()).includes("RECEIVER"));
    const hasReceiverApproval = DynamicFlow.value.some(item => item.FormType === FormType.value?.id && item.flow.map(f => f.trim()).includes("RECEIVER APPROVAL"));
    const hasIssuerApproval = DynamicFlow.value.some(item => item.FormType === FormType.value?.id && item.flow.map(f => f.trim()).includes("ISSUER APPROVAL"));
    const hasVerification = DynamicFlow.value.some(item => item.FormType === FormType.value?.id && item.flow.map(f => f.trim()).includes("VERIFICATION"));
    if(!hasRaiseCar && !hasDisposition && !hasCarIssued && !hasReceiver && !hasReceiverApproval && !hasIssuerApproval &&!hasVerification){
        return toast.warning("Please Maintain Dynamic Flow Configuration First")
    }

    if (['NEW'].includes(IssueStatus.value) && (buttonTextSaveAsDraft.value == 'Save As Draft')){

        // if( !selectedPICIssuerAuthotizeMail.value || selectedPICIssuerAuthotizeMail.value.length === 0 ||
        //     !selectedFinalApprovalIssueEmail.value || selectedFinalApprovalIssueEmail.value.length === 0 ||
        //     !selectedSuppOrDept.value || !(selectedVendor.value || selectedissueuser.value || selectedissueuser.value.length === 0))
        // {

        Issuerimages.value.forEach(image => {
        data.append('NCCategoryImgFiles', image.file);
        });

        IssuerFileNC.value.forEach(files => {
            data.append('NCCategoryFiles', files.file);
        });

        const combined = [
            ...(selectedPICIssuerAuthotizeMail.value ? selectedPICIssuerAuthotizeMail.value.map(item => ({
                ...item,
                UserLevel: 'PIC'
            })) : []),
            ...(selectedFinalApprovalIssueEmail.value ? selectedFinalApprovalIssueEmail.value.map(item => ({
                ...item,
                UserLevel: 'Approval'
            })) : []),
            ...(selectedissueuser.value ? selectedissueuser.value.map(item => ({
                ...item,
                UserLevel: 'IssueUser'
            })) : []),
            ...(selectedMailTocc.value ? selectedMailTocc.value.map(item => ({
                ...item,
                UserLevel: 'MailToCC'
            })) : []),

        ];

        const uniqueData = new Map();
        combined.forEach(item => {
            const key = `${item.id}-${item.UserLevel}`;  
            if (!uniqueData.has(key)) {
                uniqueData.set(key, item);
            }
        });

        // Masukkan ke FormData
        let index = 0;
        uniqueData.forEach(item => {
            data.append(`IssueFeedBackEmailRecipients[${index}].UseID`, item.id);
            data.append(`IssueFeedBackEmailRecipients[${index}].UseNam`, item.UseNam);
            data.append(`IssueFeedBackEmailRecipients[${index}].UseEmail`, item.UseEmail);
            data.append(`IssueFeedBackEmailRecipients[${index}].UserLevel`, item.UserLevel);
            console.log(`IssueFeedBackEmailRecipients[${index}]`, item.id, item.UseNam, item.UseEmail, item.UserLevel);
            index++;
        });


            issendemail = false;
            data.append('IssueStatus', 'DRAFT-SUBMIT');
            data.append('MainStatus', "CAR RAISE");
            data.append('FlowStatus', "RAISE CAR");
            data.append('mailactionType', "NewFormSaveAsDraft");
            url= 'dnf/ProcessSubmit';
        }
    // }

    if (userAction.value === 'RECEIVER-ACT' && ['ISSUED', 'ISSUED-REJECT', 'ISSUED-APPEAL'].includes(IssueStatus.value) 
    && (buttonTextSaveAsDraft.value == 'Save As Draft')){
        
        // let issuestts = "";
        // if(!isHaveImmActRecDetail.value || !isHaveCostPerPc.value|| !isHaveActionResult.value
        // //|| !isHaveImmActAtch.value
        // || !isRootCauseSelected.value|| !isHaveRootCauseDet.value|| !isProcessGroupSelected.value
        // //|| !isHaveRootCauseAtch.value
        // || !isHaveCorrectiveAct.value
        // //|| !isHaveCorrectiveActAtch.value
        // || !isEffectiveDateSelected.value){
        //     issendemail = false;
        //     issuestts =  'ISSUED';
        //     if(IssueStatus.value == 'ISSUED-REJECT'){
        //         issuestts =  'ISSUED-REJECT';
        //     }
        // }
        // else{
        //     issuestts =  'ACTION-ISSUED';
        // }
        let issuestts = "";
        if(hasReceiverApproval)
        {
            let issuestts = "";
          issendemail = false;
            issuestts =  'ISSUED';
            data.set('buttonText','Save as Draft');
            if(IssueStatus.value == 'ISSUED-REJECT'){
                issuestts =  'ISSUED-REJECT';
            }
        
        data.append('IssueStatus', issuestts);
        data.append('useraction', "RECEIVER-APPROVAL");
        }  
        else if(hasIssuerApproval)
        {
            data.append('IssueStatus', 'ANALYZE');
            data.append('MainStatus', "OPEN");
        }
        else if(hasVerification)
        {
            data.append('IssueStatus', 'REVIEW');
            data.append('MainStatus', "PENDING APPROVAL");
        }else{
            data.append('IssueStatus', 'COMPLETE');
            data.append('MainStatus', "CLOSED");
        }
        if(buttonTextSaveAsDraft.value == "Save As Draft" && ['ISSUED', 'ISSUED-REJECT', 'ISSUED-APPEAL'].includes(IssueStatus.value)){
            url= 'dnf/ReceiverActionUpdate';
            data.append('mailWStatus', "ISSUED");
            data.append('sendmailUserAction', "Supllier Action Update");
            data.append('mailactionType', "ReceiverActionUpdate");
        }

        data.append('IssueStatus', issuestts);
        data.append('ImmActRecDetail', ImmActRecDetail.value !== undefined && ImmActRecDetail.value !== null ? ImmActRecDetail.value : '');
        data.append('CostPC', CostPC.value !== undefined ? (CostPC.value?.toString() || '') :null );
        data.append('Curency', CurencySelected.value !== undefined ? (CurencySelected.value?.id?.toString() || '') : null);
        data.append('ActionResult', ActionResult.value !== undefined ? (ActionResult.value?.toString() || '') :null );
        data.append('rootcause', SelectedRootCause.value !== undefined ? (SelectedRootCause.value?.id?.toString() || '') : null);
        data.append('RootCauseDetail', RootCauseDet.value !== undefined && RootCauseDet.value !== null ? RootCauseDet.value : '');
        data.append('procecessGrpCode', ProcessGroupSelected.value !== undefined ? (ProcessGroupSelected.value?.id?.toString() || '') : null);
        data.append('correctiveAct', CorrectiveAct.value !== undefined && CorrectiveAct.value !== null ? CorrectiveAct.value : '');
        let formattedDate = EffectiveDate.value;
        if(formattedDate){
            formattedDate = EffectiveDate.value?.toISOString();
            data.append('EffectiveDate', formattedDate);
        }
        data.append('FlowStatus', "RECEIVER");
        data.append('Comment', ActionComment.value !== undefined && ActionComment.value !== null ? ActionComment.value : '');
        ReceveiverImmediteActimages.value.forEach(image => {
            data.append('immediteActReceiverImgFiles', image.file);
        });
        ReceiverFileImmedieteAct.value.forEach(files => {
            data.append('immediteActReceiverFiles', files.file);
        });

        ReceveiverRootCauseimages.value.forEach(image => {
            data.append('rootCauseReceiverImgFiles', image.file);
        });
        ReceiverFileRootCause.value.forEach(files => {
            data.append('rootCauseReceiverFiles', files.file);
        });

        ReceveiverCorrectiveActimages.value.forEach(image => {
            data.append('correctiveActReceiverImgFiles', image.file);
        });
        ReceiverFileCorrectiveAct.value.forEach(files => {
            data.append('correctiveActReceiverFiles', files.file);
        });

       
    }
    if(url != ''){
    
        var result = await store.dispatch(url, data);
        if(result){
            if(result.success ==true){
                if(!FormNumber.value){
                    data.set('FormNumber', result.content);
                }
                if(issendemail == true){
                    let urlsendemail= 'sms/sendemail';
                    var sendmailresult = await store.dispatch(urlsendemail, data);
                    if(sendmailresult){
                        if(sendmailresult.success ==true){
                            if(!sendmailresult.message){
                                toast.success("Mail notif Sent");
                            }
                            else{
                                toast.warning(sendmailresult.message);
                            }
                        }
                        else{
                            toast.warning(sendmailresult.message);
                        }
                    }
                }

                Swal.fire({
                    title: 'Success!',
                    text: result.message,
                    icon: 'success',
                    confirmButtonText: 'OK',
                    allowOutsideClick: false 
                }).then((result) => {
                    if (result.isConfirmed) {
                        navigateHome();
                    }
                });
            }
            else{
                toast.error(result.message);
            }
        }
    }
}

const SubmitRejectOrVoid = async () => {
    if(selectedRejectReason.value?.id == null ){
        return toast.warning('Please Selected Reason')
    }
    else if(RejectRemark.value == null || '' && isRejectRemarkVisible){
        return toast.warning('Please Enter Your Reason')
    }

    const data = new FormData();
    let url = '';
    await GetTableMappingFieldName();
    data.append('FormType', FormType.value?.id);
    data.append('FormNumber', FormNumber.value !== undefined ? FormNumber.value : null);
    data.append('UserId', store.getters['auth/getUserId']);
    data.append('UserName', store.getters['auth/getUserName']);
    data.append('UserPlant', store.getters['auth/getUserPlant']);
    data.append('IssueType', selectedNCStatus.value);
   
    data.append('buttonText',RejectOrVoid.value !==undefined && RejectOrVoid.value !== null ? RejectOrVoid.value : '');
    
    let dynamicIndex = 0;
    Object.entries(dynamicModels.value).forEach(([key, { value, fieldType }]) => {
    let fieldValue = value;

    if (typeof value === 'object' && value !== null && value !== '') {
      if (value.label !== undefined) {
        fieldValue = value.label;
      } else if (value instanceof Date) {
        fieldValue = value.toISOString();
      } else if (value.value !== undefined) {
        fieldValue = value.value;
      }
    }
    
    const fieldMapping = TableMappingFieldName.value.find(
    f => f.FieldName === key
  )

    if (fieldValue !== undefined && fieldValue !== null && fieldValue !== '') {
      data.append(`DynamicParameters[${dynamicIndex}].FieldName`, fieldMapping.FieldName);
      data.append(`DynamicParameters[${dynamicIndex}].FieldValue`, fieldValue);

      dynamicIndex++;
    }
    });
     await GetDynamicFlowConfiguration();
    const hasRaiseCar = DynamicFlow.value.some(item => item.FormType === FormType.value?.id && item.flow.map(f => f.trim()).includes("RAISE CAR"));
    const hasDisposition = DynamicFlow.value.some(item => item.FormType === FormType.value?.id && item.flow.map(f => f.trim()).includes("DISPOSITION"));
    const hasCarIssued = DynamicFlow.value.some(item => item.FormType === FormType.value?.id && item.flow.map(f => f.trim()).includes("CAR ISSUED"));
    const hasReceiver = DynamicFlow.value.some(item => item.FormType === FormType.value?.id && item.flow.map(f => f.trim()).includes("RECEIVER"));
    const hasReceiverApproval = DynamicFlow.value.some(item => item.FormType === FormType.value?.id && item.flow.map(f => f.trim()).includes("RECEIVER APPROVAL"));
    const hasIssuerApproval = DynamicFlow.value.some(item => item.FormType === FormType.value?.id && item.flow.map(f => f.trim()).includes("ISSUER APPROVAL"));
    const hasVerification = DynamicFlow.value.some(item => item.FormType === FormType.value?.id && item.flow.map(f => f.trim()).includes("VERIFICATION"));
    if (['SUBMITED', 'RE-SUBMIT', 'RE-SUBMIT-APPEAL'].includes(IssueStatus.value) && userAction.value === 'ACKNOWLEDGE' && RejectOrVoid.value == "REJECT"){
        url = 'dnf/issuerMgrReject';
        data.append('IssueStatus', 'OPEN');

        data.append('mailWStatus', "ISSUER-MGR-REJECT");
        data.append('mailactionType', "IssuerMgrReject");
        data.append('sendmailUserAction', "Reject (ISSUER MGR)");
        data.append('useraction', "EDIT");
        data.append('FlowStatus', "RAISE CAR");
    }
    else if (['SUBMITED', 'RE-SUBMIT', 'RE-SUBMIT-APPEAL'].includes(IssueStatus.value) && userAction.value === 'ACKNOWLEDGE' && RejectOrVoid.value == "VOID"){
        url = 'dnf/issuerMgrVoid';
        data.append('IssueStatus', 'VOID');

        data.append('mailWStatus', "ISSUER-MGR-VOID");
        data.append('mailactionType', "IssuerMgrVoid");
        data.append('sendmailUserAction', "VOID (ISSUER MGR)");
        data.append('useraction', "PREVIEW");
        data.append('FlowStatus', "RAISE CAR");
    }
    else if(['PDA-DECISION', 'PDA-DECISION-APPEAL'].includes(IssueStatus.value) && userAction.value =="PDA-APPROVAL" && RejectOrVoid.value == "REJECT"){
        url = 'dnf/pdaActionReject';
        if(hasDisposition){
            data.append('IssueStatus', 'OPEN-REJECT');
        }else{
            data.append('IssueStatus', 'SUBMITED-REJECT');
        }

        data.append('mailWStatus', "PDA-REJECT");
        data.append('mailactionType', "pdaIssueReject");
        data.append('sendmailUserAction', "Reject (PDA)");
        data.append('useraction', "PDA-DECISION");
    }
    else if(['PDA-DECISION', 'PDA-DECISION-APPEAL'].includes(IssueStatus.value) && userAction.value =="PDA-APPROVAL" && RejectOrVoid.value == "VOID"){
        url = 'ism/pdaActionVoid';
        data.append('IssueStatus', 'VOID');

        data.append('mailWStatus', "CAR-ISSUING-VOID");
        data.append('mailactionType', "CARISSUINGVOID");
        data.append('sendmailUserAction', "VOID (CAR ISSUED)");
        data.append('FlowStatus', "CAR ISSUED");
        data.append('useraction', "PDA-DECISION");
    } 
    else if(['ISSUED', 'ISSUED-REJECT', 'ISSUED-APPEAL'].includes(IssueStatus.value) && userAction.value =="RECEIVER-ACT" && RejectOrVoid.value == "APPEAL"){
        url = 'dnf/ReceiverActionAppeal';
        data.append('IssueStatus', 'SUBMITED-APPEAL');

        data.append('mailWStatus', "RECEIVER-PIC-APPEAL");
        data.append('mailactionType', "ReceiverIssueAppeal");
        data.append('sendmailUserAction', "Appeal (Supplier)");
        data.append('useraction', "EDIT");
        data.append('FlowStatus', "RECEIVER");
    }
    else if(IssueStatus.value === 'ISSUED' && userAction.value =="RECEIVER-ACT" && RejectOrVoid.value == "REJECT"){
        url = 'dnf/ReceiverActionReject';
        data.append('IssueStatus', 'OPEN');

        data.append('mailWStatus', "RECEIVER-PIC-REJECT");
        data.append('mailactionType', "ReceiverIssueReject");
        data.append('sendmailUserAction', "Reject (Supplier)");
    }
    else if(IssueStatus.value === 'ACTION-ISSUED' && userAction.value =="RECEIVER-APPROVAL" && RejectOrVoid.value == "REJECT"){
        url = 'dnf/ReceiverMngReject';
        if(hasReceiver){
            data.append('IssueStatus', 'ISSUED-REJECT');
        }else if(hasCarIssued){
           data.append('IssueStatus', 'PDA-DECISION');
        }else if(hasDisposition){
            data.append('IssueStatus', 'OPEN-REJECT');
        }else{
            data.append('IssueStatus', 'SUBMITED-REJECT');
        }
        //data.append('IssueStatus', 'ISSUED');

        data.append('mailWStatus', "RECEIVER-MNG-REJECT");
        data.append('mailactionType', "ReceiverMngReject");
        data.append('sendmailUserAction', "Reject (Supplier)");
        data.append('FlowStatus', "RECEIVER APPROVAL");
        data.append('useraction', "RECEIVER-ACT");
    }
    else if( IssueStatus.value === 'ANALYZE' && userAction.value =="PDA-REVIEW" && RejectOrVoid.value == "REJECT"){
        url = 'dnf/PDAReviewerReject';
        //data.append('IssueStatus', 'REJECT');
        if(hasReceiver){
            data.append('IssueStatus', 'ISSUED-REJECT');
        }else if(hasCarIssued){
           data.append('IssueStatus', 'PDA-DECISION');
        }else if(hasDisposition){
            data.append('IssueStatus', 'OPEN-REJECT');
        }else{
            data.append('IssueStatus', 'SUBMITED-REJECT');
        }

        data.append('mailWStatus', "PDA-REVIEW-REJECT");
        data.append('mailactionType', "PDAReviewerReject");
        data.append('sendmailUserAction', "Reject (PDA Review)");
        data.append('useraction', "RECEIVER-ACT");
        data.append('FlowStatus', "ISSUER APPROVAL");
    } 
    else if( IssueStatus.value === 'ANALYZE' && userAction.value =="PDA-REVIEW" && RejectOrVoid.value == "VOID"){
        url = 'dnf/PDAReviewerVoid';
        data.append('IssueStatus', 'VOID');

        data.append('mailWStatus', "PDA-REVIEW-REJECT");
        data.append('mailactionType', "PDAReviewerVoid");
        data.append('sendmailUserAction', "VOID (PDA Review)");
        data.append('FlowStatus', "ISSUER APPROVAL");
    } 
    else if( IssueStatus.value === 'REVIEW' && userAction.value =="REVIEWER-ACTION" && RejectOrVoid.value == "REJECT"){
        url = 'dnf/ReviewerReject';
        if(hasDisposition){
        data.append('IssueStatus', 'NOT EFFECTIVE');
        data.append('MainStatus', 'CLOSED')
        }else{
            data.append('IssueStatus', 'SUBMITED-REJECT');
            data.append('MainStatus', 'CAR RAISE')
        }
        data.append('mailWStatus', "ISSUER-REVIEW-REJECT");
        data.append('mailactionType', "ReviewerReject");
        data.append('sendmailUserAction', "REJECT (Issue Reviewer)");
        data.append('useraction', "PDA-DECISION");
        data.append('FlowStatus', "VERIFICATION");
    } 
    else if( ['SUBMITED-APPEAL', 'SUBMITED-REJECT'].includes(IssueStatus.value) && userAction.value =="EDIT" && RejectOrVoid.value == "VOID"){
        url= 'dnf/issuerVoid';
        data.append('IssueStatus', 'VOID');

        data.append('mailWStatus', "ISSUER-VOID");
        data.append('mailactionType', "issuerUpdate");
        data.append('sendmailUserAction', "VOID (ISSUER)");
        data.append('useraction', "PREVIEW");
        data.append('FlowStatus', "RAISE CAR");
    } 
    else if (isSpAdminVoid.value === true && RejectOrVoid.value === 'VOID' && !['NEW', 'DRAFT-SUBMIT'].includes(IssueStatus.value)) {
        url = 'ism/issuerMgrVoid';
        data.append('IssueStatus', 'VOID');

        data.append('mailWStatus', "ISSUER-MGR-VOID");
        data.append('mailactionType', "IssuerMgrVoid");
        data.append('sendmailUserAction', "VOID (SP ADMIN)");
        data.append('FlowStatus', "RAISE CAR");
        data.append('useraction', "PREVIEW");
        
    }
    if( selectedRejectReason.value?.id !== "OTHERS"){
        data.append('rejectReason', selectedRejectReason.value !== undefined ? selectedRejectReason.value?.id : null);
    }
    else{
        data.append('rejectReason', RejectRemark.value !== undefined ? RejectRemark.value : null);
    }
    
    
    if(url !== ''){
        const result = await store.dispatch(url, data);
        if (result && result.success) {
            modalReject.value.hide();

            let urlsendemail= 'sms/sendemail';
            var sendmailresult = await store.dispatch(urlsendemail, data);
            if(sendmailresult){
                if(sendmailresult.success ==true){
                    if(!sendmailresult.message){
                        toast.success("Mail notif Sent");
                    }
                    else{
                        toast.warning(sendmailresult.message);
                    }
                }
                else{
                    toast.warning(sendmailresult.message);
                }
            }

            Swal.fire({
                title: 'Success!',
                text: result.message,
                icon: 'success',
                confirmButtonText: 'OK',
                allowOutsideClick: false 
            }).then((result) => {
                if (result.isConfirmed) {
                    navigateHome();
                }
            });
        } else {
            toast.error('An error occurred while rejecting the item.', { closeOnClick: false });
        }
    }
};

const openModalreject = async (btnsource) => {
    Rejectoptions.value = [];
    if(btnsource == 'Reject'){
        const resonforReject= await getReason('REJECTION');
        if(resonforReject){
            Rejectoptions.value = resonforReject.map((item, index) => ({
                id: item, 
                text: item
            }));
            Rejectoptions.value.push({ id: 'OTHERS', text: 'OTHERS' });
        }
        RejectOrVoid.value = "REJECT";
    }
    else if(btnsource == 'Appeal'){
        const resonforReject= await getReason('APPEAL');
        if(resonforReject){
            Rejectoptions.value = resonforReject.map((item, index) => ({
                id: item, 
                text: item
            }));
            Rejectoptions.value.push({ id: 'OTHERS', text: 'OTHERS' });
        }
        RejectOrVoid.value = "APPEAL";
    }
    else{
        const resonforReject= await getReason('VOID');
        if(resonforReject){
            Rejectoptions.value = resonforReject.map((item, index) => ({
                id: item, 
                text: item
            }));
            Rejectoptions.value.push({ id: 'OTHERS', text: 'OTHERS' });
        }
        RejectOrVoid.value = "VOID";
    }
    modalReject.value.show();
};

const GetData = async () => {
    
    var colmn = [{
        data: 'FormNo',
        name: null,
        searchable: true,
        orderable: true,
        search: {
            value: FormNumber.value !== undefined ? FormNumber.value : null,
            regex: 'false',
        },
    }];
    var order = [{
        column: 0,
        dir: 'asc',
    }];

    var payload = {
        Plant: store.getters['auth/getUserPlant'],
        columns: colmn,
        order: order,
        deptAuthList: DeptAuth.value,
        productAuthList: productAuthorize.value,
    };
    var result = await store.dispatch('dnf/GetDataReport', payload);
    if(result){
        result = JSON.parse(result.data);
        if(result.success ==true){
            result = result.content;
            if(result.maindata.length > 0){
                // await GetTableMappingFieldName();
                const mainData = result.maindata[0];

                const lowerMainData = {};
        Object.keys(mainData).forEach(key => {
          lowerMainData[key.toLowerCase()] = mainData[key];
        });
        const formTypeLower = lowerMainData.formtype?.toLowerCase() || '';
        // console.log('FieldNameForModel:', selectedField.FieldNameForModel);
        console.log('dynamicModels:', dynamicModels.value);
      Object.keys(dynamicModels.value).forEach(FieldNameForModel => {
      
  const lowerFieldName = FieldNameForModel.toLowerCase();
 
  GetDynamicFormConfiguration();
  
  const fieldConfig = DynamicFormData.value.filter(
    f => f.FieldNameForModel.toLowerCase() === lowerFieldName && f.FormType.toLowerCase() === formTypeLower
  );
//   const fieldMapping = TableMappingFieldName.value.find(
//     f => f.UIDisplay.toLowerCase() === lowerFieldName
//   )
//   const RealFealdname = fieldMapping.FieldName.toLowerCase()
  // Jika konfigurasi ada, assign opsi untuk field (misalnya dropdown)
//   if(fieldConfig !)
if (fieldConfig?.length) {
  if (fieldConfig[0].FieldElement == "Dropdown" && fieldConfig[0].FieldType != "datetime"){
    dynamicModels.value[FieldNameForModel].options = getOptions(fieldConfig[0], FieldNameForModel);
  

  if (lowerMainData.hasOwnProperty(lowerFieldName )) {
      const foundOption = dynamicModels.value[FieldNameForModel].options.find(opt => {
        return opt.id === lowerMainData[lowerFieldName];
      });
    
   if(foundOption != null && foundOption != undefined){
        // dynamicModels.value[fieldName].value = foundOption;
        dynamicModels.value[FieldNameForModel].value = foundOption;
        }
     else {
      dynamicModels.value[FieldNameForModel].value = lowerMainData[lowerFieldName];

    }
    }
  } else {
        // dynamicModels.value[fieldName].value = lowerMainData[lowerFieldName];
        // dynamicModels.value[fieldMapping.FieldName].value = lowerMainData[lowerFieldName];
        dynamicModels.value[FieldNameForModel].value = lowerMainData[lowerFieldName];
    }
}
});


                IssueFeedbackdata.value = { ...result.maindata[0] };
                if(NcWhyContent.value && NcWhyContent.value[0]){
                    NcWhyContent.value[0].whyDesc = IssueFeedbackdata.value?.ncReason;
                }

                const formTypeId = result.maindata[0].formType;
                const FTOption = FormTypeoptions.value.find(option => option.id === formTypeId);
                if (!FTOption) {
                    const newopt = { id: formTypeId, text: `${formTypeId}` };
                    FormTypeoptions.value.push(newopt);
                    FormType.value = newopt;
                } else {
                    FormType.value = FTOption;
                }

                FormNumber.value = result.maindata[0].formNo;
                DetectionDate.value = new Date(result.maindata[0].detectionDate);
                
                const productId = result.maindata[0].product;
                const product = Productoptions.value.find(option => option.id === productId);
                if (!product) {
                    const newProduct = { id: productId, text: `${productId}` };
                    Productoptions.value.push(newProduct);
                    selectedProduct.value = newProduct;
                } else {
                    selectedProduct.value = product;
                }

                const cartypeid = result.maindata[0].statusOfFinding;
                if(cartypeid){
                    const cartype = StatusOfFindingoptions.value.find(option => option.id === cartypeid);
                    if (!cartype) {
                        const opt = { id: cartypeid, text: `${cartypeid}` };
                        StatusOfFindingoptions.value.push(opt);
                        selectedStatusOfFinding.value = opt;
                    } else {
                        selectedStatusOfFinding.value = cartype;
                    }
                }
                else{
                    const opt = { id: "", text: "" };
                    StatusOfFindingoptions.value.push(opt);
                    selectedStatusOfFinding.value = opt;
                }

                const modelId = result.maindata[0].model;
                const model = Modeloptions.value.find(option => option.id === modelId);
                if (!model) {
                    const newmodel = { id: modelId, text: `${modelId}` };
                    Modeloptions.value.push(newmodel);
                    selectedModel.value = newmodel;
                } else {
                    selectedModel.value = model;
                }

                const materialTypeId = result.maindata[0].materialType;
                const MESDesc = result.maindata[0].mesDesc;
                const materialType = MatTypeoptions.value.find(option => option.id === materialTypeId);
                if (!materialType) {
                    const newmaterialType = { id: materialTypeId, text: `${materialTypeId+ ` - ` + MESDesc}` };
                    MatTypeoptions.value.push(newmaterialType);
                    selectedMatType.value = newmaterialType;
                } else {
                    selectedMatType.value = materialType;
                }

                const materialcode = result.maindata[0].materialCode;
                const materialdesc = result.maindata[0].materialDesc;
                const materialopt = MatCodeoptions.value.find(option => option.id === materialcode);
                if (!materialopt) {
                    // Build a synthetic option that matches the shape produced by
                    // GetMaterial() so the watch's auto-fill logic (which reads
                    // newMatCode.product / matgrp / materialtype / materialdesc)
                    // works consistently for both NEW and loaded issues.
                    const label = `${materialcode} - ${materialdesc}`;
                    const newmaterialopt = {
                        id: materialcode,
                        label: label,
                        text: label,
                        desc: materialdesc,
                        materialdesc: materialdesc,
                        product: productId,
                        matgrp: modelId,
                        materialtype: materialTypeId,
                        materialType: materialTypeId
                    };
                    MatCodeoptions.value.push(newmaterialopt);
                    selectedMatCode.value = newmaterialopt;
                } else {
                    selectedMatCode.value = materialopt;
                }
                MatCodeDesc.value = materialdesc;

                NcQty.value = result.maindata[0].ncQty;
                SamplingCheck.value = result.maindata[0].samplingCheck;
                NcRatio.value = result.maindata[0].ncRatio;
                
                if(['SUBMITED', 'SUBMITED-REJECT', 'SUBMITED-APPEAL','RE-SUBMIT-APPEAL','NEW'].includes(IssueStatus.value) && isUserStatusAuth.value && ["EDIT","ACKNOWLEDGE","DRAFT-SUBMIT"].includes(userAction.value)){
                    await GetVendor();
                }
               const deptId = result.maindata[0].dept;
                             const deptdesc = result.maindata[0].deptName;
                             const deptOpt = SuppOrDeptoptions.value.find(option => option.id?.toUpperCase() === deptId?.toUpperCase());
                             if (!deptOpt && result.maindata[0].status !== "DRAFT-SUBMIT") {
                                 const newdeptOpt = { id: deptId, text: `${deptId+ ` - ` + deptdesc}` };
                                 SuppOrDeptoptions.value.push(newdeptOpt);
                                 selectedSuppOrDept.value = newdeptOpt;
                             } else {
                                 selectedSuppOrDept.value = deptOpt;
                             }
                if(result.maindata[0].sourceofSupply == "Vendor"){
                    const vendorId = result.maindata[0].vendorCode;
                    const vendordesc = result.maindata[0].vendorDesc;
                    if(vendorId && vendordesc)
                    {
                        const vendorOpt = Vendoroptions.value.find(option => option.id === vendorId);
                        if (!vendorOpt) {
                            const newvendorOpt = { id: vendorId, text: `${vendorId+ ` - ` + vendordesc}`,vendDesc:`${vendordesc}` };
                            Vendoroptions.value.push([newvendorOpt]);
                            selectedVendor.value = newvendorOpt;
                        } else {
                            selectedVendor.value = vendorOpt;
                        }
                    }
                }

                const SourceOfSupplyId = result.maindata[0].sourceofSupply;
                const SourceOfSupply = SourceOfSupplyOptions.value.find(option => option.id?.toUpperCase() === SourceOfSupplyId?.toUpperCase());
                if (!SourceOfSupply && result.maindata[0].status !== "DRAFT-SUBMIT" && SourceOfSupplyId !== null) {
                    const newSourceOfSupply = { id: SourceOfSupplyId, text: `${SourceOfSupplyId}` };
                    SourceOfSupplyOptions.value.push(newSourceOfSupply);
                    selectedSourceOfSupply.value = newSourceOfSupply;
                } else {
                    selectedSourceOfSupply.value = SourceOfSupply;
                }
               
                const PlantAbbreviation = result.maindata[0].plantAbbreviation;
                const SourcePlantId = result.maindata[0].teamSeaPlant;
                const SourcePlant = SourcePlantOptions.value.find(option => option.id?.toUpperCase() === SourcePlantId?.toUpperCase());
                if (!SourcePlant && result.maindata[0].status !== "DRAFT-SUBMIT" && SourcePlantId !== null) {
                    const newSourcePlant = { id: SourcePlantId, text: `${SourcePlantId} - ${PlantAbbreviation}` };
                    SourcePlantOptions.value.push(newSourcePlant);
                    selectedSourcePlant.value = newSourcePlant;
                } else {
                    selectedSourcePlant.value = SourcePlant;
                }

                TotQty.value = result.maindata[0].tttlQty;
                const ttlQtyUomId = result.maindata[0].tttlQtyUOM;
                const ttlQtyUomOpt = TtlQtyUOMoptions.value.find(option => option.id === ttlQtyUomId);
                if (!ttlQtyUomOpt) {
                    const newttlQtyUomOpt = { id: ttlQtyUomId, text: `${ttlQtyUomId}` };
                    TtlQtyUOMoptions.value.push(newttlQtyUomOpt);
                    selectedTtlQtyUOM.value = newttlQtyUomOpt;
                } else {
                    selectedTtlQtyUOM.value = ttlQtyUomOpt;
                }

                AffectedCavity.value = result.maindata[0].affectedCavity;
                selectedNCStatus.value = result.maindata[0].issueType;

                const ncCode = result.maindata[0].ncCode;
                const ncCategory = result.maindata[0].ncCategory;
                const ncReason = result.maindata[0].ncReason;
                const ncCatissuerOpt = NCCategoryoptions.value.find(option => option.id === (ncCode+'_'+ncCategory));
                if (!ncCatissuerOpt) {
                    const newncCatissuerOpt = { id: `${ncCode +`_`+ ncCategory}`, text: `${ncCategory +` - `+ ncReason}`, ncCode: `${ncCode}`, ncCategory: `${ncCategory}`, ncReason: `${ncReason}` };
                    NCCategoryoptions.value.push(newncCatissuerOpt);
                    selectedNCCategory.value = newncCatissuerOpt;
                } else {
                    selectedNCCategory.value = ncCatissuerOpt;
                }
                NCDescription.value = result.maindata[0].ncDescription;

                IssueBy.value = (result.maindata[0].issueBy + ' - ' + result.maindata[0].issueByName);
                IssueOn.value = moment(result.maindata[0].issueDate).format('DD-MM-YYYY HH:mm:ss');
                IssueerComment.value = result.maindata[0].issueByComment;

                AcknowledgeComment.value = result.maindata[0].acknowledgeByComment;

                if (userAction.value === 'PDA-DECISION' && ['OPEN', 'OPEN-REJECT', 'OPEN-APPEAL'].includes(IssueStatus.value) && isUserStatusAuth.value ){
                    await getImmidateActionList();
                }

                const pdaImmActid = result.maindata[0].pdaActionImmAct;
                const pdaActionImmActOpt = ImmediteActCatPDAoptions.value.find(option => option.id === pdaImmActid);
                if(pdaImmActid){
                    if (!pdaActionImmActOpt) {
                        const newpdactOpt = { id: pdaImmActid, text: `${pdaImmActid}` };
                        ImmediteActCatPDAoptions.value.push(newpdactOpt);
                        selectedImmediteActCatPDA.value = newpdactOpt;
                        SelectedImmedieteActReceiver.value = newpdactOpt;
                    } else {
                        selectedImmediteActCatPDA.value = pdaActionImmActOpt;
                        SelectedImmedieteActReceiver.value = pdaActionImmActOpt;
                    }
                }
                PDADecComment.value = result.maindata[0].pdaActionComment;
                PDAAprovalComment.value = result.maindata[0].pdaAprovalComment;
                if(['PDA-DECISION', 'PDA-DECISION-APPEAL'].includes(IssueStatus.value) && userAction.value === "PDA-APPROVAL"){
                    PDAAprovalComment.value = '';
                }

                ImmActRecDetail.value = result.maindata[0].immActRecDetail;
                CostPC.value = result.maindata[0].costPC;
                const curencyid = result.maindata[0].curency;
                const currencyDescription = result.maindata[0].currencyDescription
                const curencyOpt = CurrencyOptions.value.find(option => option.id === curencyid);
                if(curencyid){
                    if (!curencyOpt) {
                        const newOpt = { id: curencyid, text: `${curencyid}`,Desc: `${currencyDescription}`};
                        CurrencyOptions.value.push(newOpt);
                        CurencySelected.value = newOpt;
                    } else {
                        CurencySelected.value = curencyOpt;
                    }
                }
                ActionResult.value = result.maindata[0].actionResult;
                const RecRootCausetid = result.maindata[0].receiveActionRootCause;
                const RecRootCauseOpt = RootCauseoptions.value.find(option => option.id === RecRootCausetid);
                if(RecRootCausetid){
                    if (!RecRootCauseOpt) {
                        const newOpt = { id: RecRootCausetid, text: `${RecRootCausetid}` };
                        RootCauseoptions.value.push(newOpt);
                        SelectedRootCause.value = newOpt;
                    } else {
                        SelectedRootCause.value = RecRootCauseOpt;
                    }
                }
                RootCauseDet.value = result.maindata[0].rootCauseDetail;
                const procGrpid = result.maindata[0].procecessGrpCode;
                const procGrpdesc = result.maindata[0].procecessGrpDesc;
                const procGrpOpt = ProcessGrpOptions.value.find(option => option.id === procGrpid);
                if(procGrpid){
                    if (!procGrpOpt) {
                        const newOpt = { id: procGrpid, text: `${procGrpid + ' - ' + procGrpdesc}`,desc:`${procGrpdesc}` };
                        ProcessGrpOptions.value.push(newOpt);
                        ProcessGroupSelected.value = newOpt;
                    } else {
                        ProcessGroupSelected.value = procGrpOpt;
                    }
                }
                CorrectiveAct.value = result.maindata[0].receiveCorrectiveAct;
                if (result.maindata[0].effectivedate) {
                    EffectiveDate.value = new Date(result.maindata[0].effectivedate);
                }
                
                ActionComment.value = result.maindata[0].receiveActionComment;
                RejectReasonResult.value = result.maindata[0].ReceiveActionRejectReason;
                ActionApprComment.value = result.maindata[0].receiveAprovalComment;
                if(IssueStatus.value === 'ACTION-ISSUED' && userAction.value === "RECEIVER-APPROVAL"){
                    ActionApprComment.value = '';
                }

                if(IssueStatus.value === 'ANALYZE' && userAction.value === "PDA-REVIEW"){
                    PDAReviewComment.value = '';
                }
                else{
                    PDAReviewComment.value = result.maindata[0].pdaReviewComment;
                }

                // Parse FiveWhyOutput (tetap di issueSubmission)
                if (IssueFeedbackdata.value?.fiveWhyOutput) {
                    try {
                        fiveWhyData.value = JSON.parse(IssueFeedbackdata.value.fiveWhyOutput);
                        console.log('FiveWhy Data loaded:', fiveWhyData.value);
                    } catch (e) {
                        console.error('Error parsing FiveWhyOutput:', e);
                        fiveWhyData.value = null;
                    }
                } else {
                    fiveWhyData.value = null;
                }

                ReviewComment.value = result.maindata[0].reviewComment;
                ReviewMethod.value = result.maindata[0].reviewMethod;
                await GetWorkFlowHistory(FormNumber.value);
            }
            else{
                toast.error("Data Not Found");
            }

              if (result && result.maindata && result.maindata[0] && result.maindata[0].emailRecipientsList) {
        const emailRecipientsList = result.maindata[0].emailRecipientsList;

         selectedPICIssuerAuthotizeMail.value = PICIssuerAuthotizeMailoptions.value.filter(opt => {
        const userInMainData = emailRecipientsList.filter(user => user.useID === opt.id);
        return userInMainData.some(user => user.userLevel === 'PIC');
        });

        selectedFinalApprovalIssueEmail.value = FinalApprovalIssueEmailoptions.value.filter(opt => {
            const userInMainData = emailRecipientsList.filter(user => user.useID === opt.id);
            return userInMainData.some(user => user.userLevel === 'Approval');
        });

        selectedissueuser.value = issueuseroptions.value.filter(opt => {
            const userInMainData = emailRecipientsList.filter(user => user.useID === opt.id);
            return userInMainData.some(user => user.userLevel === 'IssueUser');
        });

        selectedMailTocc.value = MailToccoptions.value.filter(opt => {
            const userInMainData = emailRecipientsList.filter(user => user.useID === opt.id);
            return userInMainData.some(user => user.userLevel === 'MailToCC');
        });
    }

            if (result && result.maindata[0] && result.maindata[0].dataAtch){
                const NCCatAtch = result.maindata[0].dataAtch.filter(item => item.actionType === "NC Category");
                const RecImActAtch = result.maindata[0].dataAtch.filter(item => item.actionType === "RECEIVER IMMIDIATE ACTION");
                const RootCauseAtch = result.maindata[0].dataAtch.filter(item => item.actionType === "ROOT CAUSE");
                const CorrectvActAtch = result.maindata[0].dataAtch.filter(item => item.actionType === "CORRECTIVE ACTION");
                const ReviewAtch = result.maindata[0].dataAtch.filter(item => item.actionType === "REVIEW");
                
                if(NCCatAtch){
                    if(NCCatAtch.length > 0){
                        const files = await GetFilesAttchment(NCCatAtch);
                        if(files){
                            files.forEach(file => {
                                const base64Content = file.base64Content;
                                const byteCharacters = atob(base64Content);
                                const byteNumbers = new Array(byteCharacters.length);
                                for (let i = 0; i < byteCharacters.length; i++) {
                                    byteNumbers[i] = byteCharacters.charCodeAt(i);
                                }
                                const byteArray = new Uint8Array(byteNumbers);
                                const blob = new Blob([byteArray], { type: file.mimeType});

                                const previewUrl = URL.createObjectURL(blob);
                                const myfile = new File([blob], file.fileName, { type: file.mimeType });
                                const newfile = {
                                    file: myfile,
                                    previewUrl: previewUrl,
                                    fileName: file.fileName,
                                };

                                const fileMimeType = file.mimeType;
                                if (isImage(fileMimeType)) {
                                    Issuerimages.value.push(newfile);
                                } else {
                                    
                                    IssuerFileNC.value.push(newfile)
                                }
                            });
                        }

                        let imagesArray = Issuerimages.value;
                        const fileInputImg = document.getElementById('FlissuerFileInput');
                        if (fileInputImg) {
                            let dataTransfer = new DataTransfer();
                            imagesArray.forEach(image => dataTransfer.items.add(image.file));
                            fileInputImg.files = dataTransfer.files;
                        }

                        let FileArray = IssuerFileNC.value;
                        const InputFile = document.getElementById('FlIssuerNCFile');
                        if (InputFile) {
                            let dataTransfer = new DataTransfer();
                            FileArray.forEach(fl => dataTransfer.items.add(fl.file));
                            InputFile.files = dataTransfer.files;
                        }
                    }
                }

                if(RecImActAtch){
                    if(RecImActAtch.length > 0){
                        const files = await GetFilesAttchment(RecImActAtch);
                        if(files){
                            files.forEach(file => {
                                const base64Content = file.base64Content;
                                const byteCharacters = atob(base64Content);
                                const byteNumbers = new Array(byteCharacters.length);
                                for (let i = 0; i < byteCharacters.length; i++) {
                                    byteNumbers[i] = byteCharacters.charCodeAt(i);
                                }
                                const byteArray = new Uint8Array(byteNumbers);
                                const blob = new Blob([byteArray], { type: file.mimeType});

                                const previewUrl = URL.createObjectURL(blob);
                                const myfile = new File([blob], file.fileName, { type: file.mimeType });
                                const newfile = {
                                    file: myfile,
                                    previewUrl: previewUrl,
                                    fileName: file.fileName,
                                };

                                const fileMimeType = file.mimeType;
                                if (isImage(fileMimeType)) {
                                    ReceveiverImmediteActimages.value.push(newfile);
                                } else {
                                    
                                    ReceiverFileImmedieteAct.value.push(newfile)
                                }
                            });
                        }

                        let imagesArray = ReceveiverImmediteActimages.value;
                        const fileInputImg = document.getElementById('FlrecieverImgImmediteAct');
                        if (fileInputImg) {
                            let dataTransfer = new DataTransfer();
                            imagesArray.forEach(image => dataTransfer.items.add(image.file));
                            fileInputImg.files = dataTransfer.files;
                        }

                        let FileArray = ReceiverFileImmedieteAct.value;
                        const InputFile = document.getElementById('FlrecieverFlImmediteAct');
                        if (InputFile) {
                            let dataTransfer = new DataTransfer();
                            FileArray.forEach(fl => dataTransfer.items.add(fl.file));
                            InputFile.files = dataTransfer.files;
                        }
                    }
                }

                if(RootCauseAtch){
                    if(RootCauseAtch.length > 0){
                        const files = await GetFilesAttchment(RootCauseAtch);
                        if(files){
                            files.forEach(file => {
                                const base64Content = file.base64Content;
                                const byteCharacters = atob(base64Content);
                                const byteNumbers = new Array(byteCharacters.length);
                                for (let i = 0; i < byteCharacters.length; i++) {
                                    byteNumbers[i] = byteCharacters.charCodeAt(i);
                                }
                                const byteArray = new Uint8Array(byteNumbers);
                                const blob = new Blob([byteArray], { type: file.mimeType});

                                const previewUrl = URL.createObjectURL(blob);
                                const myfile = new File([blob], file.fileName, { type: file.mimeType });
                                const newfile = {
                                    file: myfile,
                                    previewUrl: previewUrl,
                                    fileName: file.fileName,
                                };

                                const fileMimeType = file.mimeType;
                                if (isImage(fileMimeType)) {
                                    ReceveiverRootCauseimages.value.push(newfile);
                                } else {
                                    
                                    ReceiverFileRootCause.value.push(newfile)
                                }
                            });
                        }

                        let imagesArray = ReceveiverRootCauseimages.value;
                        const fileInputImg = document.getElementById('FlrecieverImgRootCause');
                        if (fileInputImg) {
                            let dataTransfer = new DataTransfer();
                            imagesArray.forEach(image => dataTransfer.items.add(image.file));
                            fileInputImg.files = dataTransfer.files;
                        }

                        let FileArray = ReceiverFileRootCause.value;
                        const InputFile = document.getElementById('FlrecieverFlRootCause');
                        if (InputFile) {
                            let dataTransfer = new DataTransfer();
                            FileArray.forEach(fl => dataTransfer.items.add(fl.file));
                            InputFile.files = dataTransfer.files;
                        }
                    }
                }

                if(CorrectvActAtch){
                    if(CorrectvActAtch.length > 0){
                        const files = await GetFilesAttchment(CorrectvActAtch);
                        if(files){
                            files.forEach(file => {
                                const base64Content = file.base64Content;
                                const byteCharacters = atob(base64Content);
                                const byteNumbers = new Array(byteCharacters.length);
                                for (let i = 0; i < byteCharacters.length; i++) {
                                    byteNumbers[i] = byteCharacters.charCodeAt(i);
                                }
                                const byteArray = new Uint8Array(byteNumbers);
                                const blob = new Blob([byteArray], { type: file.mimeType});

                                const previewUrl = URL.createObjectURL(blob);
                                const myfile = new File([blob], file.fileName, { type: file.mimeType });
                                const newfile = {
                                    file: myfile,
                                    previewUrl: previewUrl,
                                    fileName: file.fileName,
                                };

                                const fileMimeType = file.mimeType;
                                if (isImage(fileMimeType)) {
                                    ReceveiverCorrectiveActimages.value.push(newfile);
                                } else {
                                    
                                    ReceiverFileCorrectiveAct.value.push(newfile)
                                }
                            });
                        }

                        let imagesArray = ReceveiverCorrectiveActimages.value;
                        const fileInputImg = document.getElementById('FlrecieverImgCorrectiveAct');
                        if (fileInputImg) {
                            let dataTransfer = new DataTransfer();
                            imagesArray.forEach(image => dataTransfer.items.add(image.file));
                            fileInputImg.files = dataTransfer.files;
                        }

                        let FileArray = ReceiverFileCorrectiveAct.value;
                        const InputFile = document.getElementById('FlrecieverFlCorrectiveAct');
                        if (InputFile) {
                            let dataTransfer = new DataTransfer();
                            FileArray.forEach(fl => dataTransfer.items.add(fl.file));
                            InputFile.files = dataTransfer.files;
                        }
                    }
                }

                if(ReviewAtch){
                    if(ReviewAtch.length > 0){
                        const files = await GetFilesAttchment(ReviewAtch);
                        if(files){
                            files.forEach(file => {
                                const base64Content = file.base64Content;
                                const byteCharacters = atob(base64Content);
                                const byteNumbers = new Array(byteCharacters.length);
                                for (let i = 0; i < byteCharacters.length; i++) {
                                    byteNumbers[i] = byteCharacters.charCodeAt(i);
                                }
                                const byteArray = new Uint8Array(byteNumbers);
                                const blob = new Blob([byteArray], { type: file.mimeType});

                                const previewUrl = URL.createObjectURL(blob);
                                const myfile = new File([blob], file.fileName, { type: file.mimeType });
                                const newfile = {
                                    file: myfile,
                                    previewUrl: previewUrl,
                                    fileName: file.fileName,
                                };

                                const fileMimeType = file.mimeType;
                                if (isImage(fileMimeType)) {
                                    Reviewerimages.value.push(newfile);
                                } else {
                                    
                                    ReviewerFiles.value.push(newfile)
                                }
                            });
                        }

                        let imagesArray = Reviewerimages.value;
                        const fileInputImg = document.getElementById('FlImgReview');
                        if (fileInputImg) {
                            let dataTransfer = new DataTransfer();
                            imagesArray.forEach(image => dataTransfer.items.add(image.file));
                            fileInputImg.files = dataTransfer.files;
                        }

                        let FileArray = ReviewerFiles.value;
                        const InputFile = document.getElementById('FlReviewFile');
                        if (InputFile) {
                            let dataTransfer = new DataTransfer();
                            FileArray.forEach(fl => dataTransfer.items.add(fl.file));
                            InputFile.files = dataTransfer.files;
                        }
                    }
                }
            }
            
        }
        else{
            toast.success(result.message);
        }
    }
}

const isImage = (mimeType) => {
    const imageMimeTypes = ['image/jpg','image/jpeg','image/JPG','image/JPEG', 'image/png', 'image/gif', 'image/webp', 'image/bmp', 'image/svg+xml'];
    return imageMimeTypes.includes(mimeType);
};

const GetFilesAttchment = async (data) => {
    const param = data.map(file => ({
        plant: store.getters['auth/getUserPlant'],
        filepath: file.filePath,
        filename: file.oriFileName,
        fileExt: file.fileExt
    }));

    return await store.dispatch('ifbr/GetFilesAttchment', param);
}

const previewFile = async (myfile) => {
    const file = myfile.file;
    const fileType = file.type; 
    const fileURL = URL.createObjectURL(file); 
    
    if (fileType === 'application/pdf' || fileType.startsWith('image/')) {
        window.open(fileURL);
    } else {
        const link = document.createElement('a');
        link.href = fileURL;
        link.download = myfile.fileName || 'downloaded_file';
        link.click();
    }
}

const downloadFile = async (myfile) => {
    const file = myfile.file;
    const fileType = file.type; 
    const fileURL = URL.createObjectURL(file); 
    
    const link = document.createElement('a');
    link.href = fileURL;
    link.download = myfile.fileName || 'downloaded_file';
    link.click();
}

const isPreviewableFile = (file) => {
  const allowedFileTypes = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'];
  const fileExtension = file.fileName.split('.').pop().toLowerCase();
  const allowedExtensions = ['jpg', 'jpeg', 'png', 'gif', 'pdf'];

  return allowedFileTypes.includes(file.mimeType) || allowedExtensions.includes(fileExtension);
};

const GetFormAuthorize = async () => {
    if(store.getters['auth/getUserPlant']){
        const data = {
            plant: store.getters['auth/getUserPlant'],
            userId:store.getters['auth/getUserId'],
            FormId: ['IS_NEW','IS_SUBMITED-EDIT','IS_SUBMITED','IS_SUBMITED','IS_OPEN','IS_OPEN-EDIT','IS_PDA-DECISION','IS_ISSUED','IS_ISSUED-EDIT','IS_ACTION-ISSUED','IS_ISSUED-REJECTED (WA)','IS_ANALYZE','IS_REVIEW'],
        }

        const result = await store.dispatch('common/GetFormAuthorize', data);
        if(result === null){
            router.push({ name: 'unauthorized' }); 
        } 
    }
}

const rowsPerPage = ref(100);
const tableData = ref([]);
const customPaginatorTemplate = ref(`
        FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink
        <span class="p-mx-3">Rows per page: </span>
        <InputText v-model="rowsPerPage" @input="updateRowsPerPage" class="p-ml-2" style="width: 50px;" />
        CurrentPageReport
    `);

  const GetWorkFlowHistory = async (formno) => {
        const data = {
            plant: store.getters['auth/getUserPlant'],
            formno : formno
        }

    const result = await store.dispatch('wlh/GetWorkFlowHistory', data);
    if (result != null) {
        tableData.value = result.map((item) => ({
                ID: item.id,
                role: item.role,
                status: item.status,
                formno: item.formNo,
                performedBy:item.performedBy,
                performedon: item.performedOn
                    ? format(new Date(item.performedOn), 'dd-MM-yyyy HH:mm:ss')
                    : null,
                decision: item.decision,
                comment: item.comment
            }))
        }
    };

    const filters = ref({
            plant: { value: null, matchMode: FilterMatchMode.CONTAINS },
            formno : { value: null, matchMode: FilterMatchMode.CONTAINS },
            status: { value: null, matchMode: FilterMatchMode.CONTAINS },
            role: { value: null, matchMode: FilterMatchMode.CONTAINS },
            performedBy: { value: null, matchMode: FilterMatchMode.CONTAINS },
            performedon: { value: null, matchMode: FilterMatchMode.CONTAINS },
            decision: { value: null, matchMode: FilterMatchMode.CONTAINS },
            comment: { value: null, matchMode: FilterMatchMode.CONTAINS }
        });

// ==== PICASA VIEWER STATE ====
const pvContainer = ref(null);
const pvImage = ref(null);

// transform state
const scale = ref(1);
const minScale = ref(1);     // will be computed on image load/resize
const maxScale = ref(8);
const tx = ref(0);
const ty = ref(0);

// drag state
const isPanning = ref(false);
const startX = ref(0), startY = ref(0);
const startTx = ref(0), startTy = ref(0);

// natural size
const naturalW = ref(0);
const naturalH = ref(0);

// computed style for <img>
const imageStyle = computed(() => ({
  transform: `translate(${tx.value}px, ${ty.value}px) scale(${scale.value})`,
  transformOrigin: '0 0',
  cursor: scale.value > minScale.value ? (isPanning.value ? 'grabbing' : 'grab') : 'default',
  userSelect: 'none',
}));

// utils
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const _rect = () => pvContainer.value?.getBoundingClientRect();

// fit math
const computeFit = () => {
  const r = _rect();
  if (!r || !naturalW.value || !naturalH.value) return 1;
  const sx = r.width / naturalW.value;
  const sy = r.height / naturalH.value;
  return Math.min(sx, sy, 1); // don’t upscale on "Fit"
};

const centerImage = () => {
  const r = _rect(); if (!r) return;
  const W = r.width, H = r.height;
  const w = naturalW.value * scale.value;
  const h = naturalH.value * scale.value;

  if (w <= W) tx.value = (W - w) / 2; else tx.value = clamp(tx.value, W - w, 0);
  if (h <= H) ty.value = (H - h) / 2; else ty.value = clamp(ty.value, H - h, 0);
};

const clampPan = () => {
  const r = _rect(); if (!r) return;
  const W = r.width, H = r.height;
  const w = naturalW.value * scale.value;
  const h = naturalH.value * scale.value;

  if (w <= W) tx.value = (W - w) / 2; else tx.value = clamp(tx.value, W - w, 0);
  if (h <= H) ty.value = (H - h) / 2; else ty.value = clamp(ty.value, H - h, 0);
};

// wheel zoom toward cursor
const onWheel = (e) => {
  const r = _rect(); if (!r) return;
  const cx = e.clientX - r.left;
  const cy = e.clientY - r.top;

  const old = scale.value;
  const factor = e.deltaY < 0 ? 1.2 : 1 / 1.2;
  const next = clamp(old * factor, minScale.value * 0.5, maxScale.value);

  const imgX = (cx - tx.value) / old;
  const imgY = (cy - ty.value) / old;

  tx.value = cx - imgX * next;
  ty.value = cy - imgY * next;
  scale.value = next;

  clampPan();
};

// double-click: toggle Fit ↔ 1:1 at cursor
const onDblClick = (e) => {
  const r = _rect(); if (!r) return;
  const cx = e.clientX - r.left;
  const cy = e.clientY - r.top;
  const target = Math.abs(scale.value - 1) < 0.001 ? minScale.value : 1;
  zoomToPoint(cx, cy, target);
};

const setScale = (target, origin = 'center') => {
  const r = _rect(); if (!r) return;
  let cx = r.width / 2, cy = r.height / 2;
  if (origin && typeof origin === 'object') { cx = origin.x; cy = origin.y; }
  zoomToPoint(cx, cy, clamp(target, minScale.value * 0.5, maxScale.value));
};

const nudgeScale = (mult) => setScale(scale.value * mult, 'center');

const zoomToPoint = (cx, cy, target) => {
  const old = scale.value;
  const imgX = (cx - tx.value) / old;
  const imgY = (cy - ty.value) / old;
  tx.value = cx - imgX * target;
  ty.value = cy - imgY * target;
  scale.value = target;
  clampPan();
};

// drag/pan
const onMouseDown = (e) => {
  isPanning.value = true;
  startX.value = e.clientX; startY.value = e.clientY;
  startTx.value = tx.value;  startTy.value = ty.value;
};
const onMouseMove = (e) => {
  if (!isPanning.value) return;
  tx.value = startTx.value + (e.clientX - startX.value);
  ty.value = startTy.value + (e.clientY - startY.value);
  clampPan();
};
const onMouseUp = () => { isPanning.value = false; };

// when <img> loads
const onImageLoad = () => {
  if (!pvImage.value) return;
  naturalW.value = pvImage.value.naturalWidth;
  naturalH.value = pvImage.value.naturalHeight;
  minScale.value = computeFit();
  scale.value = minScale.value;
  centerImage();
};

const resetImagePosition = () => {
zoomLevel.value = 1;
};

onBeforeMount(async () => {
    if (!store.getters['auth/isLoggedIn']) return;
    await GetFormAuthorize();
});

let _ro;
onMounted(async () => {
    if(store.getters['auth/getUserPlant']){
        await GetSourceOfSupplyOptions()
        await GetDynamicFormConfiguration();
        await GetTableMappingFieldName();
        await GetDynamicFlowConfiguration();
        // await initializeFormTypeDropdownOptions();
        await GetUsr();
        await GetissueUsr();
        await GetissueUsrPIC();
        document.addEventListener('keydown', handleKeydown);
        const ImgAtchExt = await getGlobalsetting('ImgAtchExtension');
        if(ImgAtchExt != null){
            ImgAtchExtension.value = ImgAtchExt.map((item) => item.settingValue);
        }
        const FileAtchExt = await getGlobalsetting('FileAtchExtension');
        if(FileAtchExt != null){
            FileAtchExtension.value = FileAtchExt.map((item) => item.settingValue);
        }
        const rvDtRange= await getGlobalsetting('ReviewDateRange');
        if(rvDtRange){
            ReviewDateRange.value = rvDtRange[0].settingValue;
        }
        const usrSttsAuth= await getUserStatusAuthorize();
        if(usrSttsAuth){
            if (usrSttsAuth.includes('ACTION-ISSUED')) {
                usrSttsAuth.push('ISSUED-REJECTED (WA)');
            }
            if (usrSttsAuth.includes('SUBMITED-EDIT')) {
                // usrSttsAuth.push('SUBMITED');
                usrSttsAuth.push('SUBMITED-REJECT');
                usrSttsAuth.push('SUBMITED-APPEAL');
            }
            if (usrSttsAuth.includes('SUBMITED')) {
                usrSttsAuth.push('RE-SUBMIT');
                usrSttsAuth.push('RE-SUBMIT-APPEAL');
            }
            if (usrSttsAuth.includes('OPEN')) {
                usrSttsAuth.push('OPEN-REJECT');
                usrSttsAuth.push('OPEN-APPEAL');
            }
            if (usrSttsAuth.includes('PDA-DECISION')) {
                usrSttsAuth.push('PDA-DECISION-APPEAL');
            }
            if (usrSttsAuth.includes('ISSUED')) {
                usrSttsAuth.push('ISSUED-REJECT');
                usrSttsAuth.push('ISSUED-APPEAL');
            }
        }
        const StatusOfFindingOption = await getGlobalsetting('StatusOfFindingOption');
        if(StatusOfFindingOption != null){
            StatusOfFindingoptions.value = StatusOfFindingOption.map((item) => {
                return { id: item.settingValue, text: item.settingValue };
            });

            const defaultStatusOfFinding = await getGlobalsetting('defaultStatusOfFinding'); 
            if(defaultStatusOfFinding != null){
                if(defaultStatusOfFinding.length > 0){
                    const defaultselec = StatusOfFindingoptions.value.find(option => option.id === defaultStatusOfFinding[0].settingValue);
                    if (!defaultselec) {
                        const opt = { id: defaultselec, text: `${defaultselec}` };
                        StatusOfFindingoptions.value.push(opt);
                        selectedStatusOfFinding.value = opt;
                    } else {
                        selectedStatusOfFinding.value = defaultselec;
                    }
                }
            }
        }
        
        const numberOfNCWhyReason= await getGlobalsetting('NumberOfNCWhyReason');
        if(numberOfNCWhyReason){
            NumberOfNCWhyReason.value = numberOfNCWhyReason[0].settingValue;
        }
        if(NumberOfNCWhyReason.value && NumberOfNCWhyReason.value > 0 ){
            for(var i = 1 ; i<=NumberOfNCWhyReason.value; i++){
                NcWhyContent.value.push(
                    { whyid: i, whyDesc: '' }
                )
            }
        }

        await GetDataNcTextSentence();

        UserStatusAuth.value = usrSttsAuth;
        if (route.query.formnumber) {
            FormNumber.value = route.query.formnumber
            issueData.value.FormNumber = FormNumber.value
            userAction.value = route.query.useraction
            issueData.value.userAction = userAction.value
        }
        await fetchData();
        
        modalReject.value = new Modal(document.getElementById('rejectModal'));

        // if(isddlCurrencyEnb){
        //     await GetCurrency();
        //     const crcy = Modeloptions.value.find(option => option.id === 'SGD');
        //     if (!crcy) {
        //         const newopt = { id: 'SGD', text: `SGD` };
        //         CurrencyOptions.value.push(newopt);
        //         CurencySelected.value = newopt;
        //     } else {
        //         CurencySelected.value = crcy;
        //     }
        // }

        if(isddlRootCauseReceiverEnabled){
            await getRootCauseList();
        }
        
        // if(isddlProcessGrpEnb){
        //     await getProcessGrp();
        // }

    }
     _ro = new ResizeObserver(() => {
    const wasFit = Math.abs(scale.value - minScale.value) < 0.001;
    minScale.value = computeFit();
    if (wasFit) { scale.value = minScale.value; centerImage(); }
    else { clampPan(); }
  });
  if (pvContainer.value) _ro.observe(pvContainer.value);
});


// watch(
//   [selectedProduct,selectedModel, selectedMatType, selectedMatCode, selectedSuppOrDept],
//   async ([newProduct,newModel,newMatType,newMatCode, newSuppOrDept], [oldProduct,oldModel,oldMatType,oldMatCode, oldSuppOrDept]) => {
//     if(IssueStatus.value == "NEW"){
        
//         if (userInteraction.value) {
//             userInteraction.value = false;

//             if (newProduct !== oldProduct) {
//                 await ddlProduc_onChange();
//             }

//             if(newMatCode){
//                 if (newMatCode !== oldMatCode) {
//                     if (newMatCode?.product !== (selectedProduct.value?.id)) {
//                         selectedProduct.value = Productoptions.value.find(p => p.id === newMatCode?.product) || '';
//                     }

//                     await getModel();
//                     if (newMatCode?.matgrp !== (selectedModel.value?.id)) {
//                         selectedModel.value = Modeloptions.value.find(p => p.id === newMatCode?.matgrp) || '';
//                     }

//                     selectedMatType.value = MatTypeoptions.value.find(p => p.id === newMatCode?.materialType) || '';
//                     MatCodeDesc.value = newMatCode?.desc;
//                 }
//             }
//             else{
//                 MatCodeDesc.value = "";
//             }

//             if (newModel !== oldModel) {
//                 await ddlModel_onChange();
//             }

//             if (newMatType !== oldMatType) {
//                 await ddlMatType_onChange();
//             }
//         }

//         if (newSuppOrDept !== oldSuppOrDept) {
//             if (newSuppOrDept !== 'VEND') {
//                 selectedVendor.value = ''; // Clear selectedVendor if selectedSuppOrDept is not 'VEND'
//             }
//             await GetissueUsr();
//         }

        
//     }
//     else{
//         if(['SUBMITED', 'SUBMITED-REJECT', 'SUBMITED-APPEAL','RE-SUBMIT-APPEAL'].includes(IssueStatus.value) && isUserStatusAuth.value && ["EDIT","ACKNOWLEDGE"].includes(userAction.value)){
//             if (newSuppOrDept !== oldSuppOrDept) {
//             if (newSuppOrDept !== 'VEND') {
//                 if(newSuppOrDept !== '' && oldSuppOrDept != ''){
//                     selectedVendor.value = ''; // Clear selectedVendor if selectedSuppOrDept is not 'VEND'   
//                 }
//             }
//         }

//         }
//         if(isddlCurrencyEnb){
//             await GetCurrency();
//             const crcy = Modeloptions.value.find(option => option.id === 'SGD');
//             if (!crcy) {
//                 const newopt = { id: 'SGD', text: `SGD` };
//                 CurrencyOptions.value.push(newopt);
//                 CurencySelected.value = newopt;
//             } else {
//                 CurencySelected.value = crcy;
//             }
//         }

//         if(isddlRootCauseReceiverEnabled){
//             await getRootCauseList();
//         }
        
//         if(isddlProcessGrpEnb){
//             await getProcessGrp();
//         }
//     }
//   }
// );

watch(IssueFeedbackdata, (newValue) => {
//   console.log('IssueFeedbackdata updated:', newValue);
//   console.log('IssueStatus:', IssueStatus.value);
//   console.log(UserStatusAuth.value)
});


onUnmounted(() => {
    document.removeEventListener('keydown', handleKeydown);
     if (_ro && pvContainer.value) _ro.unobserve(pvContainer.value);
});

const fetchData = async () => {
   
        userAction.value = issueData.value.userAction || 'NEW';

    if ((issueData.value.FormNumber || '') !== '') {
        FormNumber.value = issueData.value.FormNumber || '';

        const FormTypeStatusRange = await getGlobalsetting('FormTypeStatusRange'); 
        if(FormTypeStatusRange != null){
            SetFormTypeStatusRange.value = FormTypeStatusRange[0].settingValue;
        }
        
        if(store.getters['auth/getUserDept'] !== "VEND"){
            await GetSystemDeptVsUser();
            await getProduct();
        }
        else{
            DeptAuth.value.push("VEND");
            productAuthorize.value.push("ALL");
        }
        await GetVendor();
        await GetSystemDeptVsUser()
        await GetPlant();
        await GetData();

    }
    else{
        if(userAction.value === "NEW" && !UserStatusAuth.value?.includes("NEW")){
            navigateHome();
        }
        else{
            const detdate = await getGlobalsetting('DetectionDateLimit'); 
            if(detdate != null){
                SettDetectionDt.value = detdate[0].settingValue;
            }
            const uomlist = await getGlobalsetting('CarUOMOption');
            if(uomlist != null){
                TtlQtyUOMoptions.value = uomlist.map((item, index) => ({
                    id: item.settingValue, 
                    text: item.settingValue
                }));
            }

            const defaultUOM = await getGlobalsetting('defaultUOM'); 
            if(defaultUOM != null){
                if(defaultUOM.length > 0){
                    const ttlQtyUomOpt = TtlQtyUOMoptions.value.find(option => option.id === defaultUOM[0].settingValue);
                    if (!ttlQtyUomOpt) {
                        const newttlQtyUomOpt = { id: 'PC', text: 'PC' };
                        TtlQtyUOMoptions.value.push(newttlQtyUomOpt);
                        selectedTtlQtyUOM.value = newttlQtyUomOpt;
                    } else {
                        selectedTtlQtyUOM.value = ttlQtyUomOpt;
                    }
                }
            }


            const FormTypeStatusRange = await getGlobalsetting('FormTypeStatusRange'); 
            if(FormTypeStatusRange != null){
                SetFormTypeStatusRange.value = FormTypeStatusRange[0].settingValue;
            }
            const currentDate = new Date();
            const pastDate = new Date(currentDate);
            pastDate.setMonth(currentDate.getMonth() - SettDetectionDt.value);
            minPastMonth.value = pastDate;
            
            await IsvendorAllowAllDataToAcc()
            if(!vendorAllowAllDataToAcc.value || store.getters['auth/getUserDept'] !== "VEND")
            {
            await getProduct();
            await GetSystemDeptVsUser();
            }
            await getModel();
            await getMatType();
            await getNCCategory();
            await GetVendor();
        }
    }
};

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

// const IssueFeedbackdata = ref(null);

//     const getFormType = async () => {
//     FormTypeoptions.value = [
//     { id: 'NCR', text: 'NCR' },
//     { id: 'QFR', text: 'QFR' },
//     { id: 'SSN', text: 'SSN' , $isDisabled: true},
//     { id: 'Warranty', text: 'Warranty' , $isDisabled: true},
//     { id: 'Audits', text: 'Audits' , $isDisabled: true},
//     { id: '5S', text: '5S' , $isDisabled: true},
//     { id: 'Safety', text: 'Safety' , $isDisabled: true},
//     { id: 'IFMS', text: 'IFMS' , $isDisabled: true},
//     { id: 'General', text: 'General' , $isDisabled: true}
//     ];
// }

    // Filtered Dynamic Data Based on Selected Form Type
    const sortedAndFilteredDynamicFormData = computed(() => {
    return DynamicFormData.value
        .filter(field => field.FormType === FormType.value?.id)
        .sort((a, b) => a.Sequence - b.Sequence);
    });
    // const filteredDynamicFormData = computed(() => {
    //     return DynamicFormData.value.filter((field) => field.FormType === FormType.value?.id);
    // });

    const localStorageKey = 'dynamicFormData';

    // Save form data to localStorage for the selected form type
    const saveFormData = (formType, data) => {
        const existingData = JSON.parse(localStorage.getItem(localStorageKey)) || {};
        existingData[formType] = data; // Save data under the specific form type
        localStorage.setItem(localStorageKey, JSON.stringify(existingData));
    };

    // Load form data from localStorage for the selected form type
    const loadFormData = (formType) => {
        const existingData = JSON.parse(localStorage.getItem(localStorageKey)) || {};
        return existingData[formType] || []; // Return saved data or an empty array if not found
    };

    // Initialize default selected fields or load from localStorage
    // const initializeSelectedFields = () => {
    //     const savedData = loadFormData(FormType.value?.id); // Load saved data for the selected form type
    //     if (savedData.length > 0) {
    //         selectedFields.value = savedData;
    //     } else {
    //         // Set default fields if no saved data exists
    //         selectedFields.value = sortedAndFilteredDynamicFormData.value; // Default to all available fields
    //     }
    // };

    // const onSelectddlFieldNameselectchange = (updatedValue) => {
    //     selectedFields.value = updatedValue; // Update selected fields
    //     saveFormData(FormType.value?.id, updatedValue); // Save to localStorage
    //     console.log('Updated selected fields:', updatedValue);
    // };


    const selectedFieldName = ref(null); // Holds the selected FieldName
    const selecteddbResource = ref(null);

    // const selectedFields = ref([]); // Array for multiple selections

    // selectedFields.value.forEach((field) => {
    //     if (!dynamicModels.value[field.FieldName]) {
    //         dynamicModels.value[field.FieldName] = null; // Set default value
    //     }
    // });
    const SelectedFormType = ref(null);
    const selectedFieldElement =ref(null);
    const fieldType = ref(""); // Holds the FieldType value
    const fieldLength = ref(""); // Holds the FieldLength value
    const allowNull = ref("");
    const txtquery = ref("");
    const txtqueryoption= ref("");
    const txtquerymodel = ref("");
    const txtqueryoptionmodel = ref("");
    const DynamicFormoptions = ref([]);
    const GetIssueFeedbackcolumn = async () => {
        const result = await store.dispatch('dfc/GetIssueFeedbackcolumn');
        if(result != null){
            DynamicFormoptions.value = result.map((item, index) => ({
                columnName: item.columnName, 
                dataType: item.dataType,
                Length:  item.length,
                allowNull:item.allowNull
            }));
        }
    }   

const DynamicFormData = ref([]);
const dynamicModels = ref({});
const GetDynamicFormConfiguration = async () => {
     const data = {
        Plant : store.getters['auth/getUserPlant'],
        language : store.state.locale,
        delflag : false,
        userid: store.getters['auth/getUserId']
        }
        
    const result = await store.dispatch('dnf/GetDynamicFormConfiguration',data);
    
    if (result != null) {
        DynamicFormData.value = result.map ((item) => ({
            ID: item.id,
            plant : item.plant,
            FormType : item.formType,
            FieldNameForModel : item.fieldNameForModel,
            FieldName : item.fieldName,
            FieldType : item.fieldType,
            FieldLength : item.fieldLength == 0 ? '' : item.fieldLength,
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
            delFlag: item.delFlag,
            ExecutedQueryResult : item.executedQueryResult
        }));
        
            const uniqueFormTypes = Array.from(
                new Set(result.map(item => item.formType))
            );

            FormTypeoptions.value = uniqueFormTypes.map((formType) => ({
            text: formType,
            id: formType
            }));

        modifyqueryField();
         // Initialize `dynamicModels` with default values
        DynamicFormData.value.forEach((field) => {
            if (!dynamicModels.value[field.FieldNameForModel]) {
            dynamicModels.value[field.FieldNameForModel] = {
                value: field.FieldElement === 'Checkbox' ? [] : null,
                fieldType: field.FieldType
                }
            }
        });        
    }
};

const TableMappingFieldName = ref([]);
const GetTableMappingFieldName = async () => {
        // const search = SearchValue.value;
        // const SearchADVFN = SearchADVFNValue.value;
        // const SearchADVUID = SearchADVUIDValue.value;
        // const SearchADVLANG = SearchADVLANGValue.value;
        // const delflag = includeDeleted.value

        const data = {
            search: '',
            searchADVFN : '',
            searchADVUID : '',
            searchADVLANG : '',
            delflag : false,
            plant : store.getters['auth/getUserPlant'],
        }

    const result = await store.dispatch('tmf/GetTableMappingFieldName', data);

    if (result != null) {
            TableMappingFieldName.value = result.map((item) => ({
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
        }
    };
    
// const initializeFormTypeDropdownOptions = async () => {
//     const allFieldNamesSetting = await getGlobalsetting('CARDynamicFormTypeOption');
//         if (allFieldNamesSetting != null) {
//             const allFieldNames = allFieldNamesSetting.map((item) => item.settingValue.trim());

//             FormTypeoptions.value = allFieldNames.map((settingValue) => ({
//             text: settingValue,
//             id: settingValue
//         }));
//     }
// };

const DynamicFlow = ref([]);
    const GetDynamicFlowConfiguration = async () => {

        const data = {
            search: '',
            searchADV: '',
            searchFTADV : '',
            delflag : false,
            plant : store.getters['auth/getUserPlant'],
        }

    const result = await store.dispatch('dfl/GetDynamicFlowConfiguration', data);

    if (result != null) {
        DynamicFlow.value = result.map((item) => ({
                ID: item.id,
                FormType : item.formType,
                Plant : item.plant,
                flow: item.flow ? item.flow.split(',') : [] 
            }))
        }
    };
   
    const getOptions = (selectedField,desiredColumn) => { 
        if (searchTermMatcode.value.length < 3 && desiredColumn=== 'MaterialCode') {
        return [];
        }

      if (selectedField.OptionDataResource === 'Execute Query') {

        const columns = selectedField.ExecutedQueryResult.length > 0
          ? Object.keys(selectedField.ExecutedQueryResult[0])
          : [];

            // if (desiredColumn === 'Product') {
            //     return selectedField.ExecutedQueryResult.map(option => ({
            //         id: option['product'], 
            //         label: option['product'] 
            //     }));
            // }

            // if (desiredColumn === 'Model') {
            //     return selectedField.ExecutedQueryResult.map(option => ({
            //         id: option['matgrp'], 
            //         label: option['matgrp'] 
            //     }));
            // }

            // if (desiredColumn === 'MaterialType') {
            //     return selectedField.ExecutedQueryResult.map(option => ({
            //         id: option['materialtype'], 
            //         label: option['materialtype'] 
            //     }));
            // }

            // if (desiredColumn === 'Dept') {
            //     
            //     return selectedField.ExecutedQueryResult.map(option => ({
            //         id: option['dept'],
            //         label: option['dept'],
            //     }));
            // }

            // if (desiredColumn === 'VendorCode') {
            //     
            //     return selectedField.ExecutedQueryResult.map(option => ({
            //         id: option['vendorcode'],
            //         label: columns.map(col => option[col]).join('-')
            //     }));
            // }
            //  if (desiredColumn === 'MaterialCode') {
            //     
            //     return selectedField.ExecutedQueryResult.map(option => ({
            //         id: option['vendorcode'],
            //         label: option['material'],
            //         desc: option['materialdesc'],
            //         Matcod: option['material'],
            //         product: option['product'],
            //         matgrp: option['matgrp'],
            //         materialtype: option['materialtype']
            //     }));
            // }
            // 

             const selectedProduct = dynamicModels.value['Product']?.value?.id; // Gunakan optional chaining untuk keamanan

        if (desiredColumn === 'MaterialCode') {
            // ASYNC mode: MatCodeoptions is populated by GetMaterial() (called from
            // onSearchMatChange when the user types >= 3 chars). We just hand the
            // async-loaded list straight to the Multiselect — no more local
            // filtering of ExecutedQueryResult.
            return MatCodeoptions.value;
         }
            
           
//             const availableProducts = [...new Set(
//                 selectedField.ExecutedQueryResult.map(item => item.product)
//             )];
// 
//             return selectedField.ExecutedQueryResult
//                 .filter(option => {
//                     const searchTerm = searchTermMatcode.value.toLowerCase();
//                     return (!searchTerm || // If searchTerm is null or empty, include all options
//                         (option['material'] && option['material'].toLowerCase().includes(searchTerm)) ||
//                         (option['materialdesc'] && option['materialdesc'].toLowerCase().includes(searchTerm))) &&
//                         availableProducts.includes(option.product); // Filter berdasarkan product yang tersedia
//                 })
//                 .map(option => ({
//                     label: columns.map(col => option[col]).join('-'),
//                     desc: option['materialdesc'],
//                     Matcod: option['material'],
//                     product: option['product'],
//                     matgrp: option['matgrp'],
//                     materialtype: option['materialtype']
//                 }));

            // Field-specific mapping — each dynamic field's ExecutedQueryResult
            // uses different column names, so we map by `desiredColumn`.
            if (desiredColumn === 'Product') {
                return selectedField.ExecutedQueryResult.map(option => ({
                    id: option.product || option.id,
                    label: option.product || option.label || option.id,
                    text: option.product || option.id
                }));
            }
            if (desiredColumn === 'Model') {
                return selectedField.ExecutedQueryResult.map(option => ({
                    id: option.matgrp || option.id,
                    label: option.matgrp || option.label || option.id,
                    text: option.matgrp || option.id
                }));
            }
            if (desiredColumn === 'MaterialType') {
                return selectedField.ExecutedQueryResult.map(option => {
                    const code = option.materialtype || option.id;
                    const desc = option.mesDesc || option.materialtypeDesc || '';
                    return {
                        id: code,
                        label: desc ? `${code} - ${desc}` : (code || option.label),
                        text: desc ? `${code} - ${desc}` : (code || option.label)
                    };
                });
            }
            // Default fall-through (VendorCode, Dept, NCCategory, etc.) — preserve
            // the original generic mapping but also expose `id` and `label` so the
            // Multiselect (track-by="id" label="label") always has stable keys.
            return selectedField.ExecutedQueryResult.map(option => ({
                id: option.id || option.code || option.label,
                label: option.label || option.name || option.id || option.code,
                text: option.label || option.name || option.id || option.code,
                ...option
            }));
      }
      
      return selectedField.dataOption;
    };   
    
    const modifyqueryField = () => {
    DynamicFormData.value = DynamicFormData.value.map((item) => {
        // Transform the `query` field if it's a string
        if (typeof item.dataOption === 'string') {
            const transformeddataOption = item.dataOption
                .split(',')
                .map((q) => q.trim()) // Trim spaces
                .filter((q, index, self) => self.indexOf(q) === index) // Remove duplicates
                .map((q) => {
                    let idValue = q; // Default: nilai string asli
                    // Konversi 'True'/'true' menjadi 1, 'False'/'false' menjadi 0
                    if (q.toLowerCase() === 'true') {
                        idValue = 1;
                    } else if (q.toLowerCase() === 'false') {
                        idValue = 0;
                    }
                    // Tambahkan kondisi lain jika Anda memiliki string lain yang perlu dikonversi ke 0/1
                    return { label: q, id: idValue }; // 'id' akan digunakan sebagai 'value' input radio
                });
        
            return {
                ...item, // Spread the rest of the item properties
                dataOption: transformeddataOption,
            };
        }
        return item; // Return unchanged item if no transformation is needed
    });
};

watch(() => store.state.locale, () => {
    GetDynamicFormConfiguration();// Reload the table data when the language changes
});
watch(
    () => selectedFieldName.value,
    (newValue) => {
        
        const selectedOption = DynamicFormoptions.value.find(option => option.columnName === newValue.columnName);
        if (selectedOption) {
            fieldType.value = selectedOption.dataType || ""; 
            fieldLength.value = selectedOption.Length|| "";
            allowNull.value = !!selectedOption.allowNull;   
        } else {
            fieldType.value = ""; 
            fieldLength.value = "";
            allowNull.value = false;
        }
    },
    () => selectedFieldElement.value,
    (newValue) => {
        if (newValue && newValue.name === 'Dropdown' || 'Checkbox' || 'Radiobox') {
             
        }
    },
);
// watch(
//     () => selectedFields.value,
//     (newFields) => {
//         saveFormData(FormType.value?.id, newFields); // Save data for the current form type
//     },
//     { deep: true }
// );
// watch(
//     () => FormType.value,
//     (newFormType) => {
//         if (newFormType) {
//             initializeSelectedFields(); // Load fields for the new form type
//         }
//     },
//     { immediate: true }
// );
// watch(
//     () => FormType.value,
//     (newValue) => {
//         if (!newValue) {
//             selectedFields.value = []; // Reset selectedFields if FormType is null
//         } else {
//             initializeSelectedFields(); // Load fields for the selected FormType
//         }
//     },
//     { immediate: true }
// );

// const GetFormAuthorize = async () => {
//     if(store.getters['auth/getUserPlant']){
//         const data = {
//             plant: store.getters['auth/getUserPlant'],
//             userId:store.getters['auth/getUserId'],
//             FormId: ['IS_NEW','IS_SUBMITED-EDIT','IS_SUBMITED','IS_SUBMITED','IS_OPEN','IS_OPEN-EDIT','IS_PDA-DECISION','IS_ISSUED','IS_ISSUED-EDIT','IS_ACTION-ISSUED','IS_ISSUED-REJECTED (WA)','IS_ANALYZE','IS_REVIEW'],
//         }

//         const result = await store.dispatch('common/GetFormAuthorize', data);
//         if(result === null){
//             router.push({ name: 'unauthorized' }); 
//         } 
//     }
// }


onBeforeMount(async () => {
    if (!store.getters['auth/isLoggedIn']) return;
    await GetFormAuthorize();
});

// const downloadFile = async (myfile) => {
//     const file = myfile.file;
//     const fileType = file.type; 
//     const fileURL = URL.createObjectURL(file); 
    
//     const link = document.createElement('a');
//     link.href = fileURL;
//     link.download = myfile.fileName || 'downloaded_file';
//     link.click();
// }

// const handleFilePctrChange = (type, event) => {
//   const files = event.target.files;
//   if (files) {
//     const newImages = Array.from(files).map(file => {
//       const fileName = file.name;
//       const fileExtension = fileName.split('.').pop();
//       return {
//         file,
//         previewUrl: URL.createObjectURL(file),
//         fileName,
//         fileExtension, 
//       };
//     });

//     let existingFiles;
//     switch (type) {
//         case 'issuer': existingFiles = Issuerimages.value;
//         break;
//         case 'receiverImmedieteAct': existingFiles = ReceveiverImmediteActimages.value;
//         break;
//         case 'receiverRootCause': existingFiles = ReceveiverRootCauseimages.value;
//         break;
//         case 'receiverCorrectiveAct': existingFiles = ReceveiverCorrectiveActimages.value;
//         break;
//         case 'Reviewer': existingFiles = Reviewerimages.value;
//         break;
//         default: existingFiles = null; // or handle other types if needed
//         break;
//     }
    
//     const duplicates = [];
//     const nonDuplicates = [];
//     const invalidfile = [];
    
//     newImages.forEach(newImage => {
//       if (isFileDuplicate(newImage, existingFiles)) {
//         duplicates.push(newImage.fileName);
//       } else {
//         if(ImgAtchExtension.value.includes(newImage.fileExtension)){
//             nonDuplicates.push(newImage);
//         }
//         else{
//             invalidfile.push(newImage.fileName);
//         }
//       }
//     });

//     if (duplicates.length > 0) {
//       const duplicateMessage = `Duplicate files: ${duplicates.join(', ')}`;
//       toast.warning(duplicateMessage);
//     }

//     if (invalidfile.length > 0) {
//       const msg = `Invalid files Extension: ${invalidfile.join(', ')} please select File with extension ${ImgAtchExtension.value.join(', ')} only` ;
//       toast.warning(msg);
//     }

//     let fileInputId = ''
//     let imagesArray;
//     if (type === 'issuer') {
//       Issuerimages.value.push(...nonDuplicates);
//       fileInputId = 'FlissuerFileInput';
//       imagesArray = Issuerimages.value;
//     } else if (type === 'receiverImmedieteAct') {
//         ReceveiverImmediteActimages.value.push(...nonDuplicates);
//         fileInputId = 'FlrecieverImgImmediteAct';
//         imagesArray = ReceveiverImmediteActimages.value;
//     } else if (type === 'receiverRootCause') {
//         ReceveiverRootCauseimages.value.push(...nonDuplicates);
//         fileInputId = 'FlrecieverImgRootCause';
//         imagesArray = ReceveiverRootCauseimages.value;
//     } else if (type === 'receiverCorrectiveAct') {
//         ReceveiverCorrectiveActimages.value.push(...nonDuplicates);
//         fileInputId = 'FlrecieverImgCorrectiveAct';
//         imagesArray = ReceveiverCorrectiveActimages.value;
//     } else if (type === 'Reviewer') {
//         Reviewerimages.value.push(...nonDuplicates);
//         fileInputId = 'FlImgReview';
//         imagesArray = Reviewerimages.value;
//     }

//     const fileInputImg = document.getElementById(fileInputId);
//     if (fileInputImg) {
//         let dataTransfer = new DataTransfer();
//         imagesArray.forEach(image => dataTransfer.items.add(image.file));
//         fileInputImg.files = dataTransfer.files;
//     }
//   }
// };
// const removeImage = (type, index) => {
//     let imagesArray;
//     let fileInputId;

//     if (type === 'issuer') {
//         imagesArray = Issuerimages.value;
//         fileInputId = 'FlissuerFileInput';
//     } else if (type === 'receiverImmedieteAct') {
//         imagesArray = ReceveiverImmediteActimages.value;
//         fileInputId = 'FlrecieverImgImmediteAct';
//     } else if (type === 'receiverRootCause') {
//         imagesArray = ReceveiverRootCauseimages.value;
//         fileInputId = 'FlrecieverImgRootCause';
//     } else if (type === 'receiverCorrectiveAct') {
//         imagesArray = ReceveiverCorrectiveActimages.value;
//         fileInputId = 'FlrecieverImgCorrectiveAct';
//     } else if (type === 'Reviewer') {
//         imagesArray = Reviewerimages.value;
//         fileInputId = 'FlImgReview';
//     }

//     if (imagesArray && imagesArray[index]) {
//         URL.revokeObjectURL(imagesArray[index].previewUrl); // Free up memory
//         imagesArray.splice(index, 1);
//         // Update the file input
//         const fileInput = document.getElementById(fileInputId);
//         if (fileInput) {
//             let dataTransfer = new DataTransfer();
//             imagesArray.forEach(image => dataTransfer.items.add(image.file));
//             fileInput.files = dataTransfer.files;
//         }
//     }
// };
// const removeFile = (type, index) => {
//     let imagesArray;
//     let fileInputId;

//     if (type === 'issuer') {
//         imagesArray = IssuerFileNC.value;
//         fileInputId = 'FlIssuerNCFile';
//     } else if (type === 'receiverImmedieteAct') {
//         imagesArray = ReceiverFileImmedieteAct.value;
//         fileInputId = 'FlrecieverFlImmediteAct';
//     }else if (type === 'receiverRootCause') {
//         imagesArray = ReceiverFileRootCause.value;
//         fileInputId = 'FlrecieverFlRootCause';
//     } else if (type === 'receiverCorrectiveAct') {
//         imagesArray = ReceiverFileCorrectiveAct.value;
//         fileInputId = 'FlrecieverFlCorrectiveAct';
//     } else if (type === 'Reviewer') {
//         imagesArray = ReviewerFiles.value;
//         fileInputId = 'FlReviewFile';
//     }

//     if (imagesArray && imagesArray[index]) {
//         URL.revokeObjectURL(imagesArray[index].previewUrl); // Free up memory
//         imagesArray.splice(index, 1);

//         // Update the file input
//         const fileInput = document.getElementById(fileInputId);
//         if (fileInput) {
//             let dataTransfer = new DataTransfer();
//             imagesArray.forEach(image => dataTransfer.items.add(image.file));
//             fileInput.files = dataTransfer.files;
//         }
//     }
// };
// const openModalpicture = (index, type) => {
//     activeType.value = type; // Set the active type
//     currentIndex.value = index;
//     const modal = new bootstrap.Modal(document.getElementById('imageModal'));
//     modal.show();
// };
// const handleZoom = (event) => {
//   event.preventDefault();
//   if (event.deltaY < 0) {
//     zoomLevel.value = Math.min(maxZoom, zoomLevel.value + zoomFactor);
//   } else {
//     zoomLevel.value = Math.max(minZoom, zoomLevel.value - zoomFactor);
//   }
// };
// const prevImage = (type) => {
//     let imagesArray;

//     if (type === 'issuer') {
//         imagesArray = Issuerimages.value;
//     } else if (type === 'receiverImmedieteAct') {
//         imagesArray = ReceveiverImmediteActimages.value;
//     }
//     else if (type === 'receiverRootCause') {
//         imagesArray = ReceveiverRootCauseimages.value;
//     }
//     else if (type === 'receiverRootCause') {
//         imagesArray = ReceveiverRootCauseimages.value;
//     }
//     else if (type === 'receiverCorrectiveAct') {
//         imagesArray = ReceveiverCorrectiveActimages.value;
//     }
//     else if (type === 'Reviewer') {
//         imagesArray = Reviewerimages.value;
//     }

//     if (imagesArray && imagesArray.length > 0) {
//         currentIndex.value = (currentIndex.value - 1 + imagesArray.length) % imagesArray.length;
//     }
// };
// const nextImage = (type) => {
//     let imagesArray;

//     if (type === 'issuer') {
//         imagesArray = Issuerimages.value;
//     } else if (type === 'receiverImmedieteAct') {
//         imagesArray = ReceveiverImmediteActimages.value;
//     } else if (type === 'receiverRootCause') {
//         imagesArray = ReceveiverRootCauseimages.value;
//     } else if (type === 'receiverCorrectiveAct') {
//         imagesArray = ReceveiverRootCauseimages.value;
//     } else if (type === 'Reviewer') {
//         imagesArray = Reviewerimages.value;
//     }

//     if (imagesArray && imagesArray.length > 0) {
//         currentIndex.value = (currentIndex.value + 1) % imagesArray.length;
//     }
// };

// const handleKeydown = (event) => {
//   if (event.key === 'ArrowLeft') {
//     prevImage(activeType.value); // Pass activeType as a parameter
//   } else if (event.key === 'ArrowRight') {
//     nextImage(activeType.value); // Pass activeType as a parameter
//   }
// };

// const currentImage = computed(() => {
//   if (activeType.value === 'issuer') {
//     return Issuerimages.value[currentIndex.value];
//   } else if (activeType.value === 'receiverImmedieteAct') {
//     return ReceveiverImmediteActimages.value[currentIndex.value];
//   }
//   else if (activeType.value === 'receiverRootCause') {
//     return ReceveiverRootCauseimages.value[currentIndex.value];
//   }
//   else if (activeType.value === 'receiverCorrectiveAct') {
//     return ReceveiverCorrectiveActimages.value[currentIndex.value];
//   }
//   else if (activeType.value === 'Reviewer') {
//     return Reviewerimages.value[currentIndex.value];
//   }
// });

onUnmounted(() => {
    document.removeEventListener('keydown', handleKeydown);
});


// const getGlobalsetting = async (settingid) => {
//     const data = {
//         plant: store.getters['auth/getUserPlant'],
//         settingID: settingid,
//         system: "CAR",
//     }

//     return await store.dispatch('common/GetGlobalsetting', data);
    
// }

// const isPreviewableFile = (file) => {
//   const allowedFileTypes = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'];
//   const fileExtension = file.fileName.split('.').pop().toLowerCase();
//   const allowedExtensions = ['jpg', 'jpeg', 'png', 'gif', 'pdf'];

//   return allowedFileTypes.includes(file.mimeType) || allowedExtensions.includes(fileExtension);
// };

// onMounted(async () => {
//     if(store.getters['auth/getUserPlant']){
//         await GetDynamicFormConfiguration();
//         await getFormType();
//         document.addEventListener('keydown', handleKeydown);
//         const ImgAtchExt = await getGlobalsetting('ImgAtchExtension');
//         if(ImgAtchExt != null){
//             ImgAtchExtension.value = ImgAtchExt.map((item) => item.settingValue);
//         }
//         const FileAtchExt = await getGlobalsetting('FileAtchExtension');
//         if(FileAtchExt != null){
//             FileAtchExtension.value = FileAtchExt.map((item) => item.settingValue);
//         }
//         // const rvDtRange= await getGlobalsetting('ReviewDateRange');
//         // if(rvDtRange){
//         //     ReviewDateRange.value = rvDtRange[0].settingValue;
//         // }

//         const usrSttsAuth= await getUserStatusAuthorize();
//         if(usrSttsAuth){
//             if (usrSttsAuth.includes('ACTION-ISSUED')) {
//                 usrSttsAuth.push('ISSUED-REJECTED (WA)');
//             }
//             if (usrSttsAuth.includes('SUBMITED-EDIT')) {
//                 // usrSttsAuth.push('SUBMITED');
//                 usrSttsAuth.push('SUBMITED-REJECT');
//             }
//             if (usrSttsAuth.includes('SUBMITED')) {
//                 usrSttsAuth.push('RE-SUBMIT');
//             }
//             if (usrSttsAuth.includes('OPEN')) {
//                 usrSttsAuth.push('OPEN-REJECT');
//             }
//             if (usrSttsAuth.includes('ISSUED')) {
//                 usrSttsAuth.push('ISSUED-REJECT');
//             }
//         }
//         UserStatusAuth.value = usrSttsAuth;
//         await fetchData();
//          if(userAction.value === "NEW" && !UserStatusAuth.value?.includes("NEW")){
//             navigateHome();
//         }
//     }
// });

const isddlMatCodeEnabled = computed(() => {
  return IssueStatus.value === 'NEW';
});
const isddlDynamicEnabled = (dynamicField) => {
// MaterialDesc is ALWAYS read-only — its value is auto-filled from the
// selected Material Code (see the watch on selectedMatCode), so the user
// must never edit it manually. This applies to every IssueStatus.
// Handle both naming conventions (MaterialDesc / MaterialDescription)
// for safety, since the dynamic field may be configured under either name.
if (dynamicField === 'MaterialDesc' || dynamicField === 'MaterialDescription') {
    return true;
}
return ((['SUBMITED-REJECT', 'SUBMITED-APPEAL', 'RE-SUBMIT-APPEAL'].includes(IssueStatus.value) && isUserStatusAuth.value && ["EDIT","ACKNOWLEDGE"].includes(userAction.value)) && ["Product","MaterialCode","MaterialDesc","StatusOfFinding","NCCategory"].includes(dynamicField)) || !['NEW', 'SUBMITED-APPEAL', 'RE-SUBMIT-APPEAL'].includes(IssueStatus.value);
};

// const isMatCodeSelected = computed(() => {
//     return selectedMatCode.value || (!selectedMatCode.value && isddlMatCodeEnabled.value === false)
// });

// const isVendorEnabled = computed(() => {
//     return IssueStatus.value === 'NEW' ;
// });

// const isFormTypeSelected = computed(() => {
//     return FormType.value || (!FormType.value && isddlFormTypeEnb.value === false)
// });
const isFieldSelected = (FieldNameForModel) => {
    const value = dynamicModels.value[FieldNameForModel]?.value;
    return value !== undefined && value !== null && value !== '';
};
// const isFlissuerFileInputEnb = computed(() => {
//     return IssueStatus.value === 'NEW' || (userAction.value === "EDIT" && ['SUBMITED', 'SUBMITED-REJECT', 'SUBMITED-APPEAL'].includes(IssueStatus.value) && isUserStatusAuth.value);
// });
// const isFlIssuerNCFileEnb = computed(() => {
//     return IssueStatus.value === 'NEW' || (userAction.value === "EDIT" && ['SUBMITED', 'SUBMITED-REJECT', 'SUBMITED-APPEAL'].includes(IssueStatus.value) && isUserStatusAuth.value);
// });

// const Issuerimages = ref([]);
// const IssuerFileNC = ref([]);

// const ReceveiverImmediteActimages = ref([]);
// const ReceiverFileImmedieteAct = ref([]);

// const ReceveiverRootCauseimages = ref([]);
// const ReceiverFileRootCause = ref([]);

// const ReceveiverCorrectiveActimages = ref([]);
// const ReceiverFileCorrectiveAct = ref([]);

// const Reviewerimages = ref([]);
// const ReviewerFiles = ref([]);

// const currentIndex = ref(0);
// const activeType = ref(''); // issuer or 'receiverImmedieteAct'
// const zoomLevel = ref(1);
// const minZoom = 0.5;
// const maxZoom = 3;
// const zoomFactor = 0.1;

// const IssueBy = ref('');
// const IssueOn  = ref('');
// const IssueerComment  = ref('');
// const IssueerCommentEnabled = computed(() => {
//     return IssueStatus.value === 'NEW' || (userAction.value === "EDIT" && ['SUBMITED', 'SUBMITED-REJECT', 'SUBMITED-APPEAL'].includes(IssueStatus.value) && isUserStatusAuth.value);
// });
// const IssueerByText = computed(() => {
//     let text = '';
//     if (IssueStatus.value === 'VOID') {
//         text = t('issueFeedbckRpt.issueBy');
//         if(IssueFeedbackdata.value){
//             if(IssueFeedbackdata.value.acknowledgeByDate < (IssueFeedbackdata.value.issueUpdatedDate == null ? IssueFeedbackdata.value.issueDate : IssueFeedbackdata.value.issueUpdatedDate) ){
//                 text = t('issuesubmission.issueVoidBy');
//             }
//         }
//     } 
//     else{
//         text = t('issueFeedbckRpt.issueBy');
//     }
//     return text;
// });

// const IssueerOnText = computed(() => {
//     let text = '';
//     if (IssueStatus.value === 'VOID') {
//         text = t('issuesubmission.issueDate');
//         if(IssueFeedbackdata.value){
//             if(IssueFeedbackdata.value.acknowledgeByDate < (IssueFeedbackdata.value.issueUpdatedDate == null ? IssueFeedbackdata.value.issueDate : IssueFeedbackdata.value.issueUpdatedDate) ){
//                 text = t('issuesubmission.issueVoidUpdatedDate');
//             }
//         }
//     } 
//     else{
//         text = t('issueFeedbckRpt.issueDate');
//     }
//     return text;
// });

// const IssueerCommentText = computed(() => {
//     let text = '';
//     if (IssueStatus.value === 'VOID') {
//         text = t('issuesubmission.issueByComment');
//         if(IssueFeedbackdata.value){
//             if(IssueFeedbackdata.value.acknowledgeByDate < (IssueFeedbackdata.value.issueUpdatedDate == null ? IssueFeedbackdata.value.issueDate : IssueFeedbackdata.value.issueUpdatedDate) ){
//                 text = t('issuesubmission.issueVoidByComment');
//             }
//         }
//     } 
//     else{
//         text = t('issueFeedbckRpt.issueByComment');
//     }
//     return text;
// });

// const AcknowledgeByText = computed(() => {
//     let text = '';
//     if (IssueStatus.value === 'VOID') {
//         text = t('issuesubmission.acknowledgeBy');
//         if(IssueFeedbackdata.value){
//             if(IssueFeedbackdata.value.acknowledgeByDate > (IssueFeedbackdata.value.issueUpdatedDate == null ? IssueFeedbackdata.value.issueDate : IssueFeedbackdata.value.issueUpdatedDate) ){
//                 text = t('issuesubmission.acknowledgeVoidBy');
//             }
//         }
//     } 
//     else if (['SUBMITED-REJECT', 'RE-SUBMIT'].includes(IssueStatus.value)) {
//         text = t('issuesubmission.acknowledgeRejBy');
//     } 
//     else{
//         text = t('issuesubmission.acknowledgeBy');
//     }
//     return text;
// });

// const AcknowledgeOnText = computed(() => {
//     let text = '';
//     if (IssueStatus.value === 'VOID') {
//         text = t('issuesubmission.acknowledgeOn');
//         if(IssueFeedbackdata.value){
//             if(IssueFeedbackdata.value.acknowledgeByDate > (IssueFeedbackdata.value.issueUpdatedDate == null ? IssueFeedbackdata.value.issueDate : IssueFeedbackdata.value.issueUpdatedDate) ){
//                 text = t('issuesubmission.acknowledgeVoidOn');
//             }
//         }
//     } 
//     else if (['SUBMITED-REJECT', 'RE-SUBMIT'].includes(IssueStatus.value)) {
//         text = t('issuesubmission.acknowledgeRejOn');
//     } 
//     else{
//         text = t('issuesubmission.acknowledgeOn');
//     }
//     return text;
// });

// const AcknowledgeCommentText = computed(() => {
//     let text = '';
//     if (IssueStatus.value === 'VOID') {
//         text = t('issuesubmission.Comment');
//         if(IssueFeedbackdata.value){
//             if(IssueFeedbackdata.value.acknowledgeByDate > (IssueFeedbackdata.value.issueUpdatedDate == null ? IssueFeedbackdata.value.issueDate : IssueFeedbackdata.value.issueUpdatedDate) ){
//                 text = t('issuesubmission.acknowledgeVoidReason');
//             }
//         }
//     } 
//     else if (['SUBMITED-REJECT', 'RE-SUBMIT'].includes(IssueStatus.value)) {
//         text = t('issuesubmission.rejectReason');
//     } 
//     else{
//         text = t('issuesubmission.Comment');
//     }
//     return text;
// });


// const isFileDuplicate = (file, existingFiles) => {
//   return existingFiles.some(existingFile => 
//     existingFile.fileName === file.fileName
//   );
// };
// const handleFileNCChange = (type, event) => {
//   const files = event.target.files;
//   if (files) {
//     const newFiles = Array.from(files).map(file => {
//       const fileName = file.name;
//       const fileExtension = fileName.split('.').pop(); // Extract file extension
//       return {
//         file,
//         fileName,
//         fileExtension, // Add file extension here
//       };
//     });

//     // Determine the existing files based on the type
//     let existingFiles;
//     switch (type) {
//         case 'issuer': existingFiles = IssuerFileNC.value;
//         break;
//         case 'receiverImmedieteAct': existingFiles = ReceiverFileImmedieteAct.value;
//         break;
//         case 'receiverRootCause': existingFiles = ReceiverFileRootCause.value;
//         break;
//         case 'receiverCorrectiveAct': existingFiles = ReceiverFileCorrectiveAct.value;
//         break;
//         case 'Reviewer': existingFiles = ReviewerFiles.value;
//         break;
//         default: existingFiles = null; // or handle other types if needed
//         break;
//     }

//     // Separate duplicates and non-duplicates
//     const duplicates = [];
//     const nonDuplicates = [];
//     const invalidfile = [];

//     newFiles.forEach(newFile => {
//       if (isFileDuplicate(newFile, existingFiles)) {
//         duplicates.push(newFile.fileName);
//       } else {
//         if(FileAtchExtension.value.includes(newFile.fileExtension)){
//             nonDuplicates.push(newFile);
//         }
//         else{
//             invalidfile.push(newFile.fileName);
//         }
//       }
//     });

//     if (duplicates.length > 0) {
//       const duplicateMessage = `Duplicate files: ${duplicates.join(', ')}`;
//       toast.warning(duplicateMessage);
//     }

//     if (invalidfile.length > 0) {
//       const msg = `Invalid files Extension: ${invalidfile.join(', ')} please select File with extension ${FileAtchExtension.value.join(', ')} only` ;
//       toast.warning(msg);
//     }

//     // Update the appropriate list with non-duplicate files
//     let fileInputId = ''
//     let FileArray;
//     if (type === 'issuer') {
//       IssuerFileNC.value.push(...nonDuplicates);
//       fileInputId = 'FlIssuerNCFile';
//       FileArray = IssuerFileNC.value;
//     } else if (type === 'receiverImmedieteAct') {
//         ReceiverFileImmedieteAct.value.push(...nonDuplicates);
//         fileInputId = 'FlrecieverFlImmediteAct';
//         FileArray = ReceiverFileImmedieteAct.value;
//     }
//     else if (type === 'receiverRootCause') {
//         ReceiverFileRootCause.value.push(...nonDuplicates);
//         fileInputId = 'FlrecieverFlRootCause';
//         FileArray = ReceiverFileRootCause.value;
//     }
//     else if (type === 'receiverCorrectiveAct') {
//         ReceiverFileCorrectiveAct.value.push(...nonDuplicates);
//         fileInputId = 'FlrecieverFlCorrectiveAct';
//         FileArray = ReceiverFileCorrectiveAct.value;
//     }
//     else if (type === 'Reviewer') {
//         ReviewerFiles.value.push(...nonDuplicates);
//         fileInputId = 'FlReviewFile';
//         FileArray = ReviewerFiles.value;
//     }

//     const InputFile = document.getElementById(fileInputId);
//     if (InputFile) {
//         let dataTransfer = new DataTransfer();
//         FileArray.forEach(fl => dataTransfer.items.add(fl.file));
//         InputFile.files = dataTransfer.files;
//     }
//   }
// };
// const isDynamicSelected = computed(() => {
//     return dynamicModels[selectedField.FieldName].value ||(dynamicModels[selectedField.FieldName].value === false)
// });



const computedFieldType = ((fieldType) => {
            switch (fieldType) {
                case 'string':
                case 'bit':
                    return 'text';
                case 'int':
                case 'numeric':
                    return 'number';
                default:
                    return 'text';
            }
        });

// const validateNumberInput = ((event) => {
//             if (this.selectedFields.FieldType === 'int' || this.selectedFields.FieldType === 'numeric') {
//                 const value = event.target.value;
//                 // Allow only numbers
//                 event.target.value = value.replace(/[^0-9]/g, '');
//                 // Update dynamicModels to reflect the validated value
//                 this.dynamicModels[this.selectedFields.FieldName] = event.target.value;
//             }
//         });

const isShowclearMatSelection = (selectedField) => computed(() => {
    const materialCodeValue = dynamicModels.value?.[selectedField?.FieldNameForModel]?.value;
    return IssueStatus.value === 'NEW' && materialCodeValue != null && materialCodeValue !== '';
});

const matCodeOptions = ref([]);
const searchTermMatcode = ref('');
const clearMatSelection = () => {
    if (dynamicModels.value['MaterialCode']) {
        dynamicModels.value['MaterialCode'].value = ''; 
    }
    if (dynamicModels.value['MaterialDesc']) {
        dynamicModels.value['MaterialDesc'].value = '';
    }
//   MatCodeDesc.value = ''; 
//   matCodeOptions.value = [];
};

// const getMatCodeOptions = (field) => {
//   const options = getOptions(field, 'MaterialCode'); // or whatever your desired column is
//   matCodeOptions.value = options;
//   return options;
// };

// const onSearchMatChange = debounce((searchText, field) => {
//     
//   searchTermMatcode.value = searchText;
  
//   if (searchTermMatcode.value.length < 3) {
//     console.log('Clearing options - less than 3 chars');
//     matCodeOptions.value = [];
//   } else if (field) {  // Add null check for field
//     try {
//       console.log('Getting options for field:', field.FieldName);
//       matCodeOptions.value = getMatCodeOptions(field);
//     } catch (error) {
//       console.error('Error getting options:', error);
//       matCodeOptions.value = [];
//     }
//   } else {
//     console.error('Field is undefined');
//   }
// }, 500);


// Async material-code search — mirrors issueSubmission.vue's onSearchMatChange.
// When user types >= 3 chars we hit the API; otherwise we clear the options list
// so the dropdown shows the "Min 3 char" hint instead of stale data.
const onSearchMatChange = debounce(async (searchText, field) => {
  searchTermMatcode.value = (searchText || '').toString();
  if (searchTermMatcode.value.length < 3) {
    MatCodeoptions.value = [];
  } else {
    await GetMaterial();
  }
}, 500);

const onClickSubmit = async () => {
     if(await submitValidation()){
         await ProcessSubmit();
    }
};

const appendFormData = (formData, key, value, fieldType) => {
    if (value === null || value === undefined || value === '') {
        console.error(`Empty value for key ${key}`);
        return;  // Skip empty values
    }

    if (fieldType === 'datetime' && value) {
        try {
            const dateValue = new Date(value).toISOString();
            formData.append(key, dateValue);
            formData.append(`${key}_type`, 'datetime');
            console.log(`Appended datetime field: ${key} with value: ${dateValue}`);
            return;
        } catch (error) {
            console.error('Error formatting date:', error);
        }
    }

    // if (key === 'MaterialCode' && typeof value === 'object' && value.Matcod) {
    //     formData.append(key, value.Matcod);
    //     formData.append(`${key}_type`, fieldType);
    //     console.log(`Appended MaterialCode field: ${key} with value: ${value.Matcod}`);
    //     return;
    // }

    // if (key === 'Dept' && typeof value === 'object' && value.id) {
    //     formData.append(key, value.id);
    //     formData.append(`${key}_type`, fieldType);
    //     console.log(`Appended Dept field: ${key} with value: ${value.id}`);
    //     return;
    // }

    if (typeof value === 'object' && !Array.isArray(value)) {
        if (value.value !== undefined) {
            formData.append(key, value.value);
            console.log(`Appended object field: ${key} with value: ${value.value}`);
        } else {
            Object.entries(value).forEach(([nestedKey, nestedValue]) => {
                appendFormData(formData, `${key}.${nestedKey}`, nestedValue, fieldType);
            });
        }
    } else if (Array.isArray(value)) {
        value.forEach((arrayItem, index) => {
            appendFormData(formData, `${key}[${index}]`, arrayItem, fieldType);
        });
    } else {
        formData.append(key, value);
        console.log(`Appended primitive field: ${key} with value: ${value}`);
    }

    formData.append(`${key}_type`, fieldType);
};


// Computed properties to get the selected values
const selectedProduct = computed(() => dynamicModels.value['Product']?.value);
const selectedModel = computed(() => dynamicModels.value['Model']?.value);
const selectedMatType = computed(() => dynamicModels.value['MaterialType']?.value);
const selectedMatCode = computed(() => dynamicModels.value['MaterialCode']?.value);
// const selectedSuppOrDept = computed(() => dynamicModels.value['Dept']?.value);
const MatCodeDesc = computed(() => dynamicModels.value['MaterialDesc']?.value);

const ddlProduc_onChange = async () => {
    if (dynamicModels.value['Model']) {
        dynamicModels.value['Model'].value = '';
    }
    if (dynamicModels.value['MaterialType']) {
        dynamicModels.value['MaterialType'].value = '';
    }
    if (dynamicModels.value['MaterialCode']) {
        dynamicModels.value['MaterialCode'].value = '';
    }
    if (dynamicModels.value['MaterialDesc']) {
        dynamicModels.value['MaterialDesc'].value = '';
    }
    // selectedModel.value = "";
    // // await getModel();
    // selectedMatType.value = "";
    // selectedMatCode.value = "";
    // MatCodeDesc.value = "";
};

 const getMappingFieldName = (selectedField) => {
    // Compare by converting both strings to lowercase (and trimming if needed)
    
    const mapping = TableMappingFieldName.value.find(
      f => f.FieldName.toLowerCase().trim() === selectedField.FieldNameForModel.toLowerCase().trim()
    );
    const RealFealdnameM = mapping.FieldName
    // Return the mapped FieldName if found; otherwise, return the original FieldName
    return RealFealdnameM;
  }

const ddlModel_onChange = async () => {
    if (dynamicModels.value['MaterialCode']) {
        dynamicModels.value['MaterialCode'].value = '';
    }
    if (dynamicModels.value['MaterialDesc']) {
        dynamicModels.value['MaterialDesc'].value = '';
    }
};

const ddlMatType_onChange = async () => {
    if (dynamicModels.value['MaterialCode']) {
        dynamicModels.value['MaterialCode'].value = '';
    }
    if (dynamicModels.value['MaterialDesc']) {
        dynamicModels.value['MaterialDesc'].value = '';
    }
};

const getProductOptions = (field) => {
  const options = getOptions(field, 'Product'); // or whatever your desired column is
  matCodeOptions.value = options;
  return options;
};

const Productoptions = ref([]);
const Modeloptions = ref([]);
const MaterialTypeoptions =ref([]);


//  watch(
//     () => selectedSuppOrDept.value,
//     (newValue) => {
//          GetissueUsr();
//     }
// );
// watch(
//     () => selectedVendor.value,
//     (newValue) => {
//          GetissueUsr();
//     }
// );
watch(() => selectedSuppOrDept.value, async () => {
    
    console.log("Dept changed:", selectedSuppOrDept.value);
    await GetissueUsr();
    //selectedissueuser.value = '';
});
watch(() => selectedVendor.value, async () => {
    await GetissueUsr(); 
    //selectedissueuser.value = '';
});


watch(
  [selectedProduct,selectedModel, selectedMatType, selectedMatCode, selectedSuppOrDept],
  async ([newProduct,newModel,newMatType,newMatCode, newSuppOrDept], [oldProduct,oldModel,oldMatType,oldMatCode, oldSuppOrDept]) => {
    if(IssueStatus.value == "NEW"){
        if (userInteraction.value) {
            userInteraction.value = false;

            // Only run the cascade when the user changed the field directly —
            // NOT when it was auto-filled because a material code was selected.
            // The isMatCodeDrivingChange flag is set true while we are auto-filling
            // Product / Model / MaterialType from a mat-code selection, and reset
            // back to false after Vue has flushed the reactivity (one microtask).
            if (newProduct !== oldProduct && !isMatCodeDrivingChange.value) {
                await ddlProduc_onChange();
            }

            if (newMatCode) {
                if (newMatCode !== oldMatCode) {
                    // --- Auto-fill Product from mat code -------------------------
                    if (dynamicModels.value['Product'] !== undefined) {
                        const currentProductId = dynamicModels.value['Product']?.value?.id || dynamicModels.value['Product']?.value;
                        if (newMatCode?.product && newMatCode.product !== currentProductId) {
                            const productField = sortedAndFilteredDynamicFormData.value.find(
                                f => f.FieldNameForModel === 'Product'
                            );
                            if (productField) {
                                const productOpts = getOptions(productField, 'Product');
                                const matchedProduct = productOpts.find(p => p.id === newMatCode.product);
                                if (matchedProduct) {
                                    isMatCodeDrivingChange.value = true;
                                    dynamicModels.value['Product'].value = matchedProduct;
                                    // Let Vue process the product change before we move on
                                    // so the watch's second invocation sees the flag.
                                    await new Promise(resolve => setTimeout(resolve, 0));
                                    isMatCodeDrivingChange.value = false;
                                }
                            }
                        }
                    }

                    // --- Auto-fill Model from mat code --------------------------
                    if (dynamicModels.value['Model'] !== undefined) {
                        const modelField = sortedAndFilteredDynamicFormData.value.find(
                            f => f.FieldNameForModel === 'Model'
                        );
                        if (modelField) {
                            const modelOpts = getOptions(modelField, 'Model');
                            const matchedModel = modelOpts.find(p => p.id === newMatCode.matgrp);
                            if (matchedModel) {
                                isMatCodeDrivingChange.value = true;
                                dynamicModels.value['Model'].value = matchedModel;
                                await new Promise(resolve => setTimeout(resolve, 0));
                                isMatCodeDrivingChange.value = false;
                            }
                        }
                    }

                    // --- Auto-fill MaterialType from mat code -------------------
                    if (dynamicModels.value['MaterialType'] !== undefined) {
                        const matTypeField = sortedAndFilteredDynamicFormData.value.find(
                            f => f.FieldNameForModel === 'MaterialType'
                        );
                        if (matTypeField) {
                            const matTypeOpts = getOptions(matTypeField, 'MaterialType');
                            const matchedMatType = matTypeOpts.find(p => p.id === newMatCode.materialtype || newMatCode.materialType);
                            if (matchedMatType) {
                                isMatCodeDrivingChange.value = true;
                                dynamicModels.value['MaterialType'].value = matchedMatType;
                                await new Promise(resolve => setTimeout(resolve, 0));
                                isMatCodeDrivingChange.value = false;
                            }
                        }
                    }

                    // --- Auto-fill MaterialDesc from mat code -------------------
                    if (dynamicModels.value['MaterialDesc'] !== undefined) {
                        dynamicModels.value['MaterialDesc'].value = newMatCode.materialdesc || newMatCode.desc || '';
                    }
                }
            } else {
                // MatCode cleared — clear MaterialDesc too
                if (dynamicModels.value['MaterialDesc'] !== undefined) {
                    dynamicModels.value['MaterialDesc'].value = '';
                }
            }

            if (newModel !== oldModel && !isMatCodeDrivingChange.value) {
                await ddlModel_onChange();
            }

            if (newMatType !== oldMatType && !isMatCodeDrivingChange.value) {
                await ddlMatType_onChange();
            }

            if (newSuppOrDept !== oldSuppOrDept) {
                if (newSuppOrDept !== 'VEND') {
                    selectedVendor.value = '';
                    await GetissueUsr();
                } else {
                    selectedissueuser.value = '';
                }
                selectedissueuser.value = '';
                selectedPICIssuerAuthotizeMail.value = '';
            }
        }
    }
    // else if(['SUBMITED', 'SUBMITED-REJECT', 'SUBMITED-APPEAL','RE-SUBMIT-APPEAL'].includes(IssueStatus.value) && isUserStatusAuth.value && ["EDIT","ACKNOWLEDGE"].includes(userAction.value)){
    //         if (newSuppOrDept !== oldSuppOrDept) {
    //         if (newSuppOrDept !== 'VEND') {
    //             if(newSuppOrDept !== '' && oldSuppOrDept != ''){
    //                 // dynamicModels.value['VendorCode'].value = ''; // Clear selectedVendor if selectedSuppOrDept is not 'VEND'   
    //                 selectedVendor.value = '';
    //                 // await GetissueUsr();
    //             }
    //             else{
    //             selectedissueuser.value = '';
    //             }
    //         } else{
    //             selectedissueuser.value = '';
    //             selectedPICIssuerAuthotizeMail.value = '';
    //             }
    //         }
    //     if(isddlCurrencyEnb){
    //         await GetCurrency();
    //         const crcy = Modeloptions.value.find(option => option.id === 'SGD');
    //         if (!crcy) {
    //             const newopt = { id: 'SGD', text: `SGD` };
    //             CurrencyOptions.value.push(newopt);
    //             CurencySelected.value = newopt;
    //         } else {
    //             CurencySelected.value = crcy;
    //         }
    //     }

    //     if(isddlRootCauseReceiverEnabled){
    //         await getRootCauseList();
    //     }
        
    //     if(isddlProcessGrpEnb){
    //         await getProcessGrp();
    //     }
    // }
    else if(IssueStatus.value == "SUBMITED-APPEAL"){
        if (newSuppOrDept !== oldSuppOrDept) {
            if (newSuppOrDept.id !== 'VEND') {
                if(newSuppOrDept !== '' && oldSuppOrDept != ''){
                // dynamicModels.value['VendorCode'].value = ''; // Clear selectedVendor if selectedSuppOrDept is not 'VEND'
                selectedVendor.value = '';
                selectedissueuser.value = '';
                selectedPICIssuerAuthotizeMail.value = '';
                await GetissueUsr();
                }}
             }
            else{
                selectedissueuser.value = '';
                selectedPICIssuerAuthotizeMail.value = '';
            }
        }
    else{
        if(['SUBMITED', 'SUBMITED-REJECT', 'SUBMITED-APPEAL','RE-SUBMIT-APPEAL'].includes(IssueStatus.value) && isUserStatusAuth.value && ["EDIT","ACKNOWLEDGE"].includes(userAction.value)){
            if (newSuppOrDept !== oldSuppOrDept) {
            if (newSuppOrDept !== 'VEND') {
                if(newSuppOrDept !== '' && oldSuppOrDept != ''){
                    selectedVendor.value = ''; // Clear selectedVendor if selectedSuppOrDept is not 'VEND'   
                }
            }
        }

        }
        if(isddlCurrencyEnb){
            await GetCurrency();
            const crcy = Modeloptions.value.find(option => option.id === 'SGD');
            if (!crcy) {
                const newopt = { id: 'SGD', text: `SGD` };
                CurrencyOptions.value.push(newopt);
                CurencySelected.value = newopt;
            } else {
                CurencySelected.value = crcy;
            }
        }

        if(isddlRootCauseReceiverEnabled){
            await getRootCauseList();
        }
        
        // if(isddlProcessGrpEnb){
        //     await getProcessGrp();
        // }
    }
    }

);

function getAdjustedLength(str) {
  if (typeof str !== 'string' || !str) return 0;
  const normalizedStr = str.replace(/\r\n/g, '\n');
  return normalizedStr.length;
}

const charactersLeft = (fieldNameForModel) => {
const fieldValue = dynamicModels.value[fieldNameForModel]?.value || '';
    const fieldConfig = sortedAndFilteredDynamicFormData.value.find(
    f => f.FieldNameForModel === fieldNameForModel
  );

    const maxLength = fieldConfig ? fieldConfig.FieldLength : 0;

  const currentAdjustedLength = getAdjustedLength(fieldValue);
  return maxLength - currentAdjustedLength;
};

    const maxLengthImmActRecDetail = ref(1000);
    const maxLengthRootCauseDetail =ref(1000);
    const maxLengthReceiveCorrectiveAct =ref(1000);

    const maxLengthComment = ref(150);

    //Section D
    const ImmActRecDetailcharactersLeft = computed(() => {
    
      return maxLengthImmActRecDetail.value - (getAdjustedLength(ImmActRecDetail.value || 0));
    });

    const RootCauseDetailcharactersLeft = computed(() => {
    
      return maxLengthRootCauseDetail.value - (RootCauseDet.value?.length || 0);
    });

    const ReceiveCorrectiveActcharactersLeft = computed(() => {
    
      return maxLengthReceiveCorrectiveAct.value - (CorrectiveAct.value?.length || 0);
    });

    const ActionCommentcharactersLeft = computed(() => {
    
      return maxLengthComment.value - (ActionComment.value?.length || 0);
    });

    const ActionApprCommentcharactersLeft = computed(() => {
    
      return maxLengthComment.value - (ActionApprComment.value?.length || 0);
    });

    const SectionECommentcharactersLeft = computed(() => {
    
      return maxLengthComment.value - (PDAReviewComment.value?.length || 0);
    });

    const SectionFReviewMethodcharactersLeft = computed(() => {
    
      return maxLengthComment.value - (ReviewMethod.value?.length || 0);
    });

    const SectionFCommentcharactersLeft = computed(() => {
    
      return maxLengthComment.value - (ReviewComment.value?.length || 0);
    });


    //Section A to C
     const CommentcharactersLeft = computed(() => {
    
      return maxLengthComment.value - (IssueerComment.value?.length || 0);
    });

    const SectionAApproCommentcharactersLeft = computed(() => {
    
      return maxLengthComment.value - (AcknowledgeComment.value?.length || 0);
    });

    const SectionBCommentcharactersLeft = computed(() => {
    
      return maxLengthComment.value - (PDADecComment.value?.length || 0);
    });

    const SectionCCommentcharactersLeft = computed(() => {
    
      return maxLengthComment.value - (PDAAprovalComment.value?.length || 0);
    });

    const isRejectRemarkCharractersLeft = computed(() => {
        return maxLengthComment.value - (RejectRemark.value?.length || 0);
    })

//Auto Sizing For Textarea

const acknowledgeCommentRef = ref(null);
const IssueerCommentRef = ref(null);
const PdaDecCommentRef = ref(null);
const PDAAprovalCommentRef = ref(null);
const ImmActRecDetailRef = ref(null);
const RootCauseDetRef = ref(null);
const CorrectiveActRef = ref(null);
const ActionCommentRef = ref(null);
const ActionApprCommentRef = ref(null);
const PDAReviewCommentRef = ref(null);
const ReviewMethodRef = ref(null);
const ReviewCommentRef = ref(null);


const resizeTextarea = async (textarea) => {
       nextTick(() => {
        // const textarea = acknowledgeCommentRef.value;
        // Reset the height to 'auto' to correctly calculate the scroll height
        if (textarea) {
        textarea.style.height = 'auto';
        // Set the height to the scroll height
        textarea.style.height = `${textarea.scrollHeight}px`;
        }
    })
}


watch(AcknowledgeComment, () => {
  resizeTextarea(acknowledgeCommentRef.value);
});

watch(IssueerComment, () => {
  resizeTextarea(IssueerCommentRef.value);
});

watch(PDADecComment, () => {
    nextTick(() => {
  resizeTextarea(PdaDecCommentRef.value);
    });
});

watch(PDAAprovalComment, () => {
    nextTick(() => {
  resizeTextarea(PDAAprovalCommentRef.value);
    });
});

watch(ImmActRecDetail, () => {
    nextTick(() => {
  resizeTextarea(ImmActRecDetailRef.value);
    });
});

watch(RootCauseDet, () => {
    nextTick(() => {
  resizeTextarea(RootCauseDetRef.value);
    });
});

watch(CorrectiveAct, () => {
    nextTick(() => {
  resizeTextarea(CorrectiveActRef.value);
    });
});

watch(ActionComment, () => {
    nextTick(() => {
  resizeTextarea(ActionCommentRef.value);
    });
});

watch(ActionApprComment, () => {
    nextTick(() => {
  resizeTextarea(ActionApprCommentRef.value);
    });
});

watch(PDAReviewComment, () => {
    nextTick(() => {
  resizeTextarea(PDAReviewCommentRef.value);
    });
});

watch(ReviewMethod, () => {
    nextTick(() => {
  resizeTextarea(ReviewMethodRef.value);
    });
});

watch(ReviewComment, () => {
    nextTick(() => {
  resizeTextarea(ReviewCommentRef.value);
    });
});

// ==== VARIABEL BARU (Hardcode Source of Supply) ====
const selectedSourceOfSupply = ref('');
const selectedSourcePlant = ref('');
// Hardcode options langsung di frontend
const SourceOfSupplyOptions = ref([
]);
const SourcePlantOptions = ref([]);

const showIssueToDept = computed(() => {
    const supplyType = selectedSourceOfSupply.value?.id;

    if (supplyType === 'Inhouse Dept') {
        return true;
    }

    if (supplyType === 'TEAM SEA Plant') {
        return !!selectedSourcePlant.value?.id; 
    }

    return false;
});

const showVendorField = computed(() => {
    return selectedSourceOfSupply.value?.id === 'Vendor';
});

const showPlant = computed(() => {
    return selectedSourceOfSupply.value?.id === 'TEAM SEA Plant';
});

const selectedIssueToDept = ref('');
const IssueToDeptOptions = ref([]);
const isIssueToDeptEnabled = computed(() => {
    return showIssueToDept.value && (IssueStatus.value === 'NEW' || (userAction.value === "EDIT" && ['SUBMITED', 'SUBMITED-REJECT', 'SUBMITED-APPEAL'].includes(IssueStatus.value) && isUserStatusAuth.value));
});

// Validasi
const isSourceOfSupplySelected = computed(() => {
    return selectedSourceOfSupply.value || (!selectedSourceOfSupply.value && isSourceOfSupplyEnabled.value === false);
});

const isSourcePlantSelected = computed(() => {
    return selectedSourcePlant.value || (!selectedSourcePlant.value && isSourcePlantEnabled.value === false);
});

const isVendorSelected = computed(() => {
    return selectedVendor.value || (!selectedVendor.value && isVendorEnabled.value === false);
});

const isSourceOfSupplyEnabled = computed(() => {
    return IssueStatus.value === 'NEW' || (userAction.value === "EDIT" && ['SUBMITED', 'SUBMITED-REJECT', 'SUBMITED-APPEAL'].includes(IssueStatus.value) && isUserStatusAuth.value);
});

const isSourcePlantEnabled = computed(() => {
    return IssueStatus.value === 'NEW' || (userAction.value === "EDIT" && ['SUBMITED', 'SUBMITED-REJECT', 'SUBMITED-APPEAL'].includes(IssueStatus.value) && isUserStatusAuth.value);
});

// ==== METHODS ====
const onSourceOfSupplyChange = async (newValue) => {
    // Reset field terkait saat sumber berubah
    selectedSuppOrDept.value = '';
    selectedVendor.value = '';
    selectedSourcePlant.value = '';
    // VendorOptions.value = [];
    
    // Load data berdasarkan pilihan
    if (newValue?.id === 'Inhouse Dept') {
        // await getIssueToDept();
        await GetSystemDeptVsUser()
    } else if (newValue?.id === 'TEAM SEA Plant') {
        await GetPlant();
        // await GetSystemDeptVsPlant();
    } else if (newValue?.id === 'Vendor') {
        // Untuk Vendor reguler
        await GetVendor();
    }
};

const GetPlant = async () => {
    const data = {
        plant: store.getters['auth/getUserPlant']
    }

    const result = await store.dispatch('ism/GetPlant', data);
    if(result != null){
       
        SourcePlantOptions.value = result.map((item, index) => ({
            id: item.plant, 
            text: (item.plant + ' - ' + item.plantAbbreviation),
            vendDesc: item.plantAbbreviation,
        }));
    }
}

const GetSystemDeptVsPlant = async () => {
    if(store.getters['auth/getUserPlant']){
        const data = {
            plant: selectedSourcePlant.value?.id,
            Userid: store.getters['auth/getUserId']
        }

        const result = await store.dispatch('ism/GetSystemDeptVsUser', data);
        if(result != null){
            SuppOrDeptoptions.value = result.map((item, index) => ({
                id: item.dept, 
                text: (item.dept + ' - ' + item.deptName),
            }));
            DeptAuth.value = result.map((item) => item.dept);
        }
    }
}

watch(() => selectedSourcePlant.value, async (newVal) => {
    if (newVal && newVal.id) {
        await GetSystemDeptVsPlant();
    } else {
        // SuppOrDeptoptions.value = [];
    }
});

const GetSourceOfSupplyOptions = async () => {
    const data = {
        plant: store.getters['auth/getUserPlant']
    }

    const result = await store.dispatch('ism/GetSourceOfSupplyOptions', data);
    if(result != null){
        SourceOfSupplyOptions.value = result.map((item, index) => ({
            id: item, 
            text: item,
        }));
    }
}
// const AIFiveWhyRootCause = async (FormType,IssueStatus) => {
//     const Language = localStorage.getItem('i18n_locale');
//     const payload = {
//         Userplant: store.getters['auth/getUserPlant'],
//         FiveWhyLang: Language,
//         FormType : FormType,
//         IssueStatus : IssueStatus,
//         FormNumber : FormNumber
//     }

//     const result = await store.dispatch('dnf/AIFiveWhyRootCause', payload);
// }

</script>