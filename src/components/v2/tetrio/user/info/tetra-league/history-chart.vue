<script lang="ts" setup>
import { Chart } from '@antv/g2';
import { useResizeObserver } from '@vueuse/core';
import type { historyData } from '~/types/history-data';

const { locale, t } = useI18n();

const props = defineProps<{
    readonly current_tr: number;
    readonly data: historyData;
}>();

const container = ref<HTMLElement>();

onMounted(() => {
    const element = container.value!;
    const chart = new Chart({
        container: element,
        width: element.clientWidth,
        height: element.clientHeight,
        theme: 'dark',
    });

    const setOptions = () => {
        chart.options({
            type: 'view',

            data: {
                value: props.data,
            },

            axis: {
                x: {
                    labelFormatter: (date: Date) => date.toLocaleDateString(locale.value),
                },
                y: {
                    title: t('common.tetra_rating'),
                },
            },

            encode: {
                x: (data: historyData[number]) => {
                    return data.record_at;
                },
                y: (data: historyData[number]) => {
                    return Number(data.score);
                },
            },

            children: [
                {
                    type: 'line',
                    animate: false,
                },
                {
                    type: 'point',
                    animate: false,
                },
            ],
        });
    };

    setOptions();
    const render = useRenderTask(() => chart.render());
    render();
    // 常驻页面里只跟踪当前容器，避免 G2 的延迟 resize 在图表卸载后重新渲染。
    useResizeObserver(
        element,
        useRenderTask(() => chart.changeSize(element.clientWidth, element.clientHeight)),
    );

    watch(locale, () => {
        setOptions();
        return render();
    });

    onBeforeUnmount(() => chart.destroy());
});
</script>

<template>
    <n-card size="small">
        <div ref="container" class="h-80" />
    </n-card>
</template>
