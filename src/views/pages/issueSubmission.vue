<template>
    <div class="layout-px-spacing">
        <teleport to="#breadcrumb">
            <ul class="navbar-nav flex-row">
                <li>
                    <div class="page-header">
                        <nav class="breadcrumb-one" aria-label="breadcrumb">
                            <ol class="breadcrumb">
                                <li class="breadcrumb-item active" aria-current="page"><span>Issue Form</span></li>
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
                                <div class="col-md-12 text-center h2 fw-bold"><label> NCR /QFR Single Parts Feedback Report </label></div>
                            </div>
                            <div class="row">
                                <div class="col-md-6 text-start"><label> Form No. : {{ FormNumber }}</label></div>
                                <div class="col-md-6 text-end"><label> Status : <b> {{ IssueStatus }} </b></label></div>
                            </div>
                        </div>
                        
                        <div class="row  row-space-section">
                            <div class="col-md-9">
                                <fieldset class="custom-fieldset">
                                    <legend ><label class="custom-legend" :class="{ 'dark-mode': isDarkMode }">SECTION A</label> </legend>
                                    <div class="row">
                                        <div class="col-md-6">
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtDetectionDate">Detection Date</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <VueDatePicker
                                                        id="txtDetectionDate"
                                                        auto-apply
                                                        placeholder="Select Date"
                                                        v-model="DetectionDate"
                                                        :enable-time-picker="false"
                                                        :auto-position="true"
                                                        :range="false"
                                                        :clearable="true"
                                                        :format="dateFormat"
                                                        :min-date="minPastMonthFormatted"
                                                        :disabled="!istxtDetectionDateEnabled"
                                                        :class="{ 'input-dark-mode': isDarkMode }"
                                                    >
                                                    </VueDatePicker>
                                                    <p v-if="!isDetectionDateSelected" class="error-message">
                                                        Please select Detection Date.
                                                    </p>
                                                </div>
                                            </div>
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="ddlProduc">Product <span class="text-danger">*</span></label>
                                                </div>
                                                <div class="col-md-7">
                                                    <Multiselect id="ddlProduc"
                                                    v-model="selectedProduct"
                                                    :options="Productoptions"
                                                    :multiple="false"
                                                    :close-on-select="true"
                                                    :preserve-selection="true"
                                                    placeholder="Select options"
                                                    noOptionsText="No options available"
                                                    label="text"
                                                    track-by="id"
                                                    :allow-clear="true"
                                                    :disabled="!isddlProducEnabled"
                                                    class="custom-multiselect"
                                                    @open="onUserInteraction"
                                                    >
                                                    <template #noResult>
                                                        Oops! No Matching Data Found.
                                                    </template>
                                                    </Multiselect>
                                                    <p v-if="!isProductSelected" class="error-message">
                                                        Please select Product option from the list.
                                                    </p>
                                                </div>
                                            </div>
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="ddlModel">Model <span class="text-danger">*</span></label>
                                                </div>
                                                <div class="col-md-7">
                                                    <Multiselect id="ddlModel"
                                                        v-model="selectedModel"
                                                        :options="Modeloptions"
                                                        :multiple="false"
                                                        :close-on-select="true"
                                                        :preserve-selection="true"
                                                        placeholder="Select options"
                                                        label="text"
                                                        track-by="id"
                                                        :disabled="!isddlModelEnabled"
                                                        class="custom-multiselect"
                                                        @open="onUserInteraction"
                                                        >
                                                        <template #noResult>
                                                            Oops! No Matching Data Found.
                                                        </template>
                                                    </Multiselect>
                                                    <p v-if="!isModelSelected" class="error-message">
                                                        Please select Model option from the list.
                                                    </p>
                                                </div>
                                            </div>
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="ddlMatType">Material type <span class="text-danger">*</span></label>
                                                </div>
                                                <div class="col-md-7">
                                                    <Multiselect id="ddlMatType"
                                                        v-model="selectedMatType"
                                                        :options="MatTypeoptions"
                                                        :multiple="false"
                                                        :close-on-select="true"
                                                        :preserve-selection="true"
                                                        placeholder="Select options"
                                                        label="text"
                                                        track-by="id"
                                                        :disabled="!isddlMatTypeEnabled"
                                                        class="custom-multiselect"
                                                        @open="onUserInteraction"
                                                        >
                                                        <template #noResult>
                                                            Oops! No Matching Data Found.
                                                        </template>
                                                    </Multiselect>
                                                    <p v-if="!isMatTypeSelected" class="error-message">
                                                        Please select Mat Type option from the list.
                                                    </p>
                                                </div>
                                            </div>
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtMatCode">Material Code<span class="text-danger">*</span></label>
                                                </div>
                                                <div class="col-md-7">
                                                    <div class="custom-multiselect-wrapper">
                                                        <Multiselect id="ddlMatCode"
                                                            v-model="selectedMatCode"
                                                            :options="MatCodeoptions"
                                                            :multiple="false"
                                                            :close-on-select="true"
                                                            :preserve-selection="true"
                                                            placeholder="Select options"
                                                            label="text"
                                                            track-by="id"
                                                            :disabled="!isddlMatCodeEnabled"
                                                            class="custom-multiselect"
                                                            @open="onUserInteraction"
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
                                                            <template #clear>
                                                            <button v-if="isShowclearMatSelection" type="button" @click="clearMatSelection" class="custom-clear-button"><span class="bi bi-x-lg" style="color:red"></span></button>
                                                            </template>
                                                        </Multiselect>
                                                        <p v-if="!isMatCodeSelected" class="error-message">
                                                            Please select Material Code option from the list.
                                                        </p>
                                                    </div>
                                                    
                                                </div>
                                            </div>
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtProducModel">Material Desc</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <textarea class="form-control form-control-sm text-black" v-model="MatCodeDesc" id="txtMatCodeDesc" rows="3" readonly></textarea>
                                                </div>
                                            </div>
                                        </div>

                                        <div class="col-md-6">
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtSamplingCheck">NC % (Sampling Check)</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <input class="form-control form-control-sm text-black" type="number" v-model="SamplingCheck" id="txtSamplingCheck" autocomplete="off"
                                                    :disabled="!istxtSamplingCheckEnabled" />
                                                </div>
                                            </div>
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtSuppOrDept">Supplier / Dept <span class="text-danger">*</span> </label>
                                                </div>
                                                <div class="col-md-7">
                                                    <Multiselect id="ddlSuppOrDept"
                                                        v-model="selectedSuppOrDept"
                                                        :options="SuppOrDeptoptions"
                                                        :multiple="false"
                                                        :close-on-select="true"
                                                        :preserve-selection="true"
                                                        placeholder="Select options"
                                                        label="text"
                                                        track-by="id"
                                                        :disabled="!isddlSuppOrDeptEnabled"
                                                        class="custom-multiselect"
                                                        @open="onUserInteraction"
                                                        >
                                                        <template #noResult>
                                                            Oops! No Matching Data Found.
                                                        </template>
                                                    </Multiselect>
                                                    <p v-if="!isSuppOrDeptSelected" class="error-message">
                                                        Please select Supplier / Dept option from the list.
                                                    </p>
                                                </div>
                                            </div>
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="ddlVendor">Vendor</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <Multiselect id="ddlVendor"
                                                        v-model="selectedVendor"
                                                        :options="Vendoroptions"
                                                        :multiple="false"
                                                        :close-on-select="true"
                                                        :preserve-selection="true"
                                                        placeholder="Select options"
                                                        label="text"
                                                        track-by="id"
                                                        :disabled="!isVendorEnabled"
                                                        class="custom-multiselect"
                                                        @open="onUserInteraction"
                                                        >
                                                        <template #noResult>
                                                            Oops! No Matching Data Found.
                                                        </template>
                                                    </Multiselect>
                                                    <p v-if="!isVendorSelected" class="error-message">
                                                        Please select Vendor option from the list.
                                                    </p>
                                                </div>
                                            </div>
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtTotQty">Total Qty <span class="text-danger">*</span> </label>
                                                </div>
                                                <div class="col-md-7">
                                                    <div class="row">
                                                        <div class="col-md-7">
                                                            <input class="form-control form-control-sm text-black" type="number" v-model="TotQty" id="txtSuppOrDept" autocomplete="off"
                                                            :disabled="!istxtTotQtyEnb" />
                                                        </div>
                                                        <div class="col-md-5">
                                                            <Multiselect id="ddlTtlQtyUOM"
                                                                v-model="selectedTtlQtyUOM"
                                                                :options="TtlQtyUOMoptions"
                                                                :multiple="false"
                                                                :close-on-select="true"
                                                                :preserve-selection="true"
                                                                :showLabels ="false"
                                                                placeholder="UOM"
                                                                label="text"
                                                                track-by="id"
                                                                :disabled="!istxtTotQtyEnb"
                                                                class="custom-multiselect"
                                                                @open="onUserInteraction"
                                                                >
                                                                <template #noResult>
                                                                    Oops! No Matching Data Found.
                                                                </template>
                                                            </Multiselect>
                                                        </div>
                                                        <p v-if="!isTotQtySelected" class="error-message">
                                                            Please enter Total Qty & UOM.
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtAffectedCavity">Affected Cavity</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <input class="form-control form-control-sm text-black" type="number" v-model="AffectedCavity" id="txtAffectedCavity" autocomplete="off"
                                                    :disabled="!istxtAffectedCavityEnabled"/>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="row">
                                        <div class="col-md-6">
                                            <div class="row">
                                                <div class="col-md-5">
                                                    <label>NCR/QFR Status</label>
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
                                            </div>
                                        </div>
                                        <div class="col-md-6">
                                        </div>
                                    </div>

                                    <div class="row">
                                        <div class="col-md-6">
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="ddlNCCategory">NC Category <span class="text-danger">*</span></label>
                                                </div>
                                                <div class="col-md-7">
                                                    <Multiselect id="ddlNCCategory"
                                                        v-model="selectedNCCategory"
                                                        :options="NCCategoryoptions"
                                                        :multiple="false"
                                                        :close-on-select="true"
                                                        :preserve-selection="true"
                                                        placeholder="Select options"
                                                        label="text"
                                                        track-by="id"
                                                        :disabled="!isddlNCCategoryEnb"
                                                        class="custom-multiselect"
                                                        @open="onUserInteraction"
                                                        >
                                                        <template #noResult>
                                                            Oops! No Matching Data Found.
                                                        </template>
                                                    </Multiselect>
                                                    <p v-if="!isNCCategorySelected" class="error-message">
                                                        Please select NC Category option from the list.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="col-md-6">
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtNCDescription">NC Desription</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <textarea class="form-control form-control-sm text-black" v-model="NCDescription" id="txtMatCodeDesc" rows="3" 
                                                    :disabled="!istxtNCDescriptionEnb"></textarea>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="col-md-12 row-space">
                                            <fieldset class="custom-fieldset">
                                                <legend><label class="custom-legend" :class="{ 'dark-mode': isDarkMode }">Attachment <span class="text-danger">*</span></label> </legend>
                                                <div class="row">
                                                    <div class="col-md-6">
                                                    <div class="row row-space">
                                                        <div class="col-md-5">
                                                            <label for="FlissuerFileInput">NC Picture</label>
                                                        </div>
                                                        <div class="col-md-7">
                                                            <input type="file" class="file-wrapper" id="FlissuerFileInput" ref="issuerFileInput" 
                                                            multiple @change="(event) => handleFilePctrChange('issuer', event)" accept="image/*" 
                                                            :disabled="!isFlissuerFileInputEnb"/>
                                                            <p v-if="!isHaveIssuerFileNCSelected" class="error-message">
                                                                Please select Attachment.
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <div class="row row-space">
                                                        <div class="col-md-12">
                                                            <div class="image-thumbnails">
                                                                <div v-for="(image, index) in Issuerimages" :key="index" class="thumbnail">
                                                                    <img :src="image.previewUrl" alt="Image preview" @click="openModalpicture(index, 'issuer')" />
                                                                    <div class="imgfilename">{{ image.fileName }}</div>
                                                                    <span @click="removeImage('issuer', index)" style="background-color: white; padding: 0px 2px 0px 2px;">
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
                                                                <label for="FlIssuerNCFile">NC File</label>
                                                            </div>
                                                            <div class="col-md-7 file-wrapper">
                                                                <input type="file" class="file-wrapper" id="FlIssuerNCFile" ref="IssuerNCFile" 
                                                                multiple @change="(event) => handleFileNCChange('issuer', event)" accept="*/*" 
                                                                :disabled="!isFlIssuerNCFileEnb" />
                                                                <p v-if="!isHaveIssuerFileNCSelected" class="error-message">
                                                                    Please select Attachment.
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div class="row row-space">
                                                            <div class="col-md-12">
                                                                <div v-for="(myfile, index) in IssuerFileNC" :key="index">
                                                                    <i class="bi bi-file-earmark-fill">{{ myfile.fileName }}</i> &nbsp;
                                                                    <i @click="previewFile(myfile)" class="bi bi-eye" style="color: darkblue" ></i>
                                                                    <i class="bi bi-download" style="color: darkgreen"><a :href="myfile.downloadUrl" download :title="`Download ${myfile.fileName}`"></a></i>
                                                                    <i @click="removeFile('issuer', index)" class="bi bi-trash" style="color: darkred"></i>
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
                                                    <label for="txtIssueBy">Issue By</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <input class="form-control form-control-sm text-black" v-model="IssueBy" id="txtIssueBy" autocomplete="off" readonly/>
                                                </div>
                                            </div>
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtIssueOn">Issue On</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <input class="form-control form-control-sm text-black" v-model="IssueOn" id="txtIssueOn" autocomplete="off" readonly/>
                                                </div>
                                            </div>
                                            <div class="row row-space">
                                            <div class="col-md-5">
                                                <label for="txtIssueerComment">Issuer Comment</label>
                                            </div>
                                            <div class="col-md-7">
                                                <textarea class="form-control form-control-sm text-black" v-model="IssueerComment" id="txtIssueerComment" rows="1" :disabled="!IssueerCommentEnabled"></textarea>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="col-md-6">
                                        <div class="row row-space">
                                            <div class="col-md-5">
                                                <label for="txtAcknowledgeBy">Acknowledge By</label>
                                            </div>
                                            <div class="col-md-7">
                                                <input class="form-control form-control-sm text-black" v-model="AcknowledgeBy" id="txtAcknowledgeBy" autocomplete="off" readonly/>
                                            </div>
                                        </div>
                                        <div class="row row-space">
                                            <div class="col-md-5">
                                                <label for="txtAcknowledgeOn">Acknowledge On</label>
                                            </div>
                                            <div class="col-md-7">
                                                <input class="form-control form-control-sm text-black" v-model="AcknowledgeOn" id="txtAcknowledgeOn" autocomplete="off" readonly/>
                                            </div>
                                        </div>
                                        <div class="row row-space">
                                            <div class="col-md-5">
                                                <label for="txtAcknowledgeComment">Acknowledge Comment</label>
                                            </div>
                                            <div class="col-md-7">
                                                <textarea class="form-control form-control-sm text-black" v-model="AcknowledgeComment" id="txtAcknowledgeComment" rows="1" :disabled="!AcknowledgeCommentEnabled"></textarea>
                                            </div>
                                        </div>
                                    </div>                                    
                                    </div>
                                </fieldset>
                            </div>
                            <div class="col-md-3">
                                <fieldset class="custom-fieldset">
                                    <legend><label class="custom-legend" :class="{ 'dark-mode': isDarkMode }"> SECTION B </label></legend>
                                    <div class="row">
                                        <div class="col-md-12 row-space">
                                            <div class="col-md-12" style="border-bottom: 1px dotted gray;" >
                                                <label >Decision For NC Deposition </label>
                                            </div>
                                        </div>
                                        <div class="col-md-12">
                                            <label for="ddlImmediteActCatPDA">Immediate Action Category <span class="text-danger">*</span></label>
                                            <Multiselect id="ddlImmediteActCatPDA"
                                            v-model="selectedImmediteActCatPDA"
                                            :options="ImmediteActCatPDAoptions"
                                            :multiple="false"
                                            :close-on-select="true"
                                            :preserve-selection="true"
                                            placeholder="Select options"
                                            label="text"
                                            track-by="id"
                                            :disabled="!isImmediteActCatPDAEnabled"
                                            class="custom-multiselect"
                                            @open="onUserInteraction"
                                            >
                                            <template #noResult>
                                                Oops! No Matching Data Found.
                                            </template>
                                            </Multiselect>
                                        </div>
                                        <div class="col-md-12">
                                            <label for="txtPDADecComment">Comment</label>
                                            <textarea class="form-control form-control-sm text-black" v-model="PDADecComment" id="txtPDAComment" rows="1" :disabled="!isPDADecCommentEnabled"></textarea>
                                        </div>
                                        <div class="col-md-12">
                                            <label for="txtPDADecionBy">Decision By</label>
                                            <input class="form-control form-control-sm text-black" v-model="PDADecionBy" id="txtPDADecionBy" autocomplete="off" readonly/>
                                        </div>
                                        <div class="col-md-12 row-space">
                                            <label for="txtPDADecionOn">Decision On</label>
                                            <input class="form-control form-control-sm text-black" v-model="PDADecionOn" id="txtPDADecionOn" autocomplete="off" readonly/>
                                        </div>
                                        <div class="col-md-12 row-space">
                                            <div class="col-md-12" style="border-bottom: 1px dotted gray;" >
                                            </div>
                                        </div>
                                        <div class="col-md-12">
                                            <label for="txtPDADecionAckBy">Acknowledge By</label>
                                            <input class="form-control form-control-sm text-black" v-model="PDADecionAckBy" id="txtPDADecionAckBy" autocomplete="off" readonly/>
                                        </div>
                                        <div class="col-md-12">
                                            <label for="txtPDADecionAckOn">Acknowledge On</label>
                                            <input class="form-control form-control-sm text-black" v-model="PDADecionAckOn" id="txtPDADecionAckOn" autocomplete="off" readonly/>
                                        </div>
                                    </div>
                                </fieldset>
                            </div>
                        </div>

                        <div class="row row-space-section">
                            <div class="col-md-12">
                                <fieldset class="custom-fieldset">
                                    <legend ><label class="custom-legend" :class="{ 'dark-mode': isDarkMode }">SECTION C</label> </legend>
                                    <div class="row">
                                        <div class="col-md-4">
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="ddlImmediteActReceiver">Immediete Action<span class="text-danger">*</span></label>
                                                </div>
                                                <div class="col-md-7">
                                                    <Multiselect id="ddlImmediteActReceiver"
                                                        v-model="SelectedImmedieteActReceiver"
                                                        :options="ImmedieteActReceiveroptions"
                                                        :multiple="false"
                                                        :close-on-select="true"
                                                        :preserve-selection="true"
                                                        placeholder="Select options"
                                                        label="text"
                                                        track-by="id"
                                                        :disabled="!isImmedieteActReceiverEnabled"
                                                        class="custom-multiselect"
                                                        @open="onUserInteraction"
                                                        v-show="false"
                                                        >
                                                        <template #noResult>
                                                            Oops! No Matching Data Found.
                                                        </template>
                                                    </Multiselect>
                                                    <textarea class="form-control form-control-sm text-black" v-model="ImmActRecDetail" id="txtImmActRecDetail" rows="1" :disabled="!istxtImmActRecDetailEnb"></textarea>
                                                </div>
                                            </div>
                                        </div>

                                        <div class="col-md-4">
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtCostPC">Cost / PC<span class="text-danger">*</span></label>
                                                </div>
                                                <div class="col-md-7">
                                                    <div class="input-group mb-3">
                                                        <input class="form-control form-control-sm text-black" type="number" v-model="CostPC" id="txtCostPC" autocomplete="off"
                                                        :disabled="!istxtCostPCEnb" />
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
                                                                Oops! No Matching Data Found.
                                                            </template>
                                                        </Multiselect>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div class="col-md-4">
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtActionResult">Action Result<span class="text-danger">*</span></label>
                                                </div>
                                                <div class="col-md-7">
                                                    <textarea class="form-control form-control-sm text-black" v-model="ActionResult" id="txtActionResult" rows="1" :disabled="!istxtActionResultEnb"></textarea>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="row row-space-section">
                                        <div class="col-md-12">
                                            <fieldset class="custom-fieldset">
                                                <legend ><label class="custom-legend" :class="{ 'dark-mode': isDarkMode }">Attachment <span class="text-danger">*</span></label></legend>
                                                <div class="row">
                                                    <div class="col-md-6">
                                                        <div class="row row-space">
                                                            <div class="col-md-5">
                                                                <label for="FlrecieverImgImmediteAct">Picture</label>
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
                                                                        <span @click="removeImage('receiverImmedieteAct', index)" style="background-color: white; padding: 0px 2px 0px 2px;">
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
                                                                <label for="FlrecieverFlImmediteAct">File</label>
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
                                                                    <i @click="previewFile(myfile)" class="bi bi-eye" style="color: darkblue" ></i>
                                                                    <i class="bi bi-download" style="color: darkgreen"><a :href="myfile.downloadUrl" download :title="`Download ${myfile.fileName}`"></a></i>
                                                                    <i @click="removeFile('receiverImmedieteAct', index)" class="bi bi-trash" style="color: darkred"></i>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </fieldset>
                                        </div>
                                    </div>

                                    <div class="row row-space-section">
                                        <div class="col-md-4">
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="ddlRootCauseReceiver">Root Cause<span class="text-danger">*</span></label>
                                                </div>
                                                <div class="col-md-7">
                                                    <Multiselect id="ddlRootCauseReceiver"
                                                    v-model="SelectedRootCause"
                                                    :options="RootCauseoptions"
                                                    :multiple="false"
                                                    :close-on-select="true"
                                                    :preserve-selection="true"
                                                    placeholder="Select options"
                                                    label="text"
                                                    track-by="id"
                                                    :disabled="!isddlRootCauseReceiverEnabled"
                                                    class="custom-multiselect"
                                                    @open="onUserInteraction"
                                                    >
                                                    <template #noResult>
                                                        Oops! No Matching Data Found.
                                                    </template>
                                                </Multiselect>
                                                </div>
                                            </div>
                                        </div>

                                        <div class="col-md-4">
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtRootCauseDet">Root Cause Detail<span class="text-danger">*</span></label>
                                                </div>
                                                <div class="col-md-7">
                                                    <textarea class="form-control form-control-sm text-black" v-model="RootCauseDet" id="txtRootCauseDet" rows="1" :disabled="!istxtRootCauseDetEnb"></textarea>
                                                </div>
                                            </div>
                                        </div>

                                        <div class="col-md-4">
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="ddlProcessGrp">Process Group<span class="text-danger">*</span></label>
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
                                                        >
                                                        <template #noResult>
                                                            Oops! No Matching Data Found.
                                                        </template>
                                                    </Multiselect>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="row row-space-section">
                                        <div class="col-md-12 row-space">
                                            <div class="col-md-12" >
                                                <fieldset class="custom-fieldset">
                                                    <legend ><label class="custom-legend" :class="{ 'dark-mode': isDarkMode }">Attachment <span class="text-danger">*</span></label> </legend>
                                                    <div class="row">
                                                        <div class="col-md-6">
                                                            <div class="row row-space">
                                                                <div class="col-md-5">
                                                                    <label for="FlrecieverImgRootCause">Picture</label>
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
                                                                            <span @click="removeImage('receiverRootCause', index)" style="background-color: white; padding: 0px 2px 0px 2px;">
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
                                                                    <label for="FlrecieverFlRootCause">File</label>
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
                                                                        <i @click="previewFile(myfile)" class="bi bi-eye" style="color: darkblue" ></i>
                                                                        <i class="bi bi-download" style="color: darkgreen"><a :href="myfile.downloadUrl" download :title="`Download ${myfile.fileName}`"></a></i>
                                                                        <i @click="removeFile('receiverRootCause', index)" class="bi bi-trash" style="color: darkred"></i>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </fieldset>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div class="row">
                                        <div class="col-md-4">
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="ddlCorrectiveActReceiver">Corrective Action<span class="text-danger">*</span></label>
                                                </div>
                                                <div class="col-md-7">
                                                    <textarea class="form-control form-control-sm text-black" v-model="CorrectiveAct" id="txtIssueerComment" rows="1" :disabled="!isTxtCorrectvActEnb"></textarea>
                                                </div>
                                            </div>
                                        </div>

                                        <div class="col-md-4">
                                        </div>
                                    </div>

                                    <div class="row row-space-section">
                                        <div class="col-md-12 row-space">
                                            <fieldset class="custom-fieldset">
                                                <legend ><label class="custom-legend" :class="{ 'dark-mode': isDarkMode }">Attachment <span class="text-danger">*</span></label> </legend>
                                                <div class="row">
                                                    <div class="col-md-6">
                                                        <div class="row row-space">
                                                            <div class="col-md-5">
                                                                <label for="FlrecieverImgCorrectiveAct">Picture</label>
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
                                                                        <span @click="removeImage('receiverCorrectiveAct', index)" style="background-color: white; padding: 0px 2px 0px 2px;">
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
                                                                <label for="FlrecieverFlCorrectiveAct">File</label>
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
                                                                    <i @click="previewFile(myfile)" class="bi bi-eye" style="color: darkblue" ></i>
                                                                    <i class="bi bi-download" style="color: darkgreen"><a :href="myfile.downloadUrl" download :title="`Download ${myfile.fileName}`"></a></i>
                                                                    <i @click="removeFile('receiverCorrectiveAct', index)" class="bi bi-trash" style="color: darkred"></i>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </fieldset>
                                        </div>
                                    </div>

                                    <div class="row">
                                        <div class="col-md-4">
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtEffectiveDate">Effective Date</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <VueDatePicker
                                                        id="txtEffectiveDate"
                                                        auto-apply
                                                        placeholder="Select Date"
                                                        v-model="EffectiveDate"
                                                        :enable-time-picker="false"
                                                        :auto-position="true"
                                                        :range="false"
                                                        :clearable="true"
                                                        :format="dateFormat"
                                                        :min-date="minPastMonthFormatted"
                                                        :disabled="!isActionCommentEnabled"
                                                        :class="{ 'input-dark-mode': isDarkMode }"
                                                    >
                                                    </VueDatePicker>
                                                    <p v-if="!isDetectionDateSelected" class="error-message">
                                                        Please select Effective Date.
                                                    </p>
                                                </div>
                                            </div>
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtActionComment">Comment</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <textarea class="form-control form-control-sm text-black" v-model="ActionComment" id="txtIssueerComment" rows="1" :disabled="!isActionCommentEnabled"></textarea>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="col-md-4">
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtActionBy">Action By</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <input class="form-control form-control-sm text-black" v-model="ActionBy" id="txtActionBy" autocomplete="off" readonly/>
                                                </div>
                                            </div>
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtActionOn">Action On</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <input class="form-control form-control-sm text-black" v-model="ActionOn" id="txtActionOn" autocomplete="off" readonly/>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="col-md-4">
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtActionApprBy">Action Approved By</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <input class="form-control form-control-sm text-black" v-model="ActionApprBy" id="txtActionApprBy" autocomplete="off" readonly/>
                                                </div>
                                            </div>
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtActionApprOn">Action Appr On</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <input class="form-control form-control-sm text-black" v-model="ActionApprOn" id="txtActionApprOn" autocomplete="off" readonly/>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </fieldset>
                            </div>
                        </div>

                        <div class="row row-space-section">
                            <div class="col-md-12">
                                <fieldset class="custom-fieldset">
                                    <legend ><label class="custom-legend" :class="{ 'dark-mode': isDarkMode }">SECTION D</label> </legend>
                                    <div class="row">
                                        <div class="col-md-6">
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtReviewBy">Review By</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <input class="form-control form-control-sm text-black" v-model="ReviewBy" id="txtReviewBy" autocomplete="off" readonly/>
                                                </div>
                                            </div>
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtReviewOn">Review On</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <input class="form-control form-control-sm text-black" v-model="ReviewOn" id="txtReviewOn" autocomplete="off" readonly/>
                                                </div>
                                            </div>

                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="ddlReviewMethod">Review Method<span class="text-danger">*</span></label>
                                                </div>
                                                <div class="col-md-7">
                                                    <Multiselect id="ddlReviewMethod"
                                                    v-model="SelectedReviewMethod"
                                                    :options="ReviewMethodoptions"
                                                    :multiple="false"
                                                    :close-on-select="true"
                                                    :preserve-selection="true"
                                                    placeholder="Select options"
                                                    label="text"
                                                    track-by="id"
                                                    :disabled="!isReviewMethodEnabled"
                                                    class="custom-multiselect"
                                                    @open="onUserInteraction"
                                                    >
                                                    <template #noResult>
                                                        Oops! No Matching Data Found.
                                                    </template>
                                                </Multiselect>
                                                </div>
                                            </div>
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtReviewComment">Comment</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <textarea class="form-control form-control-sm text-black" v-model="ReviewComment" id="txtReviewComment" rows="1" :disabled="!isReviewCommentEnabled"></textarea>
                                                </div>
                                            </div>
                                        </div>

                                        <div class="col-md-6">
                                            <div class="col-md-12 row-space">
                                                <fieldset class="custom-fieldset">
                                                    <legend ><label class="custom-legend" :class="{ 'dark-mode': isDarkMode }">Attachment <span class="text-danger">*</span></label></legend>
                                                    <div class="row">
                                                        <div class="col-md-12">
                                                            <div class="row row-space">
                                                                <div class="col-md-5">
                                                                    <label for="FlImgReview">Picture</label>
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
                                                                            <span @click="removeImage('Reviewer', index)" style="background-color: white; padding: 0px 2px 0px 2px;">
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
                                                                    <label for="FlReviewFile">File</label>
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
                                                                        <i @click="previewFile(myfile)" class="bi bi-eye" style="color: darkblue" ></i>
                                                                        <i class="bi bi-download" style="color: darkgreen"><a :href="myfile.downloadUrl" download :title="`Download ${myfile.fileName}`"></a></i>
                                                                        <i @click="removeFile('Reviewer', index)" class="bi bi-trash" style="color: darkred"></i>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </fieldset>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="row">
                                        <div class="col-md-12 row-space">
                                            <div class="col-md-12" style="border-bottom: 2px outset gray;border-top: 1px outset gray;" ></div>
                                        </div>
                                    </div>

                                    <div class="row">
                                        <div class="col-md-6">
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtReviewAproveBy">Review Aprove By</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <input class="form-control form-control-sm text-black" v-model="ReviewAproveBy" id="txtReviewAproveBy" autocomplete="off" readonly/>
                                                </div>
                                            </div>
                                            <div class="row row-space">
                                                <div class="col-md-5">
                                                    <label for="txtReviewAproveOn">Review Aprove On</label>
                                                </div>
                                                <div class="col-md-7">
                                                    <input class="form-control form-control-sm text-black" v-model="ReviewAproveOn" id="txtReviewAproveOn" autocomplete="off" readonly/>
                                                </div>
                                            </div>
                                        </div>

                                        <div class="col-md-6">
                                        </div>
                                    </div>
                                </fieldset>
                            </div>
                        </div>

                        <div class="row">
                            <div class="col-md-12">
                                <button type="button" v-if="isUserStatusAuth" class="btn btn-primary float-end" @click="onClickSubmit">{{ buttonText }}</button>
                                <button type="button" v-if="isUserStatusAuth" class="btn float-end me-3" @click="onClickReset">Reset</button>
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
                <button class="btn btn-secondary prev-btn" @click="prevImage(activeType)">Previous</button>
                <div class="image-container" @wheel="handleZoom">
                    <div v-if="currentImage" class="image-filename">
                        {{ currentImage.fileName }}
                    </div>
                    <img v-if="currentImage" :src="currentImage.previewUrl" class="zoomable-image" :style="{ transform: `scale(${zoomLevel})` }" />
                </div>
                <button class="btn btn-secondary next-btn" @click="nextImage(activeType)">Next</button>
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

