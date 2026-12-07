import { existsSync, readdirSync } from 'node:fs';
import { writeFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import type { NuxtPage } from '@nuxt/schema';
import Languages, { languageNames } from './src/constants/enum/languages';

function walkVueFiles(dir: string): string[] {
    return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const fullPath = join(dir, entry.name);

        if (entry.isDirectory()) return walkVueFiles(fullPath);
        if (entry.isFile() && entry.name.endsWith('.vue')) return [fullPath];
        return [];
    });
}

function removePagesMatching(pattern: RegExp, pages: NuxtPage[] = []) {
    for (let i = pages.length - 1; i >= 0; i--) {
        const page = pages[i]!;
        if (page.file && pattern.test(page.file)) {
            pages.splice(i, 1);
        } else {
            removePagesMatching(pattern, page.children);
        }
    }
}

function createDevPages(): NuxtPage[] {
    const devPagesDir = join(import.meta.dirname, 'src', 'dev-pages');
    if (!existsSync(devPagesDir)) return [];

    return walkVueFiles(devPagesDir)
        .sort()
        .map((file) => {
            const relativePath = relative(devPagesDir, file).split(sep).join('/');
            const routePath = relativePath
                .replace(/\.vue$/, '')
                .split('/')
                .filter((segment) => segment !== 'index')
                .join('/');

            return {
                name: `dev/${routePath || 'index'}`,
                path: routePath ? `/dev/${routePath}` : '/dev',
                file: `~/dev-pages/${relativePath}`,
            } satisfies NuxtPage;
        });
}

const locales = Languages.filter((code) =>
    existsSync(join(import.meta.dirname, 'i18n', 'locales', `${code}.json`)),
).map((code) => ({
    code,
    name: languageNames[code],
    file: `${code}.json`,
}));

export default defineNuxtConfig({
    future: {
        compatibilityVersion: 4,
    },

    ssr: false,
    srcDir: 'src',
    modules: ['@unocss/nuxt', '@nuxtjs/i18n', ['@bg-dev/nuxt-naiveui', { colorModePreference: 'dark-only' }]],

    hooks: {
        'pages:extend'(pages) {
            removePagesMatching(/\/test\.vue$/, pages);

            if (process.env.NODE_ENV !== 'production') {
                pages.push(...createDevPages());
            }
        },
    },

    i18n: {
        defaultLocale: 'zh-CN',
        strategy: 'no_prefix',
        locales,
        detectBrowserLanguage: false,
        experimental: {
            typedOptionsAndMessages: 'default',
        },
    },

    app: {
        cdnURL: './',
    },

    nitro: {
        hooks: {
            async 'prerender:generate'(route, nitro) {
                if (route.route !== '/index.html' || !route.contents) return;
                await writeFile(join(nitro.options.output.publicDir, 'render.html'), route.contents);
                route.contents = route.contents.replace(
                    '<head>',
                    '<head><script>window.__DATA__ = {{ data | tojson }};</script>',
                );
            },
        },
    },

    router: {
        options: {
            hashMode: true,
        },
    },

    sourcemap: {
        client: true,
        server: true,
    },

    compatibilityDate: '2024-11-04',

    devtools: {
        timeline: {
            enabled: true,
        },
    },

    vite: {
        build: {
            sourcemap: true,
        },
    },
});
