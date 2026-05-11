import router from '../../router'
import { globals } from '../../main'

export default {
    setUserSession(state, payload) {
        state.userId = payload.userId ?? state.userId;
        state.userName = payload.userName ?? state.userName;
        state.userDep = payload.userDep ?? state.userDep;
        state.plant = payload.plant ?? state.plant;
        state.userEmail = payload.userEmail ?? state.userEmail;
        state.vendorcode = payload.vendor ?? state.vendorcode;
        state.vendorname = payload.vendorDescription ?? state.vendorname;
        state.userDeptAccess = payload.userDeptAccess ?? state.userDeptAccess;
        state.plantList = payload.plantList ?? state.plantList;

        const userData = {
            userId: state.userId,
            userName: state.userName,
            userDep: state.userDep,
            plant: state.plant,
            userEmail: state.userEmail,
            vendorcode: state.vendorcode,
            vendorname: state.vendorname, 
        }
        //CLEAR PAST COOKIE FOR USERDATA
        window.$cookies.remove('carformUserData' + state.userId)
        //SAVE USER SESSION IN COOKIE
        window.$cookies.set('carformUserData' + state.userId, JSON.stringify(userData))

        // Only redirect when userId was provided in payload (full login) and not suppressed
        if (payload.userId && !payload.skipRedirect) {
            const queryString = window.location.search;
            const urlParams = new URLSearchParams(queryString);
            const redirectPath = urlParams.get('redirect') || '/';
            console.warn('[setUserSession] navigating to:', redirectPath, '| current URL:', window.location.href);
            console.trace('[setUserSession] navigation stack trace');
            router.push(redirectPath);
        }
    },
    getUserSession(state) {
        //CLEAR OTPUSER LOCALSTORAGE
        
        var currentUser = globals.$store.getters['auth/getUserId'];
        //GET CURRENT SESSION BASED ON COOKIE
        var userData = window.$cookies.get('carformUserData' + currentUser)
        if (userData === null){
            router.push({ name: 'login' });
        } 
        else{
            state.userId = userData.userId
            state.userName = userData.userName
            state.userDep = userData.userDep
            state.plant = userData.plant
            state.userEmail = userData.userEmail
            state.vendorcode= userData.vendorcode
            state.vendorname= userData.vendorname
        }
        
    },
    clearUserSession(state) {
        //CLEAR COOKIE
        var currentUser = state.userId;
        window.$cookies.remove('carformMenuSetting' + currentUser);
        window.$cookies.remove('carformUserData' + currentUser)

        state.userId = null
        state.userName = null
        state.userDep = null
        state.plant = null
        state.userEmail = null
        state.vendorcode = null
        state.vendorname = null

        const currentPath = router.currentRoute.value.fullPath;
        if (currentPath && !currentPath.startsWith('/auth/')) {
            router.push({ name: 'login', query: { redirect: currentPath } });
        } else {
            router.push({ name: 'login' });
        }
    },

    redirectToLogin(_) {
        router.push({ name: 'login' })
    },
}