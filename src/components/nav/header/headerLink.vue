<template>
    <!-- SINGLE ITEM -->
    <router-link 
        :to="{ name: this.controllerName }" 
        class="dropdown-toggle" 
        :class="this.controllerName == 'powerbi' ? 'powerbi-link' : ''"
        :key="this.menuId" 
        :id="this.controllerName" >
        <div>
            <div class="menu-item">
                <!-- <vue-feather :type="this.icon" size="18" tag="svg"></vue-feather> -->
                <i :class="'bi bi-' + this.icon "></i>
                <span>{{ this.$t('menu.menu_' + this.menuName) }}</span>
            </div>

        </div>
    </router-link>
</template>

<script>
export default {
    props: ['menuName', 'controllerName', 'icon', 'menuId']
}
</script>