import { useI18n } from 'vue-i18n';
const { t } = useI18n();

useMeta({ title: t('IssueSubmission') });

import { ref,onBeforeMount, onMounted,onUnmounted , computed,watch  } from 'vue';
import { useToast } from 'vue-toastification';
import Multiselect from '@suadelabs/vue3-multiselect';
import '@suadelabs/vue3-multiselect/dist/vue3-multiselect.css';

import { useStore } from 'vuex';
import { useRoute } from 'vue-router'; 


import { debounce } from 'lodash';
import moment from 'moment';
import VueDatePicker from '@vuepic/vue-datepicker';
import '@vuepic/vue-datepicker/dist/main.css';


const components = {
    VueDatePicker
};

const store = useStore()
const toast = useToast();
const route = useRoute();

const isDarkMode = computed(() => store.getters['isDarkMode']);
const issueData = computed(() => store.getters.issueData);

const dateFormat = ref('dd-MM-yyyy');
const IssueFeedbackdata = ref(null);
const isreject = ref(false);

const userAction = ref('NEW');
const FormNumber  = ref('');
const IssueStatus = computed(() => {
    if(IssueFeedbackdata.value){
        return IssueFeedbackdata.value.status;
    }
    else{
        return 'NEW';
    }
});

const UserStatusAuth = ref([]);
const isUserStatusAuth = computed(() => {
    return UserStatusAuth.value.includes(IssueStatus.value);
});

