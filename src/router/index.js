import { createRouter, createWebHistory } from 'vue-router';
import Login from '../views/auth/login.vue';
import Home from '../views/Home.vue';
import issueSubmission from '../views/pages/issueSubmission.vue';
import issueFeedBackRpt from '../views/pages/issueFeedBackRpt.vue';
import rootCauseCategory from '../views/pages/rootCauseCategory';
import immedieteActionCategory from '../views/pages/immedieteActionCategory';

import sendemailsetting from '../views/pages/sendemailsetting.vue';
import errorLog from '../views/pages/errorLog.vue';
import NcTextSentence from '../views/pages/NCTextSentence';
import store from '../store';
import NotFound from '../views/pages/error/notfound';
import Unauthorized from '../views/pages/error/unauthorized';
import About from '../views/pages/common/about';
import Personalization from '../views/pages/common/personalization';
import CARCategory from '../views/pages/CARCategory';
import RiskCategory from '../views/pages/RiskCategory';
import Typeofcontravention from '../views/pages/Typeofcontravention';
import PossibleHazards from '../views/pages/PossibleHazards';
import DynamicFormConfiguration from '../views/pages/DynamicFormConfiguration'
import DynamicNewForm from '../views/pages/DynamicNewForm.vue';
import DynamicFlowConfiguration from '../views/pages/DynamicFlowConfiguration'
import TableMappingFieldName from '../views/pages/TableMappingFieldName'
import WorkFlowHistory from '../views/pages/WorkFlowHistory'
import DraftCAR from '../views/pages/DraftCAR'
import Process from '../views/pages/Process';

const routes = [
    //Process
    {
        path: '/pages/Process', name: 'Process',
        component: Process,
        meta: {
            requiresAuth: true
        }
    },
    // WorkFlowHistory
    {
        path: '/pages/WorkFlowHistory', name: 'WorkFlowHistory',
        component: WorkFlowHistory,
        meta: {
            requiresAuth: true
        }
    },
    //TableMappingFieldName
    {
        path: '/pages/TableMappingFieldName', name: 'TableMappingFieldName',
        component: TableMappingFieldName,
        meta: {
            requiresAuth: true
        }
    },
    //DynamicFlowConfiguration
    {
        path: '/pages/DynamicFlowConfiguration', name: 'DynamicFlowConfiguration',
        component: DynamicFlowConfiguration,
        meta: {
            requiresAuth: true
        }
    },
    // DynamicNewForm
    {
        path: '/pages/DynamicNewForm', name: 'DynamicNewForm',
        component: DynamicNewForm,
        meta: {
            requiresAuth: true
        }
    },
   // DynamicFormConfiguration
    {
        path: '/pages/DynamicFormConfiguration', name: 'DynamicFormConfiguration',
        component: DynamicFormConfiguration,
        meta: {
            requiresAuth: true
        }
    },
    //PossibleHazards
    {
        path: '/pages/PossibleHazards', name: 'PossibleHazards',
        component: PossibleHazards,
        meta: {
            requiresAuth: true
        }
    },
    //Typeofcontravention
    {
        path: '/pages/Typeofcontravention', name: 'Typeofcontravention',
        component: Typeofcontravention,
        meta: {
            requiresAuth: true
        }
    },
    //RiskCategory
    {
        path: '/pages/RiskCategory', name: 'RiskCategory',
        component: RiskCategory,
        meta: {
            requiresAuth: true
        }
    },
     //CARCategory
     {
        path: '/pages/CARCategory', name: 'CARCategory',
        component: CARCategory,
        meta: {
            requiresAuth: true
        }
    },
    //Login
    {
        path: '/auth/login', name: 'login',
        component: Login,
        meta: {
            requiresAuth: true
        }
    },
    //dashboard
    {
        path: '/', name: 'home',
        component: Home,
        meta: {
            requiresAuth: true
        }
    },
    //CreateCARIssue
    {
        path: '/pages/issueSubmission', name: 'issueSubmission',
        component: issueSubmission,
        meta: {
            requiresAuth: true
        }
    },
    //Report issue feedback
    {
        path: '/pages/issueFeedBackRpt', name: 'issueFeedBackRpt',
        component: issueFeedBackRpt,
        meta: {
            requiresAuth: true
        }
    },
    //rootCauseCategory
    {
        path: '/pages/rootCauseCategory', name: 'rootCauseCategory',
        component: rootCauseCategory,
        meta: {
            requiresAuth: true
        }
    },
    //immedieteActionCategory
    {
        path: '/pages/immedieteActionCategory', name: 'immedieteActionCategory',
        component: immedieteActionCategory,
        meta: {
            requiresAuth: true
        }
    },
    //sendemailsetting
    {
        path: '/pages/sendemailsetting', name: 'sendemailsetting',
        component: sendemailsetting,
        meta: {
            requiresAuth: true
        }
    },
    //errorLog
    {
        path: '/pages/errorLog', name: 'ErrorLog',
        component: errorLog,
        meta: {
            requiresAuth: true
        }
    },
    //NcTextSentence
    {
        path: '/pages/NcTextSentence', name: 'NcTextSentence',
        component: NcTextSentence,
        meta: {
            requiresAuth: true
        }
    },
    //auth
    {
        path: '/auth/login',
        name: 'login',
        component: () => import('../views/auth/login.vue'),
        meta: { layout: 'auth' },
    },
    {
        path: '/oidc-callback',
        name: 'oidc-callback',
        component: () => import('../views/auth/oidc-callback.vue'),
        meta: { layout: 'auth' },
    },
    {
        path: '/oidc-signout-callback',
        name: 'oidc-signout-callback',
        component: () => import('../views/auth/oidc-signout-callback.vue'),
        meta: { layout: 'auth' },
    },
    //not found
    {
        name: 'notfound',
        path: '/:notFound(.*)',
        component: NotFound,
        meta: { layout: 'auth' },
    },
    //unauthorized
    {
        name: 'unauthorized',
        path: '/unauthorized',
        component: Unauthorized,
        meta: { layout: 'auth' }
    },
    //about
    {
        name: 'about',
        path: '/about',
        component: About,
        meta: {
            requiresAuth: true
        },
    },
    //personalization
    {
        name: 'personalization',
        path: '/personalization',
        component: Personalization,
        meta: {
            requiresAuth: false
        },
    },
    //DraftCar
    {
        name: 'DraftCAR',
        path: '/pages/DraftCar',
        component: DraftCAR,
        meta: {
            requiresAuth: true
        }
    }
];

