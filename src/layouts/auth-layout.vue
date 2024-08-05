<template>
    <!-- THIS BREADCRUMB IS ONLY FOR FIXING BUGS WHEN LOGOUT BECAUSE OF THE TELEPORT TAG, NO OTHER PURPOSE -->
    <div id="breadcrumb" class="vue-portal-target" v-show="isVisible"></div>
    <router-view></router-view>
</template>

<script>
export default {
    data(){
        return {
            isVisible: false
        }
    }
}
</script>