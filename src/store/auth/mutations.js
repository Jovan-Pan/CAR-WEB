import router from '../../router'
import { globals } from '../../main'

export default {
    setUserSession(state, payload) {
        state.userId = payload.userId;
        state.userName = payload.userName;
        state.userDep = payload.userDep;
        state.plant = payload.plant;
        state.userEmail = payload.userEmail;
        state.vendorcode = payload.vendor;
        state.vendorname = payload.vendorDescription;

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
        //REDIRECT TO DASHBOARD
        
        // router.push({name:'home'})
        const queryString = window.location.search;
        const urlParams = new URLSearchParams(queryString);
        const redirectPath = urlParams.get('redirect') || '/';
        router.push(redirectPath);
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
        
        // //REDIRECT TO LOGIN
        router.push({ name: 'login' })
        
    },

    redirectToLogin(_) {
        router.push({ name: 'login' })
    }
}