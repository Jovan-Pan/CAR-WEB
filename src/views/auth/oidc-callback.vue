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
  // Silent token renewal (automaticSilentRenew / the 401 interceptor) loads this
  // route inside a hidden iframe. In that case complete the SILENT handshake and
  // stop — calling signinRedirectCallback() below would never resolve the parent
  // window's signinSilent() promise, so it waits the full silentRequestTimeout and
  // then falls back to a full-page signinRedirect(): the visible "reload a few
  // seconds after Home appears".
  if (window.parent !== window && window.$appSetting.oidcManager) {
    try {
      await window.$appSetting.oidcManager.signinSilentCallback();
    } catch (e) {
      // The error is surfaced to the parent window's signinSilent() promise.
    }
    return; // never navigate the router inside the hidden renew iframe
  }

  // Read but do NOT remove — leave it so login.vue can consume it if this callback
  // triggers a secondary navigation to /auth/login (e.g. from layout guards or watchers)
  const savedRedirect = sessionStorage.getItem('oidc_redirect') || '/';

  if (window.$appSetting.oidcManager) {
    try {
      const user = await window.$appSetting.oidcManager.signinRedirectCallback();
      window.$appSetting.setOIDCUser(user);
      window.dispatchEvent(new Event('oidcUserChanged'));
      await store.dispatch('auth/oidcSilentRefresh', user);
      // Do NOT remove oidc_redirect here — login.vue owns the cleanup.
      // If a secondary navigation to /auth/login fires (e.g. from layout guards),
      // login.vue must still be able to find the correct destination.
      router.replace(savedRedirect);
    } catch (e) {
      // sessionStorage.oidc_redirect is still set — login.vue will read it
      if (savedRedirect !== '/') {
        router.replace({ path: '/auth/login', query: { redirect: savedRedirect } });
      } else {
        router.replace('/auth/login');
      }
    }
  } else {
    if (savedRedirect !== '/') {
      router.replace({ path: '/auth/login', query: { redirect: savedRedirect } });
    } else {
      router.replace('/auth/login');
    }
  }
});
</script>

<style>
</style>
