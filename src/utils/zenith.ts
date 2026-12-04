import type { Zenith } from '../types/zenith';

export function hasZenithRecord(mode: Zenith | null): mode is Zenith {
    return mode !== null && (mode.week !== null || mode.best !== null);
}
