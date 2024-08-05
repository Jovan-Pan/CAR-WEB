<template>
    <!-- BEGIN FOOTER -->
    <div class="footer-wrapper">
        <div class="footer-section f-section-1">
            <p class="">Copyright © 2023 Shimano PTE LTD, All rights reserved.</p>
        </div>
        <div class="footer-section f-section-2">
            <p class="">CRCU System | Version {{ appVersion }}</p>
        </div>
    </div>
    <!-- END FOOTER -->
</template>

<script>
    export default {
        computed: {
            appVersion() {
                return this.$store.getters[`appVersion`];
            },
        }
    };
</script>