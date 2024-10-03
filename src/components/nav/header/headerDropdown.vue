<template>
    <a href="javascript:;" class="dropdown-toggle">
        <div class="menu-item">
            <!-- <vue-feather :type="this.icon" size="18" tag="svg"></vue-feather> -->
            <i :class="'bi bi-' + this.icon "></i>
            <span>{{ this.$t('menu.menu_' + this.menuName) }}</span>
        </div>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
            class="feather feather-chevron-down">
            <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
    </a>
    <ul class="collapse submenu list-unstyled">
        <div v-for="item in subMenus" :key="item.menuId">
            <li v-if="item.nature === 'Dropdown'" class="sub-sub-submenu-list">
                <a href="javascript:;" class="dropdown-toggle">
                    {{ this.$t('menu.menu_' + item.menuName) }}
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                        class="feather feather-chevron-right">
                        <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                </a>
                <ul class="collapse list-unstyled sub-submenu">
                    <li v-for="menu in item.subMenus" v-if="item.visible"><router-link :to="{ name: menu.controllerName }"
                            :key="menu.menuId">{{ this.$t('menu.menu_' + item.menuName) }}</router-link></li>
                </ul>
            </li>
            <li v-else v-if="item.visible">
                <router-link 
                    :id="item.controllerName" 
                    :class="item.controllerName == 'powerbi' ? 'powerbi-link' : ''"
                    :target="item.nature === 'ExternalLink' ? '_blank' : '' " 
                    :to="{ name: item.controllerName }" 
                    :key="item.menuId">{{ this.$t('menu.menu_' + item.menuName) }}</router-link>
            </li>
        </div>
    </ul>
</template>

<script>
export default {
    props: ['menuName', 'controllerName', 'icon', 'subMenus', 'menuId']
}
</script>