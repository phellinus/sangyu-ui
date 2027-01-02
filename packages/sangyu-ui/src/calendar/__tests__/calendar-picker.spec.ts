import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { defineComponent, h, shallowRef, type VNode } from 'vue';

import { SyCalendar } from '../index';
import type { CalendarExpose } from '../index';

describe('Calendar picker', (): void => {
	it('在双月面板间分配一组默认导航', (): void => {
		const wrapper = mount(SyCalendar, {
			props: {
				view: 'picker',
				defaultMonth: '2026-05',
				monthsToShow: 2,
			},
		});

		try {
			const [first, second] = wrapper.findAll('.sy-calendar-panel');
			expect(
				first
					.findAll('.sy-calendar-navigation button')
					.map((button) => button.attributes('aria-label') ?? button.text()),
			).toEqual(['上一月', '今天']);
			expect(
				second
					.findAll('.sy-calendar-navigation button')
					.map((button) => button.attributes('aria-label') ?? button.text()),
			).toEqual(['下一月']);
			expect(wrapper.findAll('[role="grid"] [tabindex="0"]')).toHaveLength(1);
		} finally {
			wrapper.unmount();
		}
	});

	it('悬停可用日时发出预览日期，悬停禁用日或离开日历时清空预览', async (): Promise<void> => {
		const wrapper = mount(SyCalendar, {
			props: {
				view: 'picker',
				defaultMonth: '2026-05',
				disabledDate: (date): boolean => date === '2026-05-29',
			},
		});

		try {
			const available = wrapper.get('[data-calendar-date="2026-05-28"]');
			await available.trigger('mouseenter');
			await wrapper.get('[data-calendar-date="2026-05-29"]').trigger('mouseenter');
			await available.trigger('mouseenter');
			await wrapper.trigger('mouseleave');

			expect(wrapper.emitted('date-preview')).toEqual([['2026-05-28'], [null], ['2026-05-28'], [null]]);
			expect(wrapper.emitted('select')).toBeUndefined();
		} finally {
			wrapper.unmount();
		}
	});

	it('通过实例方法把焦点移到双月中活动日期所在的面板', async (): Promise<void> => {
		const calendar = shallowRef<CalendarExpose | null>(null);
		const Host = defineComponent(
			(): (() => VNode) => (): VNode =>
				h(SyCalendar, {
					ref: calendar,
					view: 'picker',
					defaultMonth: '2026-05',
					monthsToShow: 2,
					defaultValue: '2026-06-02',
				}),
		);
		const wrapper = mount(Host, { attachTo: document.body });

		try {
			await calendar.value?.focus();

			const buttons = wrapper.findAll('[data-calendar-date="2026-06-02"]');
			expect(buttons).toHaveLength(2);
			expect(buttons[0].attributes('tabindex')).toBe('-1');
			expect(document.activeElement).toBe(buttons[1].element);
		} finally {
			wrapper.unmount();
		}
	});
});