let userInteraction = ref(false);
const onUserInteraction = () => {
    userInteraction.value = true;
};


const SettDetectionDt = ref(0);
const DetectionDate = ref('');
const minPastMonth = ref(new Date());
const minPastMonthFormatted = computed(() => {
  return moment(minPastMonth.value).format('YYYY-MM-DD');
});
const istxtDetectionDateEnabled = computed(() => {
  return IssueStatus.value === 'NEW' || (userAction.value === "EDIT" && IssueStatus.value === 'SUBMITED' && isUserStatusAuth.value );
});

const selectedProduct = ref('');
const Productoptions = ref([]);
const isddlProducEnabled = computed(() => {
  return IssueStatus.value === 'NEW';
});
const ddlProduc_onChange = async () => {
    selectedModel.value = "";
    await getModel();
    selectedMatType.value = "";
    selectedMatCode.value = "";
    MatCodeDesc.value = "";
};

const selectedModel = ref('');
const Modeloptions = ref([]);
const isddlModelEnabled = computed(() => {
    return IssueStatus.value === 'NEW';
});
const ddlModel_onChange = async () => {
    selectedMatCode.value = "";
    MatCodeDesc.value = "";
};

const selectedMatType = ref('');
const MatTypeoptions = ref([]);
const isddlMatTypeEnabled = computed(() => {
    return IssueStatus.value === 'NEW';
});
const ddlMatType_onChange = async () => {
    selectedMatCode.value = "";
    MatCodeDesc.value = "";
};

