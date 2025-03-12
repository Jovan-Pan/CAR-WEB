<template>
    <div class="layout-px-spacing">
        <teleport to="#breadcrumb">
            <ul class="navbar-nav flex-row">
                <li>
                    <div class="page-header">
                        <nav class="breadcrumb-one" aria-label="breadcrumb">
                            <ol class="breadcrumb">
                                <li class="breadcrumb-item"><a href="javascript:;">{{ $t('about') }}</a></li>
                            </ol>
                        </nav>
                    </div>
                </li>
            </ul>
        </teleport>

        <div class="row layout-top-spacing">
            <div class="col-lg-12">
                <div class="statbox panel box box-shadow">
                    <div class="panel-heading">
                        <div class="row">
                            <div class="col-xl-10 col-md-10 col-sm-10 col-10">
                                <h3 class="page-title">{{ $t('about') }}</h3>
                            </div>
                        </div>
                    </div>
                    <div class="panel-body">
                        <div class="row">
                            <div class="row">
                                <div class="changelogs">
                                    <div class="log-item pb-2 mb-3">
                                        <div class="d-sm-flex justify-content-between mb-2">
                                            <p class="log-version text-primary mb-0">Version 1.0.2</p>
                                        </div>
                                        <div class="d-sm-flex justify-content-between mb-2">
                                            <span class="log-relese-date">03 12, 2025</span>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-info me-3">update</span>
                                                <p class="change d-inline-block">Dynamic Flow Configuration Flow View Only</p>
                                            </div>
                                        </div>

                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-info me-3">update</span>
                                                <p class="change d-inline-block">The Dynamic New Form for All FormType Except NCR Default Flow Is only (RaiseCar,Receiver,Issue Approval,Verification) </p>
                                            </div>
                                        </div>

                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-info me-3">update</span>
                                                <p class="change d-inline-block">Dynamic New Form Default Showing Dept, Vendor, Issue User, PIC Issuer Authorize Mail And Final Approval Issue Email</p>
                                            </div>
                                        </div>

                                        <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-primary me-3">new</span>
                                                <p class="change d-inline-block">Added 3 New Columns (Issue User, PIC Issuer Authorize Mail, Final Approval Issue Email) in Dynamic New Form</p>
                                        </div>

                                        <div class="d-sm-flex justify-content-between mb-2">
                                            <span class="log-relese-date">03 03, 2025</span>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-info me-3">update</span>
                                                <p class="change d-inline-block">The box number in dashboard will populated based on dynamic flow data</p>
                                            </div>
                                        </div>

                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-danger me-3">bug</span>
                                                <p class="change d-inline-block">Fix issue data not filter by Form Type before load data for Issue Feedback Report when redirect from the dashboard menu</p>
                                            </div>
                                        </div>

                                        <div class="d-sm-flex justify-content-between mb-2">
                                            <span class="log-relese-date">07 01, 2025</span>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-info me-3">update</span>
                                                <p class="change d-inline-block">Able to void Rejected Issue when in CAR RAISE Level Flow </p>
                                            </div>
                                        </div>

                                        <div class="d-sm-flex justify-content-between mb-2">
                                            <span class="log-relese-date">06 01, 2025</span>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-info me-3">update</span>
                                                <p class="change d-inline-block">Take Out PDA Review Action VOID</p>
                                            </div>
                                        </div>

                                        <div class="d-sm-flex justify-content-between mb-2">
                                            <span class="log-relese-date">23 12, 2024</span>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-info me-3">update</span>
                                                <p class="change d-inline-block">Set Default Status of Finding, and Ttl Qty UOM Selected From Global Setting</p>
                                            </div>
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-primary me-3">new</span>
                                                <p class="change d-inline-block">new Flow Issue Receiver Able To Appeal Issue to Move Issue Back to Raise CAR Level </p>
                                            </div>
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-primary me-3">new</span>
                                                <p class="change d-inline-block">Issuer Manager Able to VOID </p>
                                            </div>
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-info me-3">update</span>
                                                <p class="change d-inline-block">Issuer Manager Able to Change Issue To Dept and Issue To Vendor before Approve</p>
                                            </div>
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-primary me-3">new</span>
                                                <p class="change d-inline-block">Issue Feedback Report Add Condition Super Admin able to change Status Of Finding (User Group Assign As Super Admin Set up In Global Setting) </p>
                                            </div>
                                        </div>

                                        <div class="d-sm-flex justify-content-between mb-2">
                                            <p class="log-version text-primary mb-0">Version 1.0.0</p>
                                        </div>
                                        <div class="d-sm-flex justify-content-between mb-2">
                                            <span class="log-relese-date">29 11, 2024</span>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-info me-3">update</span>
                                                <p class="change d-inline-block">Display Vie Only Icon In Issue Feedback Report when User Group For View Only</p>
                                            </div>
                                        </div>
                                        <div class="d-sm-flex justify-content-between mb-2">
                                            <span class="log-relese-date">15 11, 2024</span>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-info me-3">update</span>
                                                <p class="change d-inline-block">Root Cause Detail Raise CAR Max 500 Char</p>
                                            </div>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-danger me-3">bug</span>
                                                <p class="change d-inline-block">Fix Error Submit when Remark More Than 150 Char</p>
                                            </div>
                                        </div>

                                        <div class="d-sm-flex justify-content-between mb-2">
                                            <span class="log-relese-date">12 11, 2024</span>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-info me-3">update</span>
                                                <p class="change d-inline-block">Detection Date Max Date is Today Date</p>
                                            </div>
                                        </div>

                                        <div class="d-sm-flex justify-content-between mb-2">
                                            <span class="log-relese-date">06 11, 2024</span>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-primary me-3">new</span>
                                                <p class="change d-inline-block">Add System Name in The Header</p>
                                            </div>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-info me-3">Update</span>
                                                <p class="change d-inline-block">Re Design Home Page And Rename Title Card</p>
                                            </div>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-primary me-3">New</span>
                                                <p class="change d-inline-block">Grouping Status to CAR RAISE,OPEN,PENDING APPROVAL,CLOSED</p>
                                            </div>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-danger me-3">Bug</span>
                                                <p class="change d-inline-block">Issue feedback report option Material Description and QFR Status Selection For Header Table Not In The List </p>
                                            </div>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-primary me-3">new</span>
                                                <p class="change d-inline-block">New Form NC Text Sentence </p>
                                            </div>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-primary me-3">new</span>
                                                <p class="change d-inline-block">Raise CAR Section C- Reply (Correction) : Root Cause Detail Text Can Auto Generate by Whys Text Sentence </p>
                                            </div>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-primary me-3">update</span>
                                                <p class="change d-inline-block">Section D Approval allow to VOID </p>
                                            </div>
                                        </div>

                                        <div class="d-sm-flex justify-content-between mb-2">
                                            <span class="log-relese-date">24 10, 2024</span>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-info me-3">Update</span>
                                                <p class="change d-inline-block">Raise CAR Take Out Model</p>
                                            </div>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-info me-3">Update</span>
                                                <p class="change d-inline-block">Raise CAR NC Ratio In Section A in (%) </p>
                                            </div>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-danger me-3">Bug</span>
                                                <p class="change d-inline-block">Raise CAR Section C Duplicate Attachment Everytime Update CAR by Reciver(Supllier/Vend) </p>
                                            </div>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-info me-3">Update</span>
                                                <p class="change d-inline-block">Raise CAR NC Ratio In Section C Remove Place Holde In Immedite Action Detail </p>
                                            </div>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-primary me-3">New</span>
                                                <p class="change d-inline-block">Raise CAR Section D, Add Reject Function and Issue Back To Receiver </p>
                                            </div>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-primary me-3">New</span>
                                                <p class="change d-inline-block">Raise CAR Section A, Add New Field Status Of Finding</p>
                                            </div>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-info me-3">Update</span>
                                                <p class="change d-inline-block">Raise CAR Repostition NC Category, NC Description, Total Qty</p>
                                            </div>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-info me-3">Update</span>
                                                <p class="change d-inline-block">Raise CAR Take out Validation total quantity cannot be greater than the sampling inspection quantity </p>
                                            </div>
                                        </div>


                                        <div class="d-sm-flex justify-content-between mb-2">
                                            <span class="log-relese-date">18 10, 2024</span>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-primary me-3">New</span>
                                                <p class="change d-inline-block">Add NC Qty, And NC Ratio For Section A- Raise CAR</p>
                                            </div>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-info me-3">Update</span>
                                                <p class="change d-inline-block">I commit this NC will not repeat Notes Show in Section C Only</p>
                                            </div>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-info me-3">Update</span>
                                                <p class="change d-inline-block">Take Out Cost / PC and Action Result (NC Qty) From Section C</p>
                                            </div>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-primary me-3">New</span>
                                                <p class="change d-inline-block">Add Export To Excel To Report Issue Submission</p>
                                            </div>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-info me-3">Update</span>
                                                <p class="change d-inline-block">Take Out Icon Dashboard</p>
                                            </div>
                                        </div>

                                        <div class="d-sm-flex justify-content-between mb-2">
                                            <span class="log-relese-date">17 Sept, 2024</span>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-primary me-3">New</span>
                                                <p class="change d-inline-block">Initial Deployment.</p>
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
    </div>
</template>

<script setup>
import { computed } from 'vue';
import { useStore } from 'vuex';


import Version from '../../../components/about/about_version.vue'
import New from '../../../components/about/about_new.vue'
import Update from '../../../components/about/about_update.vue'
import Bug from '../../../components/about/about_bug.vue'

const store = useStore();

const appVersion = computed(() => {
  return store.getters['appVersion']; // Assuming store is injected via provide/inject
});
</script>
