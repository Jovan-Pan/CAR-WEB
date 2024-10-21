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
                                            <p class="log-version text-primary mb-0">Version 1.0.0</p>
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
