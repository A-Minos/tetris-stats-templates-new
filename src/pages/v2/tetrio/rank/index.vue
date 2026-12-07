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
                <div class="grid grid-cols-[minmax(0,1fr)_minmax(0,20rem)_minmax(0,1fr)] gap-3 max-[42rem]:grid-cols-2">
                    <v2-tetrio-rank-info
                        class="self-center"
                        :name="name"
                        :require_tr="rank.require_tr"
                        :trending="rank.trending"
                    />
                    <v2-tetrio-rank-statistic
                        class="max-[42rem]:(col-start-1 col-end-3 row-start-2 w-full max-w-80 justify-self-center)"
                        :average_data="rank.average_data"
                    />
                    <v2-tetrio-rank-players
                        class="text-end max-[42rem]:(col-start-2 row-start-1)"
                        :value="rank.players"
                    />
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
