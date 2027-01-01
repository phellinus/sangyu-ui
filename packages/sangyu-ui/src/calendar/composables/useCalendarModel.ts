import { computed, ref, type ComputedRef, type SetupContext } from 'vue';

import type {
	CalendarDate,
	CalendarEmits,
	CalendarMonth,
	CalendarMonthChangeSource,
	CalendarProps,
} from '../Calendar.type';

import { localToday, monthOf, normalizeDate, normalizeMonth } from '../helpers';

interface CalendarModel {
	today: ComputedRef<CalendarDate>;
	selected: ComputedRef<CalendarDate | null>;
	month: ComputedRef<CalendarMonth>;
	changeMonth: (month: CalendarMonth, source: CalendarMonthChangeSource) => void;
	select: (date: CalendarDate) => void;
	refreshToday: () => void;
}

/**
 * 管理可独立受控的日期选择与月份浏览
 * @param props 组件属性
 * @param emit 组件事件派发函数
 * @returns 当前日期选择、可见月份与更新方法
 */
export function useCalendarModel(
	props: Readonly<CalendarProps>,
	emit: SetupContext<CalendarEmits>['emit'],
): CalendarModel {
	const clockDate = ref(localToday());
	const today = computed(() => normalizeDate(props.today) ?? clockDate.value);
	const localSelection = ref(normalizeDate(props.defaultValue));
	const selected = computed(() =>
		props.modelValue === undefined ? localSelection.value : normalizeDate(props.modelValue),
	);
	const localMonth = ref(normalizeMonth(props.defaultMonth) ?? monthOf(selected.value ?? today.value));
	const month = computed(() => normalizeMonth(props.month) ?? localMonth.value);

	function changeMonth(next: CalendarMonth, source: CalendarMonthChangeSource): void {
		if (next === month.value) {
			return;
		}
		if (props.month === undefined) {
			localMonth.value = next;
		}

		emit('update:month', next);
		emit('month-change', next, source);
	}

	function select(date: CalendarDate): void {
		if (date !== selected.value) {
			if (props.modelValue === undefined) {
				localSelection.value = date;
			}
			emit('update:modelValue', date);
		}
		emit('select', date);
	}

	function refreshToday(): void {
		clockDate.value = localToday();
	}

	return { today, selected, month, changeMonth, select, refreshToday };
}
