import { mount } from '@vue/test-utils';
import { h } from 'vue';
import { expect, it, vi } from 'vitest';
import SyPopover from '../SyPopover.vue';

const ARROW_SELECTOR = '.sy-popover-arrow';
const PANEL_SELECTOR = '[role="dialog"]';

it('默认显示箭头，并能在卡片打开时隐藏和重新定位箭头', async (): Promise<void> => {
	const target = document.createElement('div');
	document.body.append(target);
	const wrapper = mount(SyPopover, {
		attachTo: target,
		props: { content: '详细信息', popupContainer: target, defaultPopupVisible: true },
		slots: { default: () => h('button', '查看') },
	});

	try {
		await wrapper.vm.$nextTick();
		const panel = target.querySelector(PANEL_SELECTOR);
		expect(panel).not.toBeNull();
		expect(target.querySelector(ARROW_SELECTOR)?.getAttribute('aria-hidden')).toBe('true');

		await wrapper.setProps({ showArrow: false });
		expect(target.querySelector(ARROW_SELECTOR)).toBeNull();
		expect(target.querySelector(PANEL_SELECTOR)).toBe(panel);

		await wrapper.setProps({ showArrow: true });
		await vi.waitFor((): void => {
			const arrow = target.querySelector<HTMLSpanElement>(ARROW_SELECTOR);
			expect(arrow?.style.left).toMatch(/px$/);
		});
	} finally {
		wrapper.unmount();
		target.remove();
	}
});

it('支持首次打开时隐藏箭头', async (): Promise<void> => {
	const target = document.createElement('div');
	document.body.append(target);
	const wrapper = mount(SyPopover, {
		attachTo: target,
		props: { popupContainer: target, showArrow: false, trigger: 'click', content: '详细信息' },
		slots: { default: () => h('button', '查看') },
	});

	try {
		await wrapper.get('button').trigger('click');
		expect(target.querySelector(PANEL_SELECTOR)?.textContent).toBe('详细信息');
		expect(target.querySelector(ARROW_SELECTOR)).toBeNull();
	} finally {
		wrapper.unmount();
		target.remove();
	}
});