const router = new createRouter({
    mode: 'history',
    base: '/carform/',
    history: createWebHistory('/carform/'),
    linkExactActiveClass: 'active',
    routes,
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) {
            return savedPosition;
        } else {
            return { left: 0, top: 0 };
        }
    },
});

router.beforeEach((to, from, next) => {
    console.log(`[router] ${from.fullPath} → ${to.fullPath} | isLoggedIn=${store.getters['auth/isLoggedIn']}`);

    if (to.meta && to.meta.layout && to.meta.layout == 'auth') {
        store.commit('setLayout', 'auth');
    } else {
        store.commit('setLayout', 'app');
    }

    if (to.matched.some(record => record.meta.requiresAuth)) {
        // this route requires auth, check if logged in
        // if not, redirect to login page.
        if (!store.getters['auth/isLoggedIn']) {
            console.log('[router] → redirect to login (not logged in)');
            next({ name: 'login' , query: { redirect: to.fullPath } });
            return;
        }

        //loop through menu to check for authorization
        var menuSetting = store.getters['common/getMenuSetting'];

        if (menuSetting) {
            for (var menu of menuSetting) {
                if (menu.controllerName && menu.controllerName == to.name) {
                    console.log('[router] → next(true) via top-level menu match');
                    next(true);
                    return;
                };

                //loop submenus if any
                if (menu.subMenus) {
                    for (var subMenu of menu.subMenus)
                        if (subMenu.controllerName && subMenu.controllerName == to.name) {
                            console.log('[router] → next(true) via submenu match');
                            next(true);
                            return;
                        }
                }
            }

            //go to unauthorized page if no matching menu is found
            console.log('[router] → redirect to unauthorized (route not in menu)');
            next({ name: 'unauthorized' })
            return;
        }
    }

    console.log('[router] → next(true) fallthrough');
    next(true);
});

export default router;
