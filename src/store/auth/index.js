import mutations from './mutations.js'
import getters from './getters.js'
import actions from './actions.js'

export default {
    namespaced: true,
    state() {
        return {
            userId: null,
            userName : null,
            userDep : null,
            plant: null,
            userEmail: null
        }
    },
    getters,
    actions,
    mutations
}