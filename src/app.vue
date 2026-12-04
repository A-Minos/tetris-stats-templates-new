<script setup lang="ts">
const renderKey = ref(0);

onMounted(() => {
    window.__TETRIS_RENDER__ = async (data) => {
        window.__DATA__ = data;
        renderKey.value++;
        await nextTick();
    };
});

onErrorCaptured((error) => {
    if (renderKey.value > 0) {
        showError(error);
        return false;
    }
});

onBeforeUnmount(() => {
    delete window.__TETRIS_RENDER__;
});
</script>

<template>
    <NuxtLayout>
        <NuxtLoadingIndicator />
        <NuxtPage :key="renderKey" />
    </NuxtLayout>
</template>
