import mutations from './mutations.js'
import getters from './getters.js'
import actions from './actions.js'

export default {
    namespaced: true,
    state() {
        return {
            menuSetting: null,
            commonDateFormat: 'DD-MM-YYYY',
            commonDateFormatWithTime : 'DD-MM-YYYY HH:MM',
            commonDateFormatFlatPickr: 'd-m-Y',
            commonDateFormatFlatPickrWithTime: 'd-m-Y H:i'
        }
    },
    getters,
    actions,
    mutations
}