const selectedMatCode = ref('');
const MatCodeoptions = ref([]);
const isddlMatCodeEnabled = computed(() => {
  return IssueStatus.value === 'NEW';
});
const isShowclearMatSelection = computed(() => {
  return (IssueStatus.value === 'NEW' && selectedMatCode.value);
});


const MatCodeDesc = computed(() => {
    if(IssueFeedbackdata.value){
        if(IssueFeedbackdata.value.materialDesc){
            return IssueFeedbackdata.value.materialDesc+ ' - ' + IssueFeedbackdata.value.materialDesc;
        }
    }
});
const SamplingCheck = ref(null);
const istxtSamplingCheckEnabled = computed(() => {
    return IssueStatus.value === 'NEW' || (userAction.value === "EDIT" && IssueStatus.value === 'SUBMITED' && isUserStatusAuth.value);
});

const selectedSuppOrDept = ref('');
const SuppOrDeptoptions = ref([]);
const isddlSuppOrDeptEnabled = computed(() => {
  return IssueStatus.value === 'NEW';
});


const selectedVendor = ref('');
const Vendoroptions = ref([]);
const isVendorEnabled = computed(() => {
  return selectedSuppOrDept.value?.id === 'VEND' && IssueStatus.value === 'NEW';
});

const TotQty = ref(null);
const selectedTtlQtyUOM = ref('');
const TtlQtyUOMoptions = ref([]);
const istxtTotQtyEnb = computed(() => {
    return IssueStatus.value === 'NEW' || (userAction.value === "EDIT" && IssueStatus.value === 'SUBMITED' && isUserStatusAuth.value);
});

