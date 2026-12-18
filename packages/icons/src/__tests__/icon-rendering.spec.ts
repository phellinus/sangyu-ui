import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import * as icons from '..';

const COMMON_ICONS = {
	bell: icons.SyBell,
	calendar: icons.SyCalendar,
	clock: icons.SyClock,
	copy: icons.SyCopy,
	download: icons.SyDownload,
	edit: icons.SyEdit,
	file: icons.SyFile,
	folder: icons.SyFolder,
	lock: icons.SyLock,
	mail: icons.SyMail,
	plus: icons.SyPlus,
	upload: icons.SyUpload,
};

describe('图标渲染', (): void => {
	it.each(Object.entries(COMMON_ICONS))('支持按名称和按需导入 %s', (name, component): void => {
		expect(icons.getIconComponent(name)).toBe(component);
		const wrapper = mount(icons.SyIcon, { props: { name, strokeWidth: 6 } });
		expect(wrapper.get('svg').attributes()).toMatchObject({
			stroke: 'currentColor',
			'stroke-width': '6',
			viewBox: '0 0 48 48',
		});
		wrapper.unmount();
	});

	it.each(['bell', 'unknown-icon'])('只换算一次字号并在更新时保留百分比尺寸 %s', async (name): Promise<void> => {
		const wrapper = mount(icons.SyIcon, { props: { name, size: '1.5em' } });
		const root = wrapper.get<SVGSVGElement | HTMLSpanElement>(name === 'bell' ? 'svg' : 'span').element;
		expect(root.style.fontSize).toBe('1.5em');
		expect(root.style.width).toBe('1em');
		expect(root.style.height).toBe('1em');
		await wrapper.setProps({ size: '50%' });
		expect(root.style.width).toBe('50%');
		expect(root.style.height).toBe('50%');
		await wrapper.setProps({ size: '20' });
		expect(root.style.fontSize).toBe('20px');
		wrapper.unmount();
	});
});
