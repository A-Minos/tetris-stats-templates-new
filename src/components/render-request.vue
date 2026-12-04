<script setup lang="ts">
import type { LocationQueryValue } from 'vue-router';

const props = defineProps<{ hash: string; digest?: LocationQueryValue | LocationQueryValue[] }>();
const tasks: Promise<unknown>[] = [];
let rendering = true;
provide(registerRenderTask, (task) => {
    if (rendering) tasks.push(task);
});
const markRendered = useRenderMarker(props.hash);
const loaded = ref(false);
const controller = new AbortController();
const current = () => !controller.signal.aborted && location.hash === props.hash;
onBeforeUnmount(() => controller.abort());

function fail(error: Error) {
    if (current()) showError(error);
}
onErrorCaptured((error) => {
    fail(error);
    return false;
});

onMounted(async () => {
    try {
        const digest = props.digest;
        if (typeof digest !== 'string' || !/^[a-f0-9]{64}$/.test(digest)) throw new Error('Invalid render data digest');
        const response = await fetch(`data/${digest}.json`, { signal: controller.signal });
        if (!response.ok) throw new Error(`Loading ${response.url}: ${response.status} ${response.statusText}`);
        const json = await response.text();
        if (!current()) return;
        window.__DATA__ = json;
        loaded.value = true;
        await nextTick();
        while (tasks.length) {
            await Promise.all(tasks.splice(0));
            await nextTick();
        }
        rendering = false;
        markRendered();
    } catch (error) {
        fail(error as Error);
    }
});
</script>

<template>
    <slot v-if="loaded" />
</template>