const AffectedCavity = ref(null);
const istxtAffectedCavityEnabled = computed(() => {
    return IssueStatus.value === 'NEW' || (userAction.value === "EDIT" && IssueStatus.value === 'SUBMITED' && isUserStatusAuth.value);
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
    return IssueStatus.value === 'NEW' || (userAction.value === "EDIT" && IssueStatus.value === 'SUBMITED' && isUserStatusAuth.value);
});


const isFlissuerFileInputEnb = computed(() => {
    return IssueStatus.value === 'NEW' || (userAction.value === "EDIT" && IssueStatus.value === 'SUBMITED' && isUserStatusAuth.value);
});
const isFlIssuerNCFileEnb = computed(() => {
    return IssueStatus.value === 'NEW' || (userAction.value === "EDIT" && IssueStatus.value === 'SUBMITED' && isUserStatusAuth.value);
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
    return IssueStatus.value === 'NEW' || (userAction.value === "EDIT" && IssueStatus.value === 'SUBMITED' && isUserStatusAuth.value);
});

const AcknowledgeBy = computed(() => {
    if(IssueFeedbackdata.value){
        if(IssueFeedbackdata.value.issueAcknowledgeBy){
            return IssueFeedbackdata.value.issueAcknowledgeBy+ ' - ' + IssueFeedbackdata.value.issueAcknowledgeByname;
        }
    }
});
const AcknowledgeOn = computed(() => {
    if(IssueFeedbackdata.value){
        if(IssueFeedbackdata.value.issueAcknowledgeBy){
            return moment(IssueFeedbackdata.value.issueAcknowledgeByDate).format('DD-MM-YYYY HH:mm:ss');
        }
    }
});
const AcknowledgeComment  = ref('');
const AcknowledgeCommentEnabled = computed(() => {
  return IssueStatus.value === 'SUBMITED' && userAction.value === "ACKNOWLEDGE" && isUserStatusAuth.value;
});


const selectedImmediteActCatPDA = ref('');
const ImmediteActCatPDAoptions  = ref([]);
const isImmediteActCatPDAEnabled = computed(() => {
  return( 
    (IssueStatus.value === 'OPEN' && userAction.value === "PDA-DECISION") || 
    (IssueStatus.value === 'PDA-DECISION' && userAction.value === "PDA-DECISION-EDIT") 
    ) 
    && isUserStatusAuth.value;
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
            return moment(IssueFeedbackdata.value.issueAcknowledgeByDate).format('DD-MM-YYYY HH:mm:ss');
        }
    }
});
const isPDADecCommentEnabled = computed(() => {
  return( 
    (IssueStatus.value === 'OPEN' && userAction.value === "PDA-DECISION") || 
    (IssueStatus.value === 'PDA-DECISION' && userAction.value === "PDA-DECISION-EDIT") 
    ) 
    && isUserStatusAuth.value;
});

const PDADecionAckBy = computed(() => {
    if(IssueFeedbackdata.value){
        if(IssueFeedbackdata.value.pdaAprovalBy){
            return IssueFeedbackdata.value.pdaAprovalBy+ ' - ' + IssueFeedbackdata.value.pdaAprovalByName;
        }
    }
});
const PDADecionAckOn = computed(() => {
    if(IssueFeedbackdata.value){
        if(IssueFeedbackdata.value.issueAcknowledgeBy){
            return moment(IssueFeedbackdata.value.pdaAprovalDate).format('DD-MM-YYYY HH:mm:ss');
        }
    }
});

const SelectedImmedieteActReceiver = ref('');
const ImmedieteActReceiveroptions = ref([]);
const isImmedieteActReceiverEnabled = computed(() => {
    return false;
    //   return (IssueStatus.value === 'ISSUED' || IssueStatus.value === 'ACTION-ISSUED') && userAction.value === "RECEIVER-ACT" && isUserStatusAuth.value;
});
const ImmActRecDetail = ref('');
const istxtImmActRecDetailEnb = computed(() => {
  return (IssueStatus.value === 'ISSUED' || IssueStatus.value === 'ACTION-ISSUED') && userAction.value === "RECEIVER-ACT" && isUserStatusAuth.value;
});
const CostPC = ref('');
const istxtCostPCEnb = computed(() => {
  return (IssueStatus.value === 'ISSUED' || IssueStatus.value === 'ACTION-ISSUED') && userAction.value === "RECEIVER-ACT" && isUserStatusAuth.value;
});
const CurencySelected = ref('');
const CurrencyOptions = ref([]);
const isddlCurrencyEnb = computed(() => {
  return (IssueStatus.value === 'ISSUED' || IssueStatus.value === 'ACTION-ISSUED') && userAction.value === "RECEIVER-ACT" && isUserStatusAuth.value;
});
const ActionResult = ref('');
const istxtActionResultEnb = computed(() => {
  return (IssueStatus.value === 'ISSUED' || IssueStatus.value === 'ACTION-ISSUED') && userAction.value === "RECEIVER-ACT" && isUserStatusAuth.value;
});

const isFlrecieverImgImmediteActEnabled = computed(() => {
  return (IssueStatus.value === 'ISSUED' || IssueStatus.value === 'ACTION-ISSUED') && userAction.value === "RECEIVER-ACT" && isUserStatusAuth.value;
});
const isFlrecieverFlImmediteActEnabled = computed(() => {
  return (IssueStatus.value === 'ISSUED' || IssueStatus.value === 'ACTION-ISSUED') && userAction.value === "RECEIVER-ACT" && isUserStatusAuth.value;
});

const SelectedRootCause = ref('');
const RootCauseoptions = ref([]);
const isddlRootCauseReceiverEnabled = computed(() => {
  return (IssueStatus.value === 'ISSUED' || IssueStatus.value === 'ACTION-ISSUED') && userAction.value === "RECEIVER-ACT" && isUserStatusAuth.value;
});
const RootCauseDet = ref('');
const istxtRootCauseDetEnb = computed(() => {
  return (IssueStatus.value === 'ISSUED' || IssueStatus.value === 'ACTION-ISSUED') && userAction.value === "RECEIVER-ACT" && isUserStatusAuth.value;
});
const ProcessGroupSelected = ref('');
const ProcessGrpOptions = ref([]);
const isddlProcessGrpEnb = computed(() => {
  return (IssueStatus.value === 'ISSUED' || IssueStatus.value === 'ACTION-ISSUED') && userAction.value === "RECEIVER-ACT" && isUserStatusAuth.value;
});
const isFlrecieverImgRootCauseEnabled = computed(() => {
  return (IssueStatus.value === 'ISSUED' || IssueStatus.value === 'ACTION-ISSUED') && userAction.value === "RECEIVER-ACT" && isUserStatusAuth.value;
});
const isFlrecieverFlRootCauseEnabled = computed(() => {
  return (IssueStatus.value === 'ISSUED' || IssueStatus.value === 'ACTION-ISSUED') && userAction.value === "RECEIVER-ACT" && isUserStatusAuth.value;
});

