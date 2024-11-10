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
import { onMounted } from 'vue';

export default {
    setup() {
        onMounted(() => {
            const selector = document.querySelector('#sidebar a[href="' + window.location.pathname + '"]');
            if (selector) {
                const ul = selector.closest('ul.collapse');
                if (ul) {
                    let ele = ul.closest('li.menu').querySelectorAll('.dropdown-toggle');
                    if (ele) {
                        ele = ele[0];
                        setTimeout(() => {
                            ele.click();
                        });
                    }
                } else {
                    selector.click();
                }
            }
        });
    },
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