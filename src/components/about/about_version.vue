<template>
    <div class="log mb-2">
        <div class="d-sm-flex justify-content-between mb-2">
            <p class="log-version text-primary mb-0">Version {{ version }} — <span class="log-relese-date">{{ date }}</span></p>
        </div>
    </div>
</template>

<script setup>
const props = defineProps(['version','date'])
</script>