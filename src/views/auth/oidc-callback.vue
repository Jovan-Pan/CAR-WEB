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
  const savedRedirect = sessionStorage.getItem('oidc_redirect') || '/';
  sessionStorage.removeItem('oidc_redirect');

  if (window.$appSetting.oidcManager) {
    try {
      const user = await window.$appSetting.oidcManager.signinRedirectCallback();
      console.log('[oidc-callback] savedRedirect:', savedRedirect);
      console.log('[oidc-callback] profile:', JSON.stringify(user?.profile));
      window.$appSetting.setOIDCUser(user);
      window.dispatchEvent(new Event('oidcUserChanged'));

      await store.dispatch('auth/oidcSilentRefresh', user);
      console.log('[oidc-callback] after oidcSilentRefresh — isLoggedIn:', store.getters['auth/isLoggedIn'], '| userId:', store.state.auth?.userId);
      console.log('[oidc-callback] navigating to:', savedRedirect);
      router.replace(savedRedirect);
    } catch (e) {
      console.error('[oidc-callback] CATCH:', e?.message || e, '| savedRedirect:', savedRedirect);
      // Re-store redirect so login.vue can pick it up after re-auth
      if (savedRedirect !== '/') {
        sessionStorage.setItem('oidc_redirect', savedRedirect);
        router.replace({ path: '/auth/login', query: { redirect: savedRedirect } });
      } else {
        router.replace('/auth/login');
      }
    }
  } else {
    if (savedRedirect !== '/') {
      sessionStorage.setItem('oidc_redirect', savedRedirect);
      router.replace({ path: '/auth/login', query: { redirect: savedRedirect } });
    } else {
      router.replace('/auth/login');
    }
  }
});
</script>

<style>
</style>
