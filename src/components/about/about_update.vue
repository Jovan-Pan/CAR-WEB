<template>
    <div class="log mb-2">
        <div class="log-change d-flex align-items-start mb-2">
            <span class="badge badge-pills outline-badge-warning me-3">Update</span>
            <p class="change d-inline-block">{{ message }}</p>
        </div>
    </div>
</template>

<script setup>
    const props = defineProps(['message'])
</script>