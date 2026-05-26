<template>
    <a class="dropdown-toggle" data-bs-toggle="collapse" :data-bs-target="dropdownIdHashTag" :aria-controls="dropdownId"
        aria-expanded="false">
        <div class="menu-item">
            <i :class="'bi bi-' + this.icon "></i>
            <span>{{ this.$t('menu.menu_' + this.menuName) }}</span>
        </div>
        <div>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                class="feather feather-chevron-right">
                <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
        </div>
    </a>
    <ul :id="dropdownId" class="collapse submenu list-unstyled" data-bs-parent="#sidebar">
        <li v-for="item in subMenus" :key="item.menuId">
            <a v-if="item.nature === 'Dropdown'" class="dropdown-toggle"  rel="noopener noreferrer"
                :data-bs-parent="dropdownIdHashTag" data-bs-toggle="collapse" role="button" aria-expanded="false">
                {{ this.$t('menu.menu_' + item.menuName) }}
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                    class="feather feather-chevron-right">
                    <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
            </a>
            <ul v-if="item.nature === 'Dropdown'" :id="'pages-' + item.menuId"
                class="collapse list-unstyled sub-submenu">
                <li v-for="menu in item.subMenus" :key="menu.menuId"> <router-link :to="{ name: menu.controllerName }"
                        @click="handleSubmenuRouterLinkClick(menu.menuId, menu.controllerName)"> {{ this.$t('menu.menu_' + menu.menuName) }}
                    </router-link>
                </li>
            </ul>

            <router-link v-else-if="item.visible" 
            :id="item.controllerName" 
            :target="item.nature === 'ExternalLink' ? '_blank' : '' " 
            :to="{ name: item.controllerName }" 
            @click="handleSubmenuRouterLinkClick(item.menuId, item.controllerName)"  :key="item.menuId"
            :class="item.controllerName == 'powerbi' ? 'powerbi-link' : ''"
            >
                {{ this.$t('menu.menu_' + item.menuName) }}
            </router-link>
        </li>
    </ul>
</template>

<script>
import { onMounted } from 'vue';
import { useStore } from 'vuex'; 
import { useRouter } from 'vue-router';

export default {
    setup(props) {
        const store = useStore();
        const router = useRouter();

        onMounted(() => {
            console.log('[sidebarDropdown] FIXED version mounted — menuId:', props.menuId);
            const selector = document.querySelector('#sidebar a[href="' + window.location.pathname + '"]');
            if (!selector) return;
            const ul = selector.closest('ul.collapse');
            if (!ul) return;
            // Only expand the dropdown that owns this URL's submenu.
            // Each sidebarDropdown instance runs this hook — guard ensures only
            // the matching one calls show(), preventing multiple Bootstrap toggles
            // on the same element which corrupt animation state.
            if (ul.id !== 'pages-' + props.menuId) return;
            console.log('[sidebarDropdown] Expanding dropdown for:', ul.id);
            if (window.bootstrap?.Collapse) {
                const bsCollapse = window.bootstrap.Collapse.getOrCreateInstance(ul, { toggle: false });
                bsCollapse.show();
            }
        });

        const handleSubmenuRouterLinkClick = (menuId, controllerName) => {
            if (window.innerWidth < 991) {
                store.commit('toggleSideBar', store.state.is_show_sidebar);
            }

            if (menuId && controllerName) {
                store.dispatch('updateIssueData', { FormNumber: null, userAction: null });

                if (controllerName === 'issueSubmission' || controllerName === 'DynamicNewForm') {
                    router.push({
                        name: controllerName,
                        query: { forceReload: new Date().getTime() }
                    }).catch(err => {
                        
                        if (err.name !== 'NavigationDuplicated') {
                            console.error(err);
                        }
                    });
                } else {
                    router.push({ name: controllerName }).catch(err => {
                        if (err.name !== 'NavigationDuplicated') {
                            console.error(err);
                        }
                    });
                }
            }
        };

        return {
            handleSubmenuRouterLinkClick 
        };
    },
    props: ['menuName', 'controllerName', 'icon', 'subMenus', 'menuId'],
    computed: {
        dropdownId() {
            return 'pages-' + this.menuId
        },
        dropdownIdHashTag() {
            return '#pages-' + this.menuId
        }
    },
    methods:{
      
        toggleMobileMenu() {
            if (window.innerWidth < 991) {
                this.$store.commit('toggleSideBar', this.$store.state.is_show_sidebar);
            }
        }
    }
}
</script>