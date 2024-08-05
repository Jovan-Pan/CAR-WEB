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
                                        <Version 
                                            :version="appVersion"
                                            date="24 June, 2024" />
                                        <div class="log mb-2">
                                            <New message="Create Project > allow user to input a % for new vendor project (effect CR Report)" />
                                        </div>
                                    </div>
                                    <div class="log-item pb-2 mb-3">
                                        <Version 
                                            version="1.1.8"
                                            date="26 May, 2024" />
                                        <div class="log mb-2">
                                            <Update message="Project Submission - Added Options to Input CR By Amount" />
                                            <Update message="CR Comparison Report - Add Download CR Report Raw Format" />
                                            <Update message="CR Comparison Report - Fix Report Format" />
                                        </div>
                                    </div>
                                    <div class="log-item pb-2 mb-3">
                                        <Version 
                                            version="1.1.7"
                                            date="20 Apr, 2024" />
                                        <div class="log mb-2">
                                            <Update message="Project Creation - Allow to user to Void & Resubmit Project" />
                                            <Update message="Added Chinese Character support" />
                                            <Update message="CR Report - Add Cost Breakdown" />
                                            <Update message="Project Creation - Added New Floor Profit CR Type - Others" />
                                            <Bug message="Floor Profit Schedule - To only Show only Period that is still within CR Monitoring" />
                                        </div>
                                    </div>
                                    <div class="log-item pb-2 mb-3">
                                        <Version 
                                            version="1.1.6"
                                            date="14 Mar, 2024" />
                                        <div class="log mb-2">
                                            <Update message="Project Creation - Allow to freely update Floor Profit Schedule Qty" />
                                            <Update message="Project Close - Allow to freely update Floor Profit Result Qty" />
                                            <Bug message="Minor bugfixes"></Bug>
                                        </div>
                                    </div>
                                    <div class="log-item pb-2 mb-3">
                                        <Version 
                                            version="1.1.5"
                                            date="29 Feb, 2024" />
                                        <div class="log mb-2">
                                            <Update message="CR Report - To Include Voided Project in the list" />
                                        </div>
                                    </div>
                                    <div class="log-item pb-2 mb-3">
                                        <Version 
                                            version="1.1.4"
                                            date="22 Feb, 2024" />
                                        <div class="log mb-2">
                                            <Update message="CR Report - Update Report Formatting" />
                                        </div>
                                    </div>
                                    <div class="log-item pb-2 mb-3">
                                        <Version 
                                            version="1.1.2"
                                            date="30 Jan, 2024" />
                                        <div class="log mb-2">
                                            <New message="CR Report - By default hide result with total of 0" />
                                            <New message="Project - Show PP34/MM27 Schedule after adding material during project creation" />
                                            <Bug message="Project - Prevent Plan Project end date to backdate during project creation" />
                                            <Update message="Project - Floor Profit Project does not need to input schedule qty" />
                                        </div>
                                    </div>
                                    <div class="log-item pb-2 mb-3">
                                        <Version 
                                            version="1.1.1"
                                            date="26 Jan, 2024" />
                                        <div class="log mb-2">
                                            <New message="Add New CRMethod, Change Of Material, That Allow to Select New Material And New Vendor" />
                                            <Bug message="Minor bugfix"/>
                                        </div>
                                    </div>
                                    <div class="log-item pb-2 mb-3">
                                        <div class="d-sm-flex justify-content-between mb-2">
                                            <p class="log-version text-primary mb-0">Version 1.1.0 — <span
                                                    class="log-relese-date">18 Jan, 2024</span></p>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-primary me-3">New</span>
                                                <p class="change d-inline-block">For Floor Profit Schedules, added 2 column to calculate Schedule and Result Amount</p>
                                            </div>
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-primary me-3">New</span>
                                                <p class="change d-inline-block">Minor UI Updates</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="log-item pb-2 mb-3">
                                        <div class="d-sm-flex justify-content-between mb-2">
                                            <p class="log-version text-primary mb-0">Version 1.0.9 — <span
                                                    class="log-relese-date">09 Jan, 2024</span></p>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-primary me-3">New</span>
                                                <p class="change d-inline-block">Added Result Mass Upload</p>
                                            </div>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-danger me-3">Bug</span>
                                                <p class="change d-inline-block">Fix Floor Profit Material still registered if User added Material then change to Withour Material</p>
                                            </div>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-danger me-3">Bug</span>
                                                <p class="change d-inline-block">Fix CR Report Header misalign if there is result in the content</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="log-item pb-2 mb-3">
                                        <div class="d-sm-flex justify-content-between mb-2">
                                            <p class="log-version text-primary mb-0">Version 1.0.8 — <span
                                                    class="log-relese-date">26 Dec, 2023</span></p>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-warning me-3">Update</span>
                                                <p class="change d-inline-block">CR Comparison & CR Summary Report Change Format</p>
                                            </div>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-warning me-3">Update</span>
                                                <p class="change d-inline-block">Make Message Prompt pause on hover and last longer</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="log-item pb-2 mb-3">
                                        <div class="d-sm-flex justify-content-between mb-2">
                                            <p class="log-version text-primary mb-0">Version 1.0.7 — <span
                                                    class="log-relese-date">20 Dec, 2023</span></p>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-primary me-3">New</span>
                                                <p class="change d-inline-block">Added CR Comparison Report</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="log-item pb-2 mb-3">
                                        <div class="d-sm-flex justify-content-between mb-2">
                                            <p class="log-version text-primary mb-0">Version 1.0.6 — <span
                                                    class="log-relese-date">05 Dec, 2023</span></p>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-danger me-3">Bug</span>
                                                <p class="change d-inline-block">Fix Material Dropdown in search showing duplicate item</p>
                                            </div>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-warning me-3">Update</span>
                                                <p class="change d-inline-block">For Additional Floor Profit Project, Schedule Qty Will Populate until end of next half</p>
                                            </div>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-warning me-3">Update</span>
                                                <p class="change d-inline-block">Close Project Need to input remark if does not reach the minimum project achievement percent</p>
                                            </div>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-warning me-3">Update</span>
                                                <p class="change d-inline-block">Closed Project Only Allow to Update Result Qty of current month</p>
                                            </div>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-warning me-3">Update</span>
                                                <p class="change d-inline-block">For Floor Profit Project, Rather than All Month Schedule must be > 0, change to Total Schedule Qty must be > 0</p>
                                            </div>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-warning me-3">Update</span>
                                                <p class="change d-inline-block">CR Summary Report Added Total Columns and Allow Filter by PlanID</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="log-item pb-2 mb-3">
                                        <div class="d-sm-flex justify-content-between mb-2">
                                            <p class="log-version text-primary mb-0">Version 1.0.5 — <span
                                                    class="log-relese-date">28 Nov, 2023</span></p>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-warning me-3">Update</span>
                                                <p class="change d-inline-block">Minor UI Updates</p>
                                            </div>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-danger me-3">Bug</span>
                                                <p class="change d-inline-block">Fix Registeration Open and End Date showing wrong date</p>
                                            </div>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-warning me-3">Update</span>
                                                <p class="change d-inline-block">Department Dropdown to populate based on Users vs System vs Dept in MDM</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="log-item pb-2 mb-3">
                                        <div class="d-sm-flex justify-content-between mb-2">
                                            <p class="log-version text-primary mb-0">Version 1.0.4 — <span
                                                    class="log-relese-date">11 Nov, 2023</span></p>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-danger me-3">Bug</span>
                                                <p class="change d-inline-block">Fix Floor Profit Project Validating COPC</p>
                                            </div>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-warning me-3">Update</span>
                                                <p class="change d-inline-block">Project Summary To order by Last Updated Date</p>
                                            </div>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-danger me-3">Bug</span>
                                                <p class="change d-inline-block">Fix Filter sometime not working</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="log-item pb-2 mb-3">
                                        <div class="d-sm-flex justify-content-between mb-2">
                                            <p class="log-version text-primary mb-0">Version 1.0.3 — <span
                                                    class="log-relese-date">25 Oct, 2023</span></p>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-primary me-3">New</span>
                                                <p class="change d-inline-block">Allow Plan Project End Date to be updated while project is in progress</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="log-item pb-2 mb-3">
                                        <div class="d-sm-flex justify-content-between mb-2">
                                            <p class="log-version text-primary mb-0">Version 1.0.2 — <span
                                                    class="log-relese-date">25 Oct, 2023</span></p>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-primary me-3">New</span>
                                                <p class="change d-inline-block">To show current period in home page</p>
                                            </div>
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-primary me-3">New</span>
                                                <p class="change d-inline-block">Allow User To Input UOM For non material code project</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="log-item pb-2 mb-3">
                                        <div class="d-sm-flex justify-content-between mb-2">
                                            <p class="log-version text-primary mb-0">Version 1.0.1 — <span
                                                    class="log-relese-date">24 Oct, 2023</span></p>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-danger me-3">Bug</span>
                                                <p class="change d-inline-block">Fix Floor Profit/Expense Project not saving Schedules if the value is never updated</p>
                                            </div>
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-warning me-3">Update</span>
                                                <p class="change d-inline-block">CR Type Expense default behaviour same as Floor Profit</p>
                                            </div>
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-danger me-3">Bug</span>
                                                <p class="change d-inline-block">Fix Floor Profit project with material schedule input missing</p>
                                            </div>
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-danger me-3">Bug</span>
                                                <p class="change d-inline-block">Fix Baseline Cost issue for manual baselinecost if baseline cost lesser than 1</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="log-item pb-2 mb-3">
                                        <div class="d-sm-flex justify-content-between mb-2">
                                            <p class="log-version text-primary mb-0">Version 1.0.0 — <span
                                                    class="log-relese-date">23 Oct, 2023</span></p>
                                        </div>
                                        <div class="log mb-2">
                                            <div class="log-change d-flex align-items-start mb-2">
                                                <span class="badge badge-pills outline-badge-primary me-3">New</span>
                                                <p class="change d-inline-block">Initial Deployment</p>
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
