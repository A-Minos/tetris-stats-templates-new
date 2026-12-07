<script lang="ts" setup>
useLang();
</script>

<template>
    <div id="content" class="v1 flow-root w-fit bg-[#f1f1f1] px-6.25">
        <div class="mt-5.5">
            <v1-top-info-account-info />
        </div>

        <div class="mt-10.75">
            <v1-top-info-today-stats />
        </div>

        <div class="mt-11">
            <v1-top-info-historical-stats />
        </div>

        <v1-footer />
    </div>
</template>

<style lang="scss">
@use '~/styles/v1';
</style>
