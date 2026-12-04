import type { InjectionKey } from 'vue';

export const registerRenderTask: InjectionKey<(task: Promise<unknown>) => void> = Symbol('registerRenderTask');

export function useRenderTask<A extends unknown[], T>(run: (...args: A) => Promise<T>) {
    const register = inject(registerRenderTask, null);
    return (...args: A) => {
        const task = run(...args);
        register?.(task);
        return task;
    };
}

export function useChartFinished(required: boolean) {
    const register = inject(registerRenderTask, null);
    if (!required || !register) return;
    const { promise, resolve } = Promise.withResolvers<void>();
    register(promise);
    onScopeDispose(resolve);
    return resolve;
}

export function useRenderMarker(hash: string) {
    const scope = getCurrentScope()!;
    onScopeDispose(() => {
        if (document.documentElement.dataset.rendered === hash) delete document.documentElement.dataset.rendered;
    });
    return () => {
        if (scope.active && location.hash === hash) document.documentElement.dataset.rendered = hash;
    };
}
