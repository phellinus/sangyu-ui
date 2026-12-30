import type { Plugin, Rollup } from 'vite';

const BASE_STYLESHEET = 'base.css';
const ICONS_STYLESHEET = 'legacy-icons.css';
const ICONS_PACKAGE = '@sangyu-ui/icons';
const COMPONENT_STYLE_PATH = /(?:^|\/)src\/([^/]+)\/style\/index\.less$/;

/**
 * 从组件样式的源码路径识别它所属的目录
 * @param path Vite 提供的源码路径
 * @returns 组件目录名
 */
export function componentStyleName(path: string): string | undefined {
	return COMPONENT_STYLE_PATH.exec(path)?.[1];
}

/**
 * 用组件目录名作为样式文件名，确保公开路径跨构建稳定
 * @param asset Vite 生成的样式或资源
 * @returns 发布到 dist 的文件名
 */
export function libraryAssetFileName(asset: Rollup.PreRenderedAsset): string {
	for (const path of asset.originalFileNames) {
		if (path.endsWith('virtual:sangyu-theme.css')) {
			return BASE_STYLESHEET;
		}
		if (path.endsWith('/icons/src/style.css')) {
			return ICONS_STYLESHEET;
		}
		const component = componentStyleName(path);
		if (component) {
			return `${component}.css`;
		}
	}

	return '[name][extname]';
}

function collectStyles(bundle: Rollup.OutputBundle, entry: string): { css: Set<string>; usesIcon: boolean } {
	const css = new Set<string>();
	const visited = new Set<string>();
	let usesIcon = false;
	const collect = (fileName: string): void => {
		const chunk = bundle[fileName];
		if (chunk?.type !== 'chunk' || visited.has(fileName)) {
			return;
		}
		visited.add(fileName);

		if (chunk.importedBindings[ICONS_PACKAGE]?.includes('SyIcon')) {
			usesIcon = true;
		}

		// 先收集依赖以保留全量样式原有的级联顺序
		for (const dependency of chunk.imports) {
			collect(dependency);
		}
		for (const style of chunk.viteMetadata?.importedCss ?? []) {
			css.add(style);
		}
	};

	collect(entry);
	return { css, usesIcon };
}

function styleImports(bundle: Rollup.OutputBundle, entry: string): string {
	const { css, usesIcon } = collectStyles(bundle, entry);
	const paths = [`../../${BASE_STYLESHEET}`];
	if (usesIcon) {
		paths.push(`${ICONS_PACKAGE}/style.css`);
	}
	for (const fileName of css) {
		// 共享 CSS 通过同一个 JS 模块图加载，多个样式入口可复用同一文件
		paths.push(`../../${fileName}`);
	}

	return paths.map((path) => `import '${path}';\n`).join('');
}

/**
 * 用 Vite 拆出的 CSS 生成全量样式和各组件的副作用入口
 * @param components 公开的组件与服务目录
 * @returns 在 Vite 完成 CSS 拆分后运行的构建插件
 */
export function sangyuLibraryCSS(components: readonly string[]): Plugin {
	return {
		name: 'sangyu-library-css',
		generateBundle: {
			order: 'post',
			handler(_, bundle) {
				const readCSS = (fileName: string): string => {
					const asset = bundle[fileName];
					if (asset?.type !== 'asset') {
						throw new Error(`未生成样式文件 ${fileName}`);
					}
					return String(asset.source);
				};

				const { css } = collectStyles(bundle, 'index.js');
				css.delete(BASE_STYLESHEET);
				css.delete(ICONS_STYLESHEET);
				// 全量入口沿用图标、基础主题、组件的级联顺序
				const fullStyle = [ICONS_STYLESHEET, BASE_STYLESHEET, ...css].map(readCSS).join('\n');
				this.emitFile({ type: 'asset', fileName: 'style.css', source: fullStyle });
				Reflect.deleteProperty(bundle, ICONS_STYLESHEET);

				for (const component of components) {
					readCSS(`${component}.css`);
					const fileName = `${component}/style/index.js`;
					const source = styleImports(bundle, `entries/${component}.js`);
					this.emitFile({ type: 'asset', fileName, source });
				}

				this.emitFile({ type: 'asset', fileName: 'style.d.ts', source: 'export {};\n' });
			},
		},
	};
}
