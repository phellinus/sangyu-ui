import { mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import { describe, expect, it } from 'vitest';

import { SyCalendar } from '../index';
import { createWeeks, normalizeDate, offsetMonths } from '../helpers';

describe('Calendar', (): void => {
	it('按周补齐日期并处理闰年', (): void => {
		expect(normalizeDate('2025-02-29')).toBeNull();
		expect(offsetMonths('2024-01-31', 1)).toBe('2024-02-29');
		expect(createWeeks('2026-05', 1)[0]).toEqual([
			'2026-04-27',
			'2026-04-28',
			'2026-04-29',
			'2026-04-30',
			'2026-05-01',
			'2026-05-02',
			'2026-05-03',
		]);
		expect(createWeeks('2026-02', 0)).toHaveLength(4);
		expect(createWeeks('2026-08', 1)).toHaveLength(6);
	});

	it('翻月和回到今天时保留选中值', async (): Promise<void> => {
		const wrapper = mount(SyCalendar, {
			props: { today: '2026-05-18', defaultValue: '2026-05-20' },
			attachTo: document.body,
		});

		try {
			await wrapper.get('button[aria-label="下一月"]').trigger('click');
			expect(wrapper.emitted('month-change')).toEqual([['2026-06', 'navigation']]);
			expect(wrapper.emitted('update:modelValue')).toBeUndefined();
			await wrapper.get('button[aria-label="下一月"]').trigger('click');
			await wrapper.findAll('.sy-calendar-navigation button')[1].trigger('click');
			await nextTick();
			expect(wrapper.get('[aria-selected="true"] button').attributes('data-calendar-date')).toBe('2026-05-20');
			expect(document.activeElement?.getAttribute('data-calendar-date')).toBe('2026-05-18');
		} finally {
			wrapper.unmount();
		}
	});

	it('受控选中值等待父组件回传并拦截禁用日期', async (): Promise<void> => {
		const wrapper = mount(SyCalendar, {
			props: {
				month: '2026-05',
				modelValue: null,
				disabledDate: (date: string): boolean => date === '2026-05-23',
			},
		});

		await wrapper.get('[data-calendar-date="2026-05-23"]').trigger('click');
		expect(wrapper.emitted('select')).toBeUndefined();
		await wrapper.get('[data-calendar-date="2026-05-20"]').trigger('click');
		expect(wrapper.emitted('update:modelValue')).toEqual([['2026-05-20']]);
		expect(wrapper.find('[aria-selected="true"]').exists()).toBe(false);
		await wrapper.setProps({ modelValue: '2026-05-20' });
		expect(wrapper.get('[aria-selected="true"] button').attributes('data-calendar-date')).toBe('2026-05-20');

		await wrapper.get('[data-calendar-date="2026-04-30"]').trigger('click');
		expect(wrapper.emitted('update:month')).toEqual([['2026-04']]);
		expect(wrapper.emitted('month-change')).toEqual([['2026-04', 'select']]);
		expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['2026-04-30']);
		expect(wrapper.get('[role="grid"]').text()).toContain('30');
		expect(wrapper.get('.sy-calendar-heading').text()).toContain('5月');
		wrapper.unmount();
	});

	it('键盘跨月移动焦点但仅保留一个网格 Tab 入口', async (): Promise<void> => {
		const wrapper = mount(SyCalendar, {
			props: { defaultValue: '2026-05-31' },
			attachTo: document.body,
		});

		try {
			const button = wrapper.get<HTMLButtonElement>('[data-calendar-date="2026-05-31"]');
			button.element.focus();
			await button.trigger('keydown', { key: 'ArrowRight' });
			await nextTick();
			expect(document.activeElement?.getAttribute('data-calendar-date')).toBe('2026-06-01');
			expect(wrapper.findAll('[role="grid"] [tabindex="0"]')).toHaveLength(1);
			expect(wrapper.emitted('month-change')).toEqual([['2026-06', 'keyboard']]);
			expect(wrapper.emitted('select')).toBeUndefined();
		} finally {
			wrapper.unmount();
		}
	});

	it('标准视图折叠第三条日程，紧凑视图保留点标记', async (): Promise<void> => {
		const date = '2026-05-20';
		const wrapper = mount(SyCalendar, {
			props: {
				defaultValue: date,
				events: ['走查', '评审', '发布'].map((title) => ({ id: title, date, title })),
			},
		});

		expect(wrapper.findAll('.sy-calendar-event')).toHaveLength(2);
		expect(wrapper.get('.sy-calendar-more').text()).toBe('+1 项');
		await wrapper.setProps({ view: 'compact' });
		expect(wrapper.findAll('.sy-calendar-marker')).toHaveLength(1);
		expect(wrapper.find('.sy-calendar-more').exists()).toBe(false);
		wrapper.unmount();
	});
});
