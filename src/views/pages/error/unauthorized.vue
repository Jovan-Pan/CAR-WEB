<template>
    <div class="layout-px-spacing">
        <div class="error404 text-center">
            <div class="container-fluid">
                <div class="row">
                    <div class="col-md-4 me-auto mt-5 text-md-start text-center">
                        <a href="/" class="ms-md-5">
                            <img src="@/assets/images/logo_shimano.svg" class="navbar-logo shimano-logo logo-login mb-3" alt="logo" />
                        </a>
                    </div>
                </div>
            </div>
            <div class="container-fluid error-content">
                <div class="">
                    <h1 class="error-text mb-4 mt-1">Your account are not authorized to access this page!</h1>
                    <a href="/" class="btn btn-primary mt-5">Go Back</a>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import '@/assets/sass/pages/error/style-400.scss';
import { useMeta } from '@/utils/use-meta';

export default {
    created() {
        useMeta({ title: 'Unauthorized' });
    }
}
</script>

