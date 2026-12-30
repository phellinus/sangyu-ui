import type { Plugin } from 'vite';
import {
	themeToVariables,
	tokenTreeToVariables,
	variableReferences,
	variablesToCSS,
} from '../packages/sangyu-ui/src/theme/css';
import { darkTheme, lightTheme } from '../packages/sangyu-ui/src/theme/presets';
import type { ThemeTokens } from '../packages/sangyu-ui/src/theme/types';

type CSSVariables = ReturnType<typeof themeToVariables>;

const THEME_CSS_ID = 'virtual:sangyu-theme.css';
const RESOLVED_THEME_CSS_ID = '\0' + THEME_CSS_ID;

const COMPONENT_TOKEN_GROUP_OWNERS: Readonly<Record<string, string>> = {
	checkboxGroup: 'checkbox',
	radioButton: 'radio',
	radioGroup: 'radio',
};

function validateThemeVariables(mode: string, variables: CSSVariables, names: Set<string>): void {
	const validated = new Set<string>();
	const visiting = new Set<string>();
	const validate = (name: string): void => {
		// 引用可跨层，必须在拆分之前校验完整主题的依赖图
		if (validated.has(name)) {
			return;
		}
		if (visiting.has(name)) {
			throw new Error(`Circular ${mode} theme token reference: ${name}`);
		}
		if (!Object.hasOwn(variables, name)) {
			throw new Error(`Missing ${mode} theme token: ${name}`);
		}
		visiting.add(name);
		for (const reference of variableReferences(variables[name])) {
			validate(reference);
		}
		visiting.delete(name);
		validated.add(name);
	};

	for (const name of names) {
		validate(name);
	}
}

function renderThemeRules(light: CSSVariables, dark: CSSVariables): string {
	// 同模式的局部主题沿用父级覆盖，切换模式时才应用目标预设
	const scope = (mode: string): string => `[data-sy-theme='${mode}']:where(:not([data-sy-theme-inherit]))`;
	return `${variablesToCSS(light, `:root, ${scope('light')}`)}\n\n${variablesToCSS(dark, scope('dark'))}\n`;
}

/**
 * 生成开发环境使用的完整亮暗主题样式
 * @returns 包含所有 Token 的 CSS
 * @throws 主题引用缺失或存在循环时抛出异常
 */
export function renderThemeCSS(): string {
	const light = themeToVariables(lightTheme);
	const dark = themeToVariables(darkTheme);
	const names = new Set([...Object.keys(light), ...Object.keys(dark)]);

	validateThemeVariables('light', light, names);
	validateThemeVariables('dark', dark, names);

	return renderThemeRules(light, dark);
}

/**
 * 生成基础样式或指定组件的亮暗 Token 样式
 * @param component 组件目录名，省略时生成基础和语义 Token
 * @returns 对应范围的 CSS
 */
export function renderSplitThemeCSS(component?: string): string {
	const selectVariables = (theme: ThemeTokens): CSSVariables => {
		if (!component) {
			return tokenTreeToVariables({ base: theme.base, semantic: theme.semantic });
		}

		// 按完整目录名分配 Token，避免 message-box 被同时归给 message
		const groups = Object.entries(theme.components).filter(([group]) => {
			const owner =
				COMPONENT_TOKEN_GROUP_OWNERS[group] ?? group.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
			return owner === component;
		});
		return tokenTreeToVariables({ components: Object.fromEntries(groups) });
	};

	return renderThemeRules(selectVariables(lightTheme), selectVariables(darkTheme));
}

/**
 * 给 Vite 提供亮暗主题的虚拟 CSS 模块
 * @param split 是否只在公共虚拟模块中输出共享 Token
 * @returns 可注册到 Vite 的主题插件
 */
export function sangyuThemeCSS(split = false): Plugin {
	return {
		name: 'sangyu-theme-css',
		resolveId(source) {
			if (source === THEME_CSS_ID) {
				return RESOLVED_THEME_CSS_ID;
			}
		},
		load(source) {
			if (source === RESOLVED_THEME_CSS_ID) {
				const fullTheme = renderThemeCSS();
				return split ? renderSplitThemeCSS() : fullTheme;
			}
		},
	};
}
