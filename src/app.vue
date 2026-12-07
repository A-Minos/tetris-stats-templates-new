<script setup lang="ts">
const renderShell = location.pathname.endsWith('/render.html');
</script>

<template>
    <NuxtLayout>
        <NuxtLoadingIndicator />
        <NuxtPage v-if="renderShell" v-slot="{ Component, route }" :page-key="(route) => route.fullPath">
            <RenderRequest :hash="`#${route.fullPath}`" :digest="route.query.data">
                <component :is="Component" />
            </RenderRequest>
        </NuxtPage>
        <NuxtPage v-else />
    </NuxtLayout>
</template>
