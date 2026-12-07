<script lang="ts" setup>
import { z } from 'zod';
import { ValidRank } from '~/types/rank';
import { AverageData } from '~/types/v2/tetrio/average-data';

const { locale } = useI18n();

const data = useData(
    z
        .object({
            items: z.partialRecord(
                ValidRank,
                z.object({
                    require_tr: z.number(),
                    trending: z.number(),
                    average_data: AverageData,
                    players: z.number(),
                }),
            ),
            updated_at: z.coerce.date(),
        })
        .readonly(),
);

useLang();
</script>

<template>
    <v2-layout content_class="max-w-320">
        <template v-for="(rank, name) in data.items">
            <v2-tetrio-rank-card v-if="rank" :name="name" size="small">
                <div class="rank-row">
                    <v2-tetrio-rank-info
                        class="rank-info"
                        :name="name"
                        :require_tr="rank.require_tr"
                        :trending="rank.trending"
                    />
                    <v2-tetrio-rank-statistic class="rank-statistics" :average_data="rank.average_data" />
                    <v2-tetrio-rank-players class="rank-players" :value="rank.players" />
                </div>
            </v2-tetrio-rank-card>
        </template>

        <n-card size="small">
            <div class="text-center">
                <n-text class="text-xl" type="info">{{
                    $t('v2.tetrio.rank.update_time', { time: data.updated_at.toLocaleString(locale) })
                }}</n-text>
            </div>
        </n-card>

        <v2-footer />
    </v2-layout>
</template>

<style lang="scss">
@use '~/styles/v2';
</style>

<style scoped>
.rank-row {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 20rem) minmax(0, 1fr);
    grid-template-areas: 'info statistics players';
    gap: 0.75rem;
}

.rank-info {
    grid-area: info;
    align-self: center;
}

.rank-statistics {
    grid-area: statistics;
}

.rank-players {
    grid-area: players;
    text-align: end;
}

@media (max-width: 42rem) {
    .rank-row {
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        grid-template-areas:
            'info players'
            'statistics statistics';
    }

    .rank-statistics {
        width: min(100%, 20rem);
        justify-self: center;
    }
}
</style>
