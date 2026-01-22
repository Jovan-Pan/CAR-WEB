import { createStore } from 'vuex';
import i18n from '../i18n';

import authModule from './auth/index'
import commonModule from './common/index'
import configModule from './config/index'

import IssueSubmissionModule from './issuesubmission/index'
import issueFeedBackRptModule from './issueFeedBackRpt/index'
import sendemailsettingModule from './sendemailsetting/index'
import MasterDataModule from './MasterData/index'
import errorLogModule from './errorLog/index'
import immediateActionModule from './ImmediateActionCategory/index'
import NCTextSentenceModule from './MasterData/./NCTextSentence'
import CARCategoryModdule from './MasterData/./CARCategory'
import PossibleHazardsModdule from './MasterData/./PossibleHazards'
import TypeofcontraventionModule from './MasterData/./Typeofcontravention'
import RiskCategoryModule from './MasterData/./RiskCategory'
import DynamicFormConfigurationModule from './DynamicFormConfiguration/index'
import DynamicNewFormModule from './DynamicNewForm/Index';
import DynamicFlowConfigurationModule from './DynamicFlowConfiguration/index';
import TableMappingFieldNameModule from './TableMappingFieldName/index';
import WorkFlowHistoryModule from './WorkFlowHistory/index';
import DraftCARModule from './DraftCAR/index';
import Process from './MasterData/./Process';

import createPersistedState from "vuex-persistedstate";
import packageInfo from "../../package.json";


export default new createStore({
    modules: {
        auth: authModule,
        common: commonModule,
        config: configModule,
        ism:IssueSubmissionModule,
        ifbr:issueFeedBackRptModule,
        sms:sendemailsettingModule,
        msd:MasterDataModule,
        el:errorLogModule,
        iac:immediateActionModule,
        ncts:NCTextSentenceModule,
        ccm:CARCategoryModdule,
        phm:PossibleHazardsModdule,
        toc:TypeofcontraventionModule,
        rcm:RiskCategoryModule,
        dfc:DynamicFormConfigurationModule,
        dnf:DynamicNewFormModule,
        dfl:DynamicFlowConfigurationModule,
        tmf:TableMappingFieldNameModule,
        wlh:WorkFlowHistoryModule,
        DraftCAR: DraftCARModule,
        Process: Process
    },
    state: {
        packageVersion: packageInfo.version,
        layout: 'app',
        is_show_sidebar: true,
        is_show_search: false,
        is_dark_mode: false,
        dark_mode: 'light',
        // locale: 'en',
        locale: localStorage.getItem('i18n_locale') || 'en',
        menu_style: 'horizontal',
        layout_style: 'full',
        isLoading:false,
        countryList: [
            { code: 'zh', name: 'Chinese' },
            { code: 'en', name: 'English' },
            { code: 'kh', name: 'Cambodia' }
        ],
        issueData: {
            FormNumber: null,
            userAction: null,
        },
        ParamDashboardToReport: {
            paramStatus: null,
        },
    },
    mutations: {
        setLayout(state, payload) {
            state.layout = payload;
        },
        toggleSideBar(state, value) {
            state.is_show_sidebar = value;
        },
        toggleSearch(state, value) {
            state.is_show_search = value;
        },
        // toggleLocale(state, value) {
        //     value = value || 'en';
        //     i18n.global.locale = value;
        //     localStorage.setItem('i18n_locale', value);
        //     state.locale = value;
        // },
        toggleLocale(state, value) {
            value = value || 'en';
            state.locale = value;
            i18n.global.locale = value;
            localStorage.setItem('i18n_locale', value);
        },
        toggleDarkMode(state, value) {
            //light|dark|system
            value = value || 'light';
            localStorage.setItem('dark_mode', value);
            state.dark_mode = value;
            if (value == 'light') {
                state.is_dark_mode = false;
            } else if (value == 'dark') {
                state.is_dark_mode = true;
            } else if (value == 'system') {
                if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
                    state.is_dark_mode = true;
                } else {
                    state.is_dark_mode = false;
                }
            }

            if (state.is_dark_mode) {
                document.querySelector('body').classList.add('dark');
            } else {
                document.querySelector('body').classList.remove('dark');
            }
        },
        toggleMenuStyle(state, value) {
            //horizontal|vertical|collapsible-vertical
            value = value || '';
            localStorage.setItem('menu_style', value);
            state.menu_style = value;
            if (!value || value === 'vertical') {
                state.is_show_sidebar = true;
            } else if (value === 'collapsible-vertical') {
                state.is_show_sidebar = false;
            }
        },
        toggleLayoutStyle(state, value) {
            //boxed-layout|large-boxed-layout|full
            value = value || '';
            localStorage.setItem('layout_style', value);
            state.layout_style = value;
        },
        triggerLoading(state, value){
            state.loadingMessage = '';
            state.isLoading = value;
        },
        setIssueData(state, data) {
            state.issueData = data;
        },
        setParamDashboardToReport(state, data) {
            state.paramStatus = data;
        }
    },
    getters: {
        appVersion: (state) => {
            return state.packageVersion
        },
        layout(state) {
            return state.layout;
        },
        isLoading(state) {
            return state.isLoading;
        },
        isDarkMode(state){
            return state.is_dark_mode
        },
        issueData: (state) => state.issueData,
        paramStatus: (state) => state.paramStatus,
        locale: (state) => state.locale,
        countryList: (state) => state.countryList

    },
    actions: {
        logout({dispatch}){
            dispatch('auth/logout')     
        },
        updateIssueData({ commit }, data) {
            commit('setIssueData', data);
        },
        sendParamDashboardToReport({ commit }, data) {
            commit('setParamDashboardToReport', data);
        }
    },
    plugins: [
        createPersistedState({
          paths: ['auth', 'issueData'],
        }),
      ],
});
