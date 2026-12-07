<script lang="ts" setup>
import type { Rank } from '~/types/rank';

const props = defineProps<{
    readonly rank: Rank;
}>();

const rank_icon = ref();

const loadRankIcon = useRenderTask(async () => {
    const { default: url } = await import(`~/assets/images/rank/${props.rank}.svg?url`);
    rank_icon.value = url;
});
onMounted(loadRankIcon);
</script>

<template>
    <n-image :src="rank_icon" />
</template>
