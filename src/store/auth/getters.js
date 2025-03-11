export default {
    isLoggedIn(state){
        //FOR CHECKING LOGIN STATUS
        //WILL RETURN TRUE IF COOKIE FOR USERDATA EXISTS
        if (window.$cookies.get('carformUserData' + state.userId) === null) return false;
        return true;
    },
    getUserId(state){
        return state.userId
    },
    getUserName(state){
        return state.userName
    },
    getUserPlant(state){
        return state.plant
    },
    getUserDept(state){
        return state.userDep
    },
    getVendorcode(state){
        return state.vendorcode
    },
    getVendorname(state){
        return state.vendorname
    },
    getUseremail(state){
        return state.userEmail
    }
}