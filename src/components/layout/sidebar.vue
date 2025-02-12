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
import { useRouter } from 'vue-router';

export default {
    props: ['_navItems'],
    components: {
        sidebarItem
    },
    setup() {
        const store = useStore();
        const router = useRouter();

        const onMenuClick = (menuId,controllerName) => {
            console.log('onMenuClick triggered with:', menuId, controllerName);
            debugger
            if (menuId && controllerName) {
                store.dispatch('updateIssueData', { FormNumber: null, userAction: null });

                if (controllerName === 'issueSubmission' || controllerName === 'DynamicNewForm') {
                    router.push({
                        name: controllerName,
                        query: { forceReload: new Date().getTime() } // Add a unique timestamp
                    });
                }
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
