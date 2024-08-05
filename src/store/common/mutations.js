import { globals } from '../../main'

export default {
    setMenuSetting(state, payload) {
        var currentUser = globals.$store.getters['auth/getUserId'];
        if (currentUser) {
            //CLEAR PAST COOKIE FOR MENUSETTING
            window.$cookies.remove('carformMenuSetting' + currentUser)
            //SET CURRENT MENUSETTING STATE
            state.menuSetting = payload;
            //SAVE MENU SETTING IN COOKIE, EXPIRY 1 HOUR
            window.$cookies.set('carformMenuSetting' + currentUser, JSON.stringify(payload))
        }
    },
    getMenuSetting(state) {
        var currentUser = globals.$store.getters['auth/getUserId'];
                
        var menuSetting = window.$cookies.get('carformMenuSetting' + currentUser)
        if (menuSetting === null) return;
        
        state.menuSetting = menuSetting
    }
}