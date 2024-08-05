<template>
    <!-- DROPDOWN -->
    <SidebarDropdown v-if="isDropdown" 
    :menuName="this.menuName" 
    :controllerName="this.controllerName" 
    :icon="this.icon"
    :subMenus="this.subMenus" 
    :menuId="this.menuId"></SidebarDropdown>
    <!-- SINGLE ITEM -->
    <sideBarLink v-else 
    :menuName="this.menuName" 
    :controllerName="this.controllerName" 
    :icon="this.icon" 
    :menuId="this.menuId"
    :id="this.controllerName"></sideBarLink>
</template>

<script>
import sideBarLink from './sidebarLink.vue'
import SidebarDropdown from './sidebarDropdown.vue';

export default {
    components: {
        SidebarDropdown,sideBarLink
    },
    props: ['menuName', 'controllerName', 'nature', 'icon', 'subMenus', 'menuId'],
    computed: {
        isDropdown() {
            return this.nature === 'Dropdown'
        },
    }
}
</script>