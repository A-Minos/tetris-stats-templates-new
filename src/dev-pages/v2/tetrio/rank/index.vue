<script lang="ts" setup>
import V2TetrioRank from '~/pages/v2/tetrio/rank/index.vue';
import { useDevPage } from '~/dev-pages/useDevPage';

const { pages, addPage } = useDevPage();

onMounted(async () => {
    await addPage(
        {
            items: {
                'x+': {
                    require_tr: 24218.44,
                    trending: -3.01,
                    average_data: { pps: 3.45, apm: 183.85, apl: 2.22, vs: 365.42, adpl: 2.65 },
                    players: 72,
                },
                a: {
                    require_tr: 10342.62,
                    trending: -2.2,
                    average_data: { pps: 1.28, apm: 28.99, apl: 0.94, vs: 62.1, adpl: 1.21 },
                    players: 2872,
                },
                d: {
                    require_tr: 3.51,
                    trending: -1.49,
                    average_data: { pps: 0.72, apm: 6.87, apl: 0.4, vs: 14.15, adpl: 0.49 },
                    players: 880,
                },
            },
            updated_at: new Date(),
        },
        V2TetrioRank,
    );
});
</script>

<template>
    <test-layout :pages="pages" />
</template>
