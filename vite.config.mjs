import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue2';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import config from './src/common/config/index.js';
// import antTheme from './src/common/util/ant-theme.js';
import projectAssets from './build-tools/project-assets.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));
const domains = {
    test: '/',
    pre: '/',
    prod: '/'
};
const aliases = {
    '@': root,
    lib: path.resolve(root, 'src/lib'),
    common: path.resolve(root, 'src/common'),
    views: path.resolve(root, 'src/views'),
    assets: path.resolve(root, 'assets')
};
const targets = {
    api: 'http://192.168.3.15:8083/api/',
    universal: 'http://192.168.3.15:8083/api/',
    cbase: 'http://192.168.3.15:8083/api/',
    user: 'http://192.168.3.15:8083/api/',
    website: 'http://192.168.3.15:8083/api/',
    report: 'http://192.168.3.15:8083/api/'
};

export default defineConfig(({ mode, command }) => {
    const environment = { development: 'dev', production: 'prod' }[mode] || mode;
    if (!config[environment]) throw new Error(`Unknown build mode: ${mode}`);

    return {
        base: command === 'serve' ? '/' : domains[environment] || '/',
        publicDir: false,
        plugins: [projectAssets(root), vue()],
        resolve: {
            alias: [
                { find: /^vue$/, replacement: 'vue/dist/vue.esm.js' },
                ...Object.entries(aliases).flatMap(([name, replacement]) => [
                    { find: name, replacement },
                    { find: `~${name}`, replacement }
                ])
            ],
            extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json', '.vue']
        },
        // Keep the application's existing dev/test/pre/prod API and CDN values.
        define: Object.fromEntries(Object.entries(config[environment]).map(
            ([key, value]) => [`process.env.${key}`, value]
        )),
        css: {
            preprocessorOptions: {
                // less: { modifyVars: antTheme, javascriptEnabled: true },
                scss: { api: 'modern' },
                sass: { api: 'modern' }
            }
        },
        server: {
            host: '0.0.0.0',
            port: Number(process.env.port || 8088),
            proxy: Object.fromEntries(Object.entries(targets).map(([name, target]) => [
                `/${name}`,
                { target, changeOrigin: true, rewrite: url => url.replace(new RegExp(`^/${name}`), '') }
            ]))
        },
        build: {
            outDir: 'dist',
            assetsDir: 'bundles',
            assetsInlineLimit: 30720,
            rollupOptions: {
                output: {
                    entryFileNames: 'js/[name]-[hash].js',
                    chunkFileNames: 'js/[name]-[hash].js'
                }
            }
        }
    };
});
