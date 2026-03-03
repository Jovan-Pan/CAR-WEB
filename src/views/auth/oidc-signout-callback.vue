<template>
  <div class="oidc-signout-callback">
    <p>Signing out...</p>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
onMounted(async () => {
  if (window.$appSetting.oidcManager) {
    try {
      await window.$appSetting.oidcManager.signoutRedirectCallback();
      // Clear OIDC user info
      window.$appSetting.setOIDCUser(null);
      window.dispatchEvent(new Event('oidcUserChanged'));
      router.replace('/auth/login');
    } catch (e) {
      router.replace('/auth/login');
    }
  } else {
    router.replace('/auth/login');
  }
});
</script>
