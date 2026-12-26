// @vitest-environment node
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { parse } from 'postcss';
import { preprocessCSS, resolveConfig } from 'vite';
import { expect, it } from 'vitest';
import { darkTheme, lightTheme, themeToVariables } from 'sangyu-ui';

it.each([
	{ mode: '亮色', preset: lightTheme },
	{ mode: '暗色', preset: darkTheme },
])('$mode 预设导出 Modal 的三层主题引用', ({ preset }): void => {
	const variables = themeToVariables(preset);
	expect(variables['--sy-modal-radius']).toBe('var(--sy-radius-lg)');
	expect(variables['--sy-radius-lg']).toBe('var(--sy-base-radius-lg)');
	expect(variables['--sy-modal-body-padding']).toBe('var(--sy-spacing-md)');
	expect(variables['--sy-spacing-md']).toBe('var(--sy-base-spacing-md)');
});

it('正文的 padding 消费组件层 token', async (): Promise<void> => {
	// Vitest 默认会替换样式导入，显式编译以验证发布样式中真实的变量引用
	const config = await resolveConfig({ configFile: false }, 'build');
	const filename = fileURLToPath(new URL('../style/index.less', import.meta.url));
	const source = await readFile(filename, 'utf8');
	const { code } = await preprocessCSS(source, filename, config);
	const values: string[] = [];
	parse(code).walkRules('.sy-modal__body', (rule): void => {
		rule.walkDecls('padding', (declaration): void => {
			values.push(declaration.value);
		});
	});
	expect(values).toContainEqual(expect.stringContaining('var(--sy-modal-body-padding'));
});