const CorrectiveAct = ref('');
const isTxtCorrectvActEnb = computed(() => {
  return (IssueStatus.value === 'ISSUED' || IssueStatus.value === 'ACTION-ISSUED') && userAction.value === "RECEIVER-ACT" && isUserStatusAuth.value;
});
const isFlrecieverImgCorrectiveActEnabled = computed(() => {
  return (IssueStatus.value === 'ISSUED' || IssueStatus.value === 'ACTION-ISSUED') && userAction.value === "RECEIVER-ACT" && isUserStatusAuth.value;
});
const isFlrecieverFlCorrectiveActEnabled = computed(() => {
  return (IssueStatus.value === 'ISSUED' || IssueStatus.value === 'ACTION-ISSUED') && userAction.value === "RECEIVER-ACT" && isUserStatusAuth.value;
});

const ActionBy = computed(() => {
    if(IssueFeedbackdata.value){
        if(IssueFeedbackdata.value.issueReceiveActionBy){
            return IssueFeedbackdata.value.issueReceiveActionBy + '-' + IssueFeedbackdata.value.issueReceiveActionByName;
        }
    }
});
const ActionOn = computed(() => {
    if(IssueFeedbackdata.value){
        if(IssueFeedbackdata.value.issueReceiveActionBy){
            return moment(IssueFeedbackdata.value.issueReceiveActionDate).format('YYYY-MM-DD');
        }
    }
});
const ActionComment  = ref('');
const EffectiveDate  = ref('');
const isActionCommentEnabled = computed(() => {
    return (IssueStatus.value === 'ISSUED' || IssueStatus.value === 'ACTION-ISSUED') && userAction.value === "RECEIVER-ACT" && isUserStatusAuth.value;
});

const ActionApprBy = computed(() => {
    if(IssueFeedbackdata.value){
        if(IssueFeedbackdata.value.issueReceiveAprovalBy){
            return IssueFeedbackdata.value.issueReceiveAprovalBy + '-' + IssueFeedbackdata.value.issueReceiveAprovalByName;
        }
    }
});
const ActionApprOn = computed(() => {
    if(IssueFeedbackdata.value){
        if(IssueFeedbackdata.value.issueReceiveAprovalBy){
            return moment(IssueFeedbackdata.value.issueReceiveAprovalDate).format('YYYY-MM-DD');
        }
    }
});
const SelectedReviewMethod = ref('');
const ReviewMethodoptions  = ref([]);
const isReviewMethodEnabled = computed(() => {
  return IssueStatus.value === 'ANALYZE';
});

const ReviewBy = ref('');
const ReviewOn = ref('');
const ReviewComment = ref('');
const isReviewCommentEnabled = computed(() => {
  return IssueStatus.value === 'ANALYZE';
});
const isFlImgReviewEnabled = computed(() => {
  return IssueStatus.value === 'ANALYZE';
});
const isFlReviewFileEnabled = computed(() => {
  return IssueStatus.value === 'ANALYZE';
});

const ReviewAproveBy = ref('');
const ReviewAproveOn = ref('');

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

const isDetectionDateSelected = computed(() => DetectionDate.value !== null && DetectionDate.value !== '');
const isProductSelected = computed(() => selectedProduct.value !== null && selectedProduct.value !== '');
const isModelSelected = computed(() => selectedModel.value !== null && selectedModel.value !== '');
const isMatTypeSelected = computed(() => selectedMatType.value !== null && selectedMatType.value !== '');
const isMatCodeSelected = computed(() => selectedMatCode.value !== null && selectedMatCode.value !== '');
const isSuppOrDeptSelected = computed(() => selectedSuppOrDept.value !== null && selectedSuppOrDept.value !== '');
const isVendorSelected = computed(() => {
  return (
    (isSuppOrDeptSelected.value && 
     selectedSuppOrDept.value.id === 'VEND' && 
     selectedVendor.value !== null && 
     selectedVendor.value !== '') 
     ||
    selectedSuppOrDept.value.id !== 'VEND'
  );
});
const isTotQtySelected = computed(() => TotQty.value !== null && TotQty.value !== '' && selectedTtlQtyUOM.value !== null  && selectedTtlQtyUOM.value !== '');
const isNCCategorySelected = computed(() => selectedNCCategory.value !== null && selectedNCCategory.value !== '');
const isHaveIssuerFileNCSelected = computed(() => {
  return IssuerFileNC.value.length > 0 || Issuerimages.value.length > 0;
});

