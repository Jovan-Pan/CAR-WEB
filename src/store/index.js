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
        ncts:NCTextSentenceModule
    },
    state: {
        packageVersion: packageInfo.version,
        layout: 'app',
        is_show_sidebar: true,
        is_show_search: false,
        is_dark_mode: false,
        dark_mode: 'light',
        locale: 'en',
        menu_style: 'horizontal',
        layout_style: 'full',
        isLoading:false,
        countryList: [
            { code: 'zh', name: 'Chinese' },
            { code: 'en', name: 'English' }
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
        toggleLocale(state, value) {
            value = value || 'en';
            i18n.global.locale = value;
            localStorage.setItem('i18n_locale', value);
            state.locale = value;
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
        paramStatus: (state) => state.paramStatus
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
