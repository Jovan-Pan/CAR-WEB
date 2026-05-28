<template>
    <router-link
    :to="{ name: controllerName }"
    class="dropdown-toggle"
    :class="controllerName == 'powerbi' ? 'powerbi-link' : ''"
    @click="handleClick"
    :key="menuId"
    :id="controllerName" >
        <div class="menu-item">
            <i :class="'bi bi-' + icon"></i>
            <span>{{ $t('menu.menu_' + menuName) }}</span>
        </div>
    </router-link>
</template>

<script>
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';

export default {
    props: ['menuName', 'controllerName', 'icon', 'menuId'],
    setup(props) {
        const store = useStore();
        const router = useRouter();

        const handleClick = (event) => {
            if (window.innerWidth < 991) {
                store.commit('toggleSideBar', store.state.is_show_sidebar);
            }
            if (props.controllerName === 'issueSubmission' || props.controllerName === 'DynamicNewForm') {
                // Prevent router-link from navigating so we can add the forceReload query param.
                event.preventDefault();
                store.dispatch('updateIssueData', { FormNumber: null, userAction: null });
                router.push({
                    name: props.controllerName,
                    query: { forceReload: new Date().getTime() }
                }).catch(err => {
                    if (err.name !== 'NavigationDuplicated') { console.error(err); }
                });
            }
            // For all other routes: let router-link handle navigation naturally.
        };

        return { handleClick };
    }
}
</script>