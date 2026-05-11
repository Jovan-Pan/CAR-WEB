<template>
  <div class="form auth-boxed">
    <div class="form-container outer">
      <div class="form-form">
        <div class="form-form-wrap">
          <div class="form-container">
            <div class="form-content text-center">
              <img src="@/assets/images/logo_shimano.svg" class="navbar-logo shimano-logo logo-login mb-3" alt="logo" />
              <p class="mb-2">CAR {{ $t ? $t('system') : 'System' }}</p>
              <p style="font-size:1.2em;font-weight:bold;">Signing In...</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useStore } from 'vuex';
import '@/assets/sass/authentication/auth-boxed.scss';

const store = useStore();
const router = useRouter();
onMounted(async () => {
  if (window.$appSetting.oidcManager) {
    try {
      const user = await window.$appSetting.oidcManager.signinRedirectCallback();
      window.$appSetting.setOIDCUser(user);
      window.dispatchEvent(new Event('oidcUserChanged'));

      await store.dispatch('auth/oidcSilentRefresh', user);
      const redirectTo = sessionStorage.getItem('oidc_redirect') || '/';
      sessionStorage.removeItem('oidc_redirect');
      router.replace(redirectTo);
    } catch (e) {
      // Preserve the intended destination so login.vue can redirect there after re-auth
      const storedRedirect = sessionStorage.getItem('oidc_redirect');
      if (storedRedirect && storedRedirect !== '/') {
        router.replace({ path: '/auth/login', query: { redirect: storedRedirect } });
      } else {
        router.replace('/auth/login');
      }
    }
  } else {
    router.replace('/auth/login');
  }
});
</script>

<style>
</style>
