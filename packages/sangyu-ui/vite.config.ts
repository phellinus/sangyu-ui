import vue from '@vitejs/plugin-vue';
import vueJsx from '@vitejs/plugin-vue-jsx';
import { existsSync, readdirSync } from 'node:fs';
import { fileURLToPath, URL } from 'node:url';
import dts from 'unplugin-dts/vite';
import { defineConfig } from 'vite';
import { componentStyleName, libraryAssetFileName, sangyuLibraryCSS } from '../../scripts/sangyu-library-css';
import { renderSplitThemeCSS, sangyuThemeCSS } from '../../scripts/sangyu-theme-css';

const resolveFromPackage = (relativePath: string): string => fileURLToPath(new URL(relativePath, import.meta.url));

const EXTERNAL_PACKAGES = ['vue', '@sangyu-ui/icons', '@floating-ui/vue', 'async-validator', 'lodash-es'];

const componentDirectories = readdirSync(resolveFromPackage('./src'), { withFileTypes: true })
	.filter((entry) => entry.isDirectory() && existsSync(resolveFromPackage(`./src/${entry.name}/style/index.less`)))
	.map((entry) => entry.name);

// 将公开入口放在独立目录，避免组件通配导出匹配内部模块
const componentEntries = Object.fromEntries(
	componentDirectories.map((name) => [`entries/${name}`, resolveFromPackage(`./src/${name}/index.ts`)]),
);

export default defineConfig({
	root: resolveFromPackage('./'),
	plugins: [
		sangyuThemeCSS(true),
		vue(),
		vueJsx(),
		dts({
			tsconfigPath: resolveFromPackage('./tsconfig.build.json'),
			include: ['src/**/*.ts', 'src/**/*.tsx', 'src/**/*.vue'],
			exclude: ['src/**/demos/**', 'src/**/test/**', 'src/**/__tests__/**', 'src/**/*.test.ts'],
			pathsToAliases: false,
			bundleTypes: {
				// 将私有工具包的类型合并进发布声明
				bundledPackages: ['@sangyu-ui/utils'],
			},
			afterDiagnostic(diagnostics) {
				if (diagnostics.length > 0) {
					throw new Error('组件库类型声明生成失败');
				}
			},
		}),
		sangyuLibraryCSS(componentDirectories),
	],
	resolve: {
		alias: [
			{
				find: '@sangyu-ui/icons/style.css',
				replacement: resolveFromPackage('../icons/src/style.css'),
			},
			{
				find: '@sangyu-ui/utils',
				replacement: resolveFromPackage('../utils/src/index.ts'),
			},
		],
	},
	css: {
		preprocessorOptions: {
			less: {
				additionalData(source: string, filename: string): string {
					const component = componentStyleName(filename);
					return component ? `${renderSplitThemeCSS(component)}\n${source}` : source;
				},
			},
		},
	},
	define: {
		__DEV__: 'false',
	},
	build: {
		target: 'es2019',
		cssCodeSplit: true,
		lib: {
			entry: {
				index: resolveFromPackage('./src/index.ts'),
				resolver: resolveFromPackage('./src/resolver.ts'),
				...componentEntries,
			},
			formats: ['es'],
		},
		rollupOptions: {
			// Vue 与公开依赖继续由消费项目提供
			external: EXTERNAL_PACKAGES,
			output: {
				exports: 'named',
				preserveModules: true,
				preserveModulesRoot: resolveFromPackage('./src'),
				entryFileNames: (chunk): string =>
					`${chunk.name.replace(/node_modules\/(?:\.pnpm\/[^/]+\/node_modules\/)?/g, 'vendor/')}.js`,
				assetFileNames: libraryAssetFileName,
			},
		},
	},
});
