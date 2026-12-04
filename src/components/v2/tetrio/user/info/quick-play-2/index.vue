<script lang="ts" setup>
import { z } from 'zod';
import Zenith from '~/types/zenith';
import { hasZenithRecord } from '~/utils/zenith';

const data = useData(
    z
        .object({
            user: z.object({
                country: z.string().nullable(),
            }),

            zenith: Zenith.nullable(),

            zenithex: Zenith.nullable(),
        })
        .readonly(),
);
</script>

<template>
    <n-flex :wrap="false" v-if="hasZenithRecord(data.zenith) || hasZenithRecord(data.zenithex)">
        <v2-tetrio-user-info-quick-play2-card
            v-if="hasZenithRecord(data.zenith)"
            :country="data.user.country"
            :week="data.zenith.week"
            :best="data.zenith.best"
            :mods="[]"
        />
        <v2-tetrio-user-info-quick-play2-card
            v-if="hasZenithRecord(data.zenithex)"
            :country="data.user.country"
            :week="data.zenithex.week"
            :best="data.zenithex.best"
            :mods="['expert']"
        />
    </n-flex>
</template>
