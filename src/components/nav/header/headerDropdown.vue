<template>
  <a href="javascript:;" class="dropdown-toggle">
    <div class="menu-item">
      <i :class="`bi bi-${icon}`"></i>
      <span>{{ $t('menu.menu_' + menuName) }}</span>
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
          {{ $t('menu.menu_' + item.menuName) }}
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
               class="feather feather-chevron-right">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </a>
        <ul class="collapse list-unstyled sub-submenu">
          <li v-for="menu in item.subMenus" :key="menu.menuId" v-if="menu.visible">
            <router-link :to="{ name: menu.controllerName }">{{ $t('menu.menu_' + menu.menuName) }}</router-link>
          </li>
        </ul>
      </li>
      <li v-else-if="item.visible">
        <router-link
          :id="item.controllerName"
          :class="{ 'powerbi-link': item.controllerName === 'powerbi' }"
          :target="item.nature === 'ExternalLink' ? '_blank' : ''"
          @click="(e) => onMenuClick(e, item.menuId, item.controllerName)"
          :to="{ name: item.controllerName }">
          {{ $t('menu.menu_' + item.menuName) }}
        </router-link>
      </li>
    </div>
  </ul>
</template>

<script>
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';

export default {
  props: {
    menuName: { type: String, required: true },
    controllerName: { type: String, required: false },
    icon: { type: String, required: true },
    subMenus: { type: Array, default: () => [] },
    menuId: { type: [String, Number], required: true }
  },
  setup() {
    const store = useStore();
    const router = useRouter();

    const onMenuClick = (event, menuId, controllerName) => {
      if (menuId && controllerName) {
        store.dispatch('updateIssueData', { FormNumber: null, userAction: null });

        if (controllerName === 'issueFeedBackRpt') {
          localStorage.removeItem("PreviousData");
          localStorage.setItem("FromIFBReport", "true");
        }

        if (controllerName === 'issueSubmission' || controllerName === 'DynamicNewForm') {
          // Prevent router-link from navigating — we need the forceReload query param.
          event.preventDefault();
          router.push({
            name: controllerName,
            query: { forceReload: new Date().getTime() }
          }).catch(err => {
            if (err.name !== 'NavigationDuplicated') { console.error(err); }
          });
        }
        // For all other routes: let router-link handle navigation naturally.
        // Calling router.push() AND letting router-link navigate causes double navigation
        // which crashes Vue with 'Cannot read properties of null (reading parentNode)'.
      }
    };

    return {
      onMenuClick,
    };
  }
};
</script>
