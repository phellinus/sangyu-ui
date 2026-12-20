import type { Component } from 'vue';
import { expect, it } from 'vitest';
import * as icons from '..';

// 从源文件获取预期图标，避免注册表和导出表同时遗漏时测试仍通过
const sources = import.meta.glob<Component>(['../*.vue', '!../sy-icon.vue'], { eager: true, import: 'default' });

it.each(Object.entries(sources))('按文件名解析并公开导出 %s', (path, component): void => {
	const name = path.slice('../'.length, -'.vue'.length);
	expect(icons.getIconComponent(name)).toBe(component);
	expect(Object.values(icons)).toContain(component);
});
