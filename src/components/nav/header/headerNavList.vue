<template>
    <!-- DROPDOWN -->
    <headerDropdown v-if="isDropdown" 
    :menuName="this.menuName" 
    :controllerName="this.controllerName" 
    :icon="this.icon"
    :subMenus="this.subMenus" 
    :menuId="this.menuId"></headerDropdown>
    <!-- SINGLE ITEM -->
   <headerLink v-else
   :menuName="this.menuName" 
    :controllerName="this.controllerName" 
    :icon="this.icon" 
    :menuId="this.menuId"
    :id="this.controllerName"></headerLink>
</template>

<script>
import headerDropdown from './headerDropdown.vue'
import headerLink from './headerLink.vue'

export default {
    components:{
        headerDropdown, headerLink
    },
    props: ['menuName', 'controllerName', 'nature', 'icon', 'subMenus', 'menuId'],
    computed: {
        isDropdown() {
            return this.nature === 'Dropdown'
        },
        isLink() {
            this.nature === 'Link'
        }
    }
}
</script>