const isFileDuplicate = (file, existingFiles) => {
  return existingFiles.some(existingFile => 
    existingFile.fileName === file.fileName
  );
};
const handleFileNCChange = (type, event) => {
  const files = event.target.files;
  if (files) {
    const newFiles = Array.from(files).map(file => ({
      file,
      fileName: file.name,
    }));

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

    newFiles.forEach(newFile => {
      if (isFileDuplicate(newFile, existingFiles)) {
        duplicates.push(newFile.fileName);
      } else {
        nonDuplicates.push(newFile);
      }
    });

    if (duplicates.length > 0) {
      const duplicateMessage = `Duplicate files: ${duplicates.join(', ')}`;
      toast.warning(duplicateMessage);
    }

    // Update the appropriate list with non-duplicate files
    if (type === 'issuer') {
      IssuerFileNC.value.push(...nonDuplicates);
    } else if (type === 'receiverImmedieteAct') {
        ReceiverFileImmedieteAct.value.push(...nonDuplicates);
    }
    else if (type === 'receiverRootCause') {
        ReceiverFileRootCause.value.push(...nonDuplicates);
    }
    else if (type === 'receiverCorrectiveAct') {
        ReceiverFileCorrectiveAct.value.push(...nonDuplicates);
    }
    else if (type === 'Reviewer') {
        ReviewerFiles.value.push(...nonDuplicates);
    }
  }
};
const handleFilePctrChange = (type, event) => {
  const files = event.target.files;
  if (files) {
    const newImages = Array.from(files).map(file => ({
      file,
      previewUrl: URL.createObjectURL(file),
      fileName: file.name,
    }));

    // Determine the list to check for duplicates based on the type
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
    // Separate duplicates and non-duplicates
    const duplicates = [];
    const nonDuplicates = [];

    newImages.forEach(newImage => {
      if (isFileDuplicate(newImage, existingFiles)) {
        duplicates.push(newImage.fileName);
      } else {
        nonDuplicates.push(newImage);
      }
    });

    if (duplicates.length > 0) {
      const duplicateMessage = `Duplicate files: ${duplicates.join(', ')}`;
      toast.warning(duplicateMessage);
    }

    // Update the appropriate list with non-duplicate files
    if (type === 'issuer') {
      Issuerimages.value.push(...nonDuplicates);
    } else if (type === 'receiverImmedieteAct') {
        ReceveiverImmediteActimages.value.push(...nonDuplicates);
    } else if (type === 'receiverRootCause') {
        ReceveiverRootCauseimages.value.push(...nonDuplicates);
    } else if (type === 'receiverCorrectiveAct') {
        ReceveiverCorrectiveActimages.value.push(...nonDuplicates);
    } else if (type === 'Reviewer') {
        Reviewerimages.value.push(...nonDuplicates);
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
    const data = {
        plant: store.getters['auth/getUserPlant'],
        Userid: store.getters['auth/getUserId']
    }

    return await store.dispatch('ism/getUserStatusAuthorize', data);
}

const getGlobalsetting = async (settingid) => {
    const data = {
        plant: store.getters['auth/getUserPlant'],
        settingID: settingid,
        system: "CAR",
    }

    return await store.dispatch('common/GetGlobalsetting', data);
    
}

const getProduct = async () => {
    const data = {
        plant: store.getters['auth/getUserPlant'],
        Userid: store.getters['auth/getUserId']
    }

    const result = await store.dispatch('ism/GetProduct', data);
    if(result != null){
        Productoptions.value = result.map((item, index) => ({
            id: item.product, 
            text: item.product
        }));
    }
}

const getModel = async () => {
    const productauthrz = Productoptions.value.map(item => item.id);
    const data = {
        plant: store.getters['auth/getUserPlant'],
        product: selectedProduct.value?.id,
        productAuthList : productauthrz
    }

    const result = await store.dispatch('ism/GetMatGrp', data);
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

    const result = await store.dispatch('ism/GetMatType', data);
    if(result != null){
        MatTypeoptions.value = result.map((item, index) => ({
            id: item.materialType, 
            text: (item.materialType + ' - ' + item.mesDesc),
        }));
    }
}

const searchTermMatcode = ref('');
const clearMatSelection = () => {
  selectedMatCode.value = ''; 
  MatCodeDesc.value = ''; 
};
const onSearchMatChange = debounce(async (searchText) => {
    searchTermMatcode.value = searchText;
    if (searchTermMatcode.value.length < 3) {
        MatCodeoptions.value = []; // Clear options if less than 3 chars
    } else {
        await GetMaterial();
    }
}, 500);
const GetMaterial = async () => {
    const productauthrz = Productoptions.value.map(item => item.id);
    const data = {
        plant: store.getters['auth/getUserPlant'],
        product: selectedProduct.value?.id,
        productAuthList : productauthrz,
        matgroup: selectedModel.value?.id,
        mattype: selectedMatType.value?.id,
        searchTerm: searchTermMatcode.value
    }

    const result = await store.dispatch('ism/getMaterial', data);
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

const getNCCategory = async () => {
    const data = {
        plant: store.getters['auth/getUserPlant']
    }

    const result = await store.dispatch('ism/GetNCCategory', data);
    if(result != null){
        NCCategoryoptions.value = result.map((item, index) => ({
            id: item.id, 
            text: (item.ncCategory + ' - ' + item.ncReason),
            ncCode: item.ncCode,
            ncCategory: item.ncCategory, 
            ncReason: item.ncReason, 
        }));
    }
}

const GetSystemDeptVsUser = async () => {
    const data = {
        plant: store.getters['auth/getUserPlant'],
        Userid: store.getters['auth/getUserId']
    }

    const result = await store.dispatch('ism/GetSystemDeptVsUser', data);
    if(result != null){
        SuppOrDeptoptions.value = result.map((item, index) => ({
            id: item.dept, 
            text: (item.dept + ' - ' + item.deptName),
        }));
    }
}

const GetVendor = async () => {
    const data = {
        plant: store.getters['auth/getUserPlant']
    }

    const result = await store.dispatch('ism/GetVendor', data);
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

    const result = await store.dispatch('ism/GetCurrency', data);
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

    const result = await store.dispatch('ism/getImmidateActionList', data);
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

    const result = await store.dispatch('ism/getRootCauseList', data);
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

    const result = await store.dispatch('ism/getProcessGrp', data);
    if(result != null){
        ProcessGrpOptions.value = result.map((item, index) => ({
            id: item.procecessGrpCode, 
            text: (item.procecessGrpCode + ' - ' + item.procecessGrpDesc),
            desc: item.procecessGrpDesc,
        }));
    }
}

const buttonText = computed(() => {
    let text = '';
    if (userAction.value === 'NEW') {
        text = 'Submit';
    } 
    else if (userAction.value === 'EDIT' && IssueStatus.value === 'SUBMITED') {
        text = 'Update';
    }
    else if (userAction.value === 'ACKNOWLEDGE' && IssueStatus.value === 'SUBMITED') {
        text = 'Acknowledge';
    } else if (userAction.value === 'PDA-DECISION' && IssueStatus.value === 'OPEN') {
        text = 'Submit';
    } else if (userAction.value === 'PDA-DECISION-EDIT' && IssueStatus.value === 'PDA-DECISION') {
        text = 'Update';
    }else if (userAction.value === 'PDA-APPROVER' && IssueStatus.value === 'PDA-DECISION') {
        text = 'Approve';
    }else if (userAction.value === 'RECEIVER-ACT' && IssueStatus.value === 'ISSUED') {
        text = 'Submit';
    }else {
        text = 'Unknown Status';
    }
    return text;
});

const onClickSubmit = async () => {
    if(await submitValidation()){
        await ProcessSubmit();
    }
};

const submitValidation = async () => {
    let valid= true;
    if(IssueStatus.value == "NEW"){
        if(!isDetectionDateSelected.value || !isProductSelected.value|| !isModelSelected.value|| !isMatTypeSelected.value|| !isMatCodeSelected.value
        || !isSuppOrDeptSelected.value|| !isVendorSelected.value|| !isTotQtySelected.value|| !isNCCategorySelected.value|| !isHaveIssuerFileNCSelected.value
        ){
            toast.warning("Please Please Complete Mandatory Form Info");
            valid= false;
        }
    }
    return valid;
};

const ProcessSubmit = async () => {
    var data = new FormData();
    let url= '';
    if(IssueStatus.value === "NEW"){
        url= 'ism/ProcessSubmit';
        Issuerimages.value.forEach(image => {
            data.append('NCCategoryImgFiles', image.file);
        });

        IssuerFileNC.value.forEach(files => {
            data.append('NCCategoryFiles', files.file);
        });
        
        const formattedDate = DetectionDate.value.toISOString();
        data.append('IssueStatus', 'SUBMITED');
        data.append('DetectionDate', formattedDate);
        data.append('Product', selectedProduct.value?.id);
        data.append('Model', selectedModel.value?.id);
        data.append('MaterialType', selectedMatType.value?.id);
        data.append('MaterialCode', selectedMatCode.value?.id);
        data.append('SamplingCheck', SamplingCheck.value !== undefined ? (SamplingCheck.value?.toString() || '') : null);
        data.append('Dept', selectedSuppOrDept.value?.id);
        data.append('VendorCode', selectedVendor.value !== undefined ? (selectedVendor.value?.id?.toString() || '') : null);
        data.append('VendorDesc', selectedVendor.value !== undefined ? (selectedVendor.value?.vendDesc?.toString() || '') : null);
        data.append('TttlQty', TotQty.value !== undefined ? (TotQty.value?.toString() || '') :null );
        data.append('TttlQtyUOM', selectedTtlQtyUOM.value !== undefined ? selectedTtlQtyUOM.value?.id :null);
        data.append('AffectedCavity', AffectedCavity.value !== undefined ? (AffectedCavity.value?.toString() || '') : null);
        data.append('IssueType', selectedNCStatus.value);
        data.append('NCCode', selectedNCCategory.value?.ncCode);
        data.append('NCCategory', selectedNCCategory.value?.ncCategory);
        data.append('NCReason', selectedNCCategory.value?.ncReason);
        data.append('NCDescription', NCDescription.value !== undefined ? NCDescription.value : null);
        data.append('Comment', IssueerComment.value !== undefined ? IssueerComment.value : null);
    }
    else if (userAction.value === 'EDIT' && IssueStatus.value === 'SUBMITED' && buttonText.value == 'Update'){
        url= 'ism/issuerUpdate';
        Issuerimages.value.forEach(image => {
            data.append('NCCategoryImgFiles', image.file);
        });

        IssuerFileNC.value.forEach(files => {
            data.append('NCCategoryFiles', files.file);
        });
        
        const formattedDate = DetectionDate.value.toISOString();
        data.append('DetectionDate', formattedDate);
        data.append('SamplingCheck', SamplingCheck.value !== undefined ? (SamplingCheck.value?.toString() || '') : null);
        data.append('TttlQty', TotQty.value !== undefined ? (TotQty.value?.toString() || '') :null );
        data.append('TttlQtyUOM', selectedTtlQtyUOM.value !== undefined ? selectedTtlQtyUOM.value?.id :null);
        data.append('AffectedCavity', AffectedCavity.value !== undefined ? (AffectedCavity.value?.toString() || '') : null);
        data.append('NCCode', selectedNCCategory.value?.ncCode);
        data.append('NCCategory', selectedNCCategory.value?.ncCategory);
        data.append('NCReason', selectedNCCategory.value?.ncReason);
        data.append('NCDescription', NCDescription.value !== undefined ? NCDescription.value : null);
        data.append('Comment', IssueerComment.value !== undefined ? IssueerComment.value : null);
    }
    else if (userAction.value === 'ACKNOWLEDGE' && IssueStatus.value === 'SUBMITED' && buttonText.value == 'Acknowledge'){
        url= 'ism/issuerMngUpdate';
        
        data.append('Comment', AcknowledgeComment.value !== undefined ? AcknowledgeComment.value : null);
    }
    else if (userAction.value === 'PDA-DECISION' && IssueStatus.value === 'OPEN' && buttonText.value == 'Submit'){
        url= 'ism/pdaDecision';
        
        data.append('IssueStatus', 'PDA-DECISION');
        data.append('PDAImmediteAct', selectedImmediteActCatPDA.value !== undefined ? (selectedImmediteActCatPDA.value?.id?.toString() || '') : null);
        data.append('Comment', PDADecComment.value !== undefined ? PDADecComment.value : null);
    }
    else if (userAction.value === 'PDA-DECISION-EDIT' && IssueStatus.value === 'PDA-DECISION' && buttonText.value == 'Update'){
        url= 'ism/pdaDecisionUpdate';
        
        data.append('IssueStatus', 'PDA-DECISION');
        data.append('PDAImmediteAct', selectedImmediteActCatPDA.value !== undefined ? (selectedImmediteActCatPDA.value?.id?.toString() || '') : null);
        data.append('Comment', PDADecComment.value !== undefined ? PDADecComment.value : null);
    }
    else if (userAction.value === 'PDA-APPROVER' && IssueStatus.value === 'PDA-DECISION' && buttonText.value == 'Approve'){
        url= 'ism/pdaApproval';
        
        data.append('IssueStatus', 'ISSUED');
    }
    else if (userAction.value === 'RECEIVER-ACT' && IssueStatus.value === 'ISSUED' && buttonText.value == 'Approve'){
        url= 'ism/ReceiverAction';
        if(isreject.value == true){
            data.append('IssueStatus', 'ISSUED-REJECTED (WA)');
        }
        else{
            data.append('IssueStatus', 'ACTION-ISSUED');

            data.append('ImmActRecDetail', ImmActRecDetail.value !== undefined ? ImmActRecDetail.value : null);
            data.append('CostPC', CostPC.value !== undefined ? CostPC.value : null);
            data.append('Curency', CurencySelected.value !== undefined ? CurencySelected.value : null);
            data.append('ActionResult', ActionResult.value !== undefined ? ActionResult.value : null);
            data.append('rootcause', SelectedRootCause.value !== undefined ? (SelectedRootCause.value?.id?.toString() || '') : null);
            data.append('RootCauseDetail', RootCauseDet.value !== undefined ? RootCauseDet.value : null);
            data.append('procecessGrpCode', ProcessGroupSelected.value !== undefined ? (ProcessGroupSelected.value?.id?.toString() || '') : null);
            data.append('correctiveAct', CorrectiveAct.value !== undefined ? CorrectiveAct.value : null);
            const formattedDate = EffectiveDate.value.toISOString();
            data.append('EffectiveDate', formattedDate);
            data.append('Comment', ActionComment.value !== undefined ? ActionComment.value : null);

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
    }
    data.append('FormNumber', FormNumber.value !== undefined ? FormNumber.value : null);
    data.append('UserId', store.getters['auth/getUserId']);
    data.append('UserName', store.getters['auth/getUserName']);
    data.append('UserPlant', store.getters['auth/getUserPlant']);

    var result = await store.dispatch(url, data);
    if(result){
        if(result.success ==true){
            toast.success(result.message);
        }
        else{
            toast.error(result.message);
        }
    }
    else{
        toast.error('API Not Found');
    }
}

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
    };
    var result = await store.dispatch('ism/GetDataReport', payload);
    if(result){
        result = JSON.parse(result.data);
        if(result.success ==true){
            result = result.content;
            if(result.maindata.length > 0){
                IssueFeedbackdata.value =result.maindata[0]; 
                console.log(result.maindata)
                FormNumber.value = result.maindata[0].formNo;
                DetectionDate.value = result.maindata[0].detectionDate;
                
                const productId = result.maindata[0].product;
                const product = Productoptions.value.find(option => option.id === productId);
                if (!product) {
                    const newProduct = { id: productId, text: `${productId}` };
                    Productoptions.value.push(newProduct);
                    selectedProduct.value = newProduct;
                } else {
                    selectedProduct.value = product;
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
                    const newmaterialopt = { id: materialcode, text: `${materialcode+ ` - ` + materialdesc}`,desc:materialdesc,product:productId,matgrp:modelId,materialType:materialTypeId };
                    MatCodeoptions.value.push(newmaterialopt);
                    selectedMatCode.value = newmaterialopt;
                } else {
                    selectedMatCode.value = materialopt;
                }
                MatCodeDesc.value = materialdesc;

                SamplingCheck.value = result.maindata[0].samplingCheck;
                
                const deptId = result.maindata[0].dept;
                const deptdesc = result.maindata[0].deptName;
                const deptOpt = SuppOrDeptoptions.value.find(option => option.id === deptId);
                if (!deptOpt) {
                    const newdeptOpt = { id: deptId, text: `${deptId+ ` - ` + deptdesc}` };
                    SuppOrDeptoptions.value.push(newdeptOpt);
                    selectedSuppOrDept.value = newdeptOpt;
                } else {
                    selectedSuppOrDept.value = deptOpt;
                }

                if(deptId == "VEND"){
                    const vendorId = result.maindata[0].vendorCode;
                    const vendordesc = result.maindata[0].vendorDesc;
                    const vendorOpt = Vendoroptions.value.find(option => option.id === vendorId);
                    if (!vendorOpt) {
                        const newvendorOpt = { id: vendorId, text: `${vendorId+ ` - ` + vendordesc}`,vendDesc:`${vendordesc}` };
                        Vendoroptions.value.push(newvendorOpt);
                        selectedVendor.value = newvendorOpt;
                    } else {
                        selectedVendor.value = deptOpt;
                    }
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

                AcknowledgeComment.value = result.maindata[0].issueAcknowledgeByComment;

                if (((userAction.value === 'PDA-DECISION' && IssueStatus.value === 'OPEN') || (userAction.value === 'PDA-DECISION-EDIT' && IssueStatus.value === 'PDA-DECISION') ) 
                    && isUserStatusAuth.value){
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
                
                const RecRootCausetid = result.maindata[0].issueReceiveActionRootCause;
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

                EffectiveDate.value = result.maindata[0].effectivedate === "0001-01-01T00:00:00" ? null: moment(result.maindata[0].effectivedate).format('DD-MM-YYYY HH:mm:ss');
                ActionComment.value = result.maindata[0].issueReceiveActionComment;
            }
            else{
                toast.error("Data Not Found");
            }

            if (result && result.files) {
                // if (data.files.ncCategoryFiles) {
                //    const atchFl = data.files.ncCategoryFiles.map(async (file) => {
                //         try {
                //             console.log("Base64 String:", file.Content); // Debugging
                //             const blob = await base64ToBlob(file.Content, file.ContentType);
                //             const fileObj = new File([blob], file.FileName, { type: file.ContentType });
                //             return fileObj;
                //         } catch (error) {
                //             console.error("Error decoding base64:", error);
                //         }
                //     });
                //     IssuerFileNC.value = atchFl;
                //     console.log(IssuerFileNC.value);
                // }

                // if (data.files.ncCategoryImgFiles) {
                //     const atchFl = data.files.ncCategoryImgFiles.map(async (file) => {
                //         const blob = await base64ToBlob(file.Content, file.ContentType);
                //             const fileObj = new File([blob], file.FileName, { type: file.ContentType });
                //             return fileObj;
                //     });
                //     Issuerimages.value = await atchFl;
                //     console.log(Issuerimages.value);
                // }
            }
        }
        else{
            toast.success(result.message);
        }
    }
}

const base64ToBlob = async (base64, contentType) => {
    const byteCharacters = atob(base64);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    return new Blob([byteArray], { type: contentType });
};


onBeforeMount(async () => {
    try {
        //prevent calling api for menu before login
        if (!store.getters['auth/isLoggedIn']) return;
    }
    catch (e) {
        toast.error(e.message)
    }
});

onMounted(async () => {
    document.addEventListener('keydown', handleKeydown);
    const usrSttsAuth= await getUserStatusAuthorize();
    if(usrSttsAuth){
        UserStatusAuth.value = usrSttsAuth;
    }
    await fetchData();
});


watch(
  [selectedProduct,selectedModel, selectedMatType, selectedMatCode, selectedSuppOrDept],
  async ([newProduct,newModel,newMatType,newMatCode, newSuppOrDept], [oldProduct,oldModel,oldMatType,oldMatCode, oldSuppOrDept]) => {
    if(IssueStatus.value == "NEW"){
        
        if (userInteraction.value) {
            userInteraction.value = false;

            if (newProduct !== oldProduct) {
                await ddlProduc_onChange();
            }

            if(newMatCode){
                if (newMatCode !== oldMatCode) {
                    MatCodeDesc.value = newMatCode?.desc;
                    if (newMatCode?.product !== (selectedProduct.value?.id)) {
                        selectedProduct.value = Productoptions.value.find(p => p.id === newMatCode?.product) || '';
                        await getModel();
                        selectedModel.value = Modeloptions.value.find(p => p.id === newMatCode?.matgrp) || '';
                        selectedMatType.value = MatTypeoptions.value.find(p => p.id === newMatCode?.materialType) || '';
                    }
                }
            }
            else{
                MatCodeDesc.value = "";
            }

            if (newModel !== oldModel) {
                await ddlModel_onChange();
            }

            if (newMatType !== oldMatType) {
                await ddlMatType_onChange();
            }
        }

        if (newSuppOrDept !== oldSuppOrDept) {
            if (newSuppOrDept !== 'VEND') {
                selectedVendor.value = ''; // Clear selectedVendor if selectedSuppOrDept is not 'VEND'
            }
        }

        
    }
    else{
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
        
        if(isddlProcessGrpEnb){
            await getProcessGrp();
        }
    }
  }
);


onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown);
});

const fetchData = async () => {
    userAction.value = issueData.value.userAction || 'NEW';

    if ((issueData.value.FormNumber || '') !== '') {
        FormNumber.value = issueData.value.FormNumber || '';
        await GetData();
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


        const currentDate = new Date();
        const pastDate = new Date(currentDate);
        pastDate.setMonth(currentDate.getMonth() - SettDetectionDt.value);
        minPastMonth.value = pastDate;

        await getProduct();
        await getModel();
        await getMatType();
        await getNCCategory();
        await GetSystemDeptVsUser();
        await GetVendor();
    }
};

</script>