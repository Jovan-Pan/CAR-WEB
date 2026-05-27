<template>
    <!--  BEGIN SIDEBAR  -->
    <div class="sidebar-wrapper sidebar-theme">
        <nav ref="menu" id="sidebar">
            <div class="shadow-bottom"></div>

            <perfect-scrollbar class="list-unstyled menu-categories" tag="ul"
                :options="{ wheelSpeed: 0.5, swipeEasing: !0, minScrollbarLength: 40, maxScrollbarLength: 300, suppressScrollX: true }">
                <li class="menu" v-for="item in navItems" :key="item.menuId" @click.stop="onMenuClick(item.menuId, item.controllerName)">
                    <sidebarItem v-if="item.visible == true" :menuName="item.menuName" :controllerName="item.controllerName"
                        :nature="item.nature" :icon="item.icon" :subMenus="item.subMenus" :menuId="item.menuId">
                    </sidebarItem>
                </li>
            </perfect-scrollbar>
        </nav>
    </div>
    <!--  END SIDEBAR  -->
</template>

<script>
import sidebarItem from '../nav/sidebar/sidebarNavList.vue';
import { useStore } from 'vuex';

export default {
    props: ['_navItems'],
    components: {
        sidebarItem
    },
    setup() {
        const store = useStore();

        const onMenuClick = (menuId, controllerName) => {
            if (menuId && controllerName) {
                store.dispatch('updateIssueData', { FormNumber: null, userAction: null });
                // Navigation is handled by sidebarLink.vue / sidebarDropdown.vue.
                // Do NOT call router.push() here — it would fire concurrently with the
                // child's router-link navigation and crash Vue (parentNode null / __vnode null).
            }
        };

        return {
            onMenuClick,
            store,
        };
    },
    computed: {
        navItems() {
            return this._navItems
        }
    },
}
</script>
