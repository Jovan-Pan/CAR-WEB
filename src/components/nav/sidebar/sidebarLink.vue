<template>
    <router-link 
    :to="{ name: this.controllerName }" 
    class="dropdown-toggle" 
    :class="this.controllerName == 'powerbi' ? 'powerbi-link' : ''"
    @click="toggleMobileMenu" 
    :key="this.menuId" 
    :id="this.controllerName" >
        <div class="menu-item">
            <i :class="'bi bi-' + this.icon "></i>
            <span>{{ this.$t('menu.menu_' + this.menuName) }}</span>
        </div>
    </router-link>
</template>

<script>
export default {
    props: ['menuName', 'controllerName', 'icon', 'menuId'],
    methods :{
        toggleMobileMenu () {
            if (window.innerWidth < 991) {
                this.$store.commit('toggleSideBar', this.$store.state.is_show_sidebar);
            }
        }
    }
}
</script>