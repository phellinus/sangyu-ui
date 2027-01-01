import { computed, nextTick, ref, type ComputedRef, type Ref, type SetupContext } from 'vue';

import type {
	CalendarCell,
	CalendarDate,
	CalendarEmits,
	CalendarEvent,
	CalendarMonth,
	CalendarMonthChangeSource,
	CalendarProps,
	CalendarWeekday,
} from '../Calendar.type';

import { DEFAULT_WEEK_START, DAYS_PER_WEEK, WEEKDAYS } from '../constants';
import { createWeeks, monthOf, offsetDays, offsetMonths, weekColumn } from '../helpers';
import { useCalendarModel } from './useCalendarModel';

interface CalendarViewState {
	grid: Ref<HTMLTableElement | null>;
	month: ComputedRef<CalendarMonth>;
	weeks: ComputedRef<(CalendarCell | null)[][]>;
	weekdays: ComputedRef<typeof WEEKDAYS>;
	focusDate: ComputedRef<CalendarDate>;
	previous: ComputedRef<CalendarDate | null>;
	next: ComputedRef<CalendarDate | null>;
	navigate: (date: CalendarDate | null) => void;
	goToday: () => Promise<void>;
	pick: (cell: CalendarCell) => Promise<void>;
	onKeydown: (event: KeyboardEvent, cell: CalendarCell) => Promise<void>;
	onFocus: (cell: CalendarCell) => void;
}

function indexEvents(events: readonly CalendarEvent[]): Map<CalendarDate, CalendarEvent[]> {
	const index = new Map<CalendarDate, CalendarEvent[]>();
	for (const event of events) {
		const bucket = index.get(event.date);
		if (bucket) {
			bucket.push(event);
		} else {
			index.set(event.date, [event]);
		}
	}
	return index;
}

function toCell(
	date: CalendarDate | null,
	month: CalendarMonth,
	today: CalendarDate,
	selected: CalendarDate | null,
	eventIndex: ReadonlyMap<CalendarDate, readonly CalendarEvent[]>,
	disabledDate: CalendarProps['disabledDate'],
): CalendarCell | null {
	if (!date) {
		return null;
	}
	return {
		date,
		day: Number(date.slice(-2)),
		outside: monthOf(date) !== month,
		today: date === today,
		selected: date === selected,
		disabled: disabledDate?.(date) ?? false,
		events: eventIndex.get(date) ?? [],
	};
}

function keyboardDate(key: string, date: CalendarDate, startsOn: CalendarWeekday): CalendarDate | null | undefined {
	switch (key) {
		case 'ArrowLeft':
			return offsetDays(date, -1);
		case 'ArrowRight':
			return offsetDays(date, 1);
		case 'ArrowUp':
			return offsetDays(date, -DAYS_PER_WEEK);
		case 'ArrowDown':
			return offsetDays(date, DAYS_PER_WEEK);
		case 'Home':
			return offsetDays(date, -weekColumn(date, startsOn));
		case 'End':
			return offsetDays(date, DAYS_PER_WEEK - 1 - weekColumn(date, startsOn));
		case 'PageUp':
			return offsetMonths(date, -1);
		case 'PageDown':
			return offsetMonths(date, 1);
		default:
			return undefined;
	}
}

/**
 * 派生网格数据并管理日期按钮间的焦点移动
 * @param props 组件属性
 * @param emit 组件事件派发函数
 * @returns 网格状态和交互处理函数
 */
export function useCalendar(
	props: Readonly<CalendarProps>,
	emit: SetupContext<CalendarEmits>['emit'],
): CalendarViewState {
	const model = useCalendarModel(props, emit);
	const { month, today, selected } = model;
	const grid = ref<HTMLTableElement | null>(null);
	const active = ref<CalendarDate>();
	const startsOn = computed(() => props.weekStartsOn ?? DEFAULT_WEEK_START);
	const eventIndex = computed(() => indexEvents(props.events ?? []));
	const weekdays = computed(() => [...WEEKDAYS.slice(startsOn.value), ...WEEKDAYS.slice(0, startsOn.value)]);
	const weeks = computed(() =>
		createWeeks(month.value, startsOn.value).map((week) =>
			week.map((date) =>
				toCell(date, month.value, today.value, selected.value, eventIndex.value, props.disabledDate),
			),
		),
	);
	const focusDate = computed(
		() =>
			[active.value, selected.value, today.value].find((date): date is CalendarDate =>
				Boolean(date && monthOf(date) === month.value),
			) ?? month.value + '-01',
	);

	async function moveFocus(date: CalendarDate, source: CalendarMonthChangeSource): Promise<void> {
		const targetMonth = monthOf(date);
		active.value = date;
		model.changeMonth(targetMonth, source);
		await nextTick();
		// 父组件可能拒绝受控月份更新，等重渲染后再定位日期
		if (month.value === targetMonth && focusDate.value === date) {
			grid.value?.querySelector<HTMLButtonElement>(`[data-calendar-date="${date}"]`)?.focus();
		}
	}

	async function pick(cell: CalendarCell): Promise<void> {
		if (cell.disabled) {
			return;
		}
		const focus = moveFocus(cell.date, 'select');
		model.select(cell.date);
		await focus;
	}

	async function onKeydown(event: KeyboardEvent, cell: CalendarCell): Promise<void> {
		const date = keyboardDate(event.key, cell.date, startsOn.value);
		if (date === undefined) {
			return;
		}
		event.preventDefault();
		if (date) {
			await moveFocus(date, 'keyboard');
		}
	}

	return {
		grid,
		month,
		weeks,
		weekdays,
		focusDate,
		navigate: (date): void => {
			if (date) {
				model.changeMonth(monthOf(date), 'navigation');
			}
		},
		goToday: async (): Promise<void> => {
			model.refreshToday();
			await moveFocus(today.value, 'today');
		},
		pick,
		onKeydown,
		onFocus: (cell): void => {
			active.value = cell.date;
		},
		previous: computed(() => offsetMonths(month.value + '-01', -1)),
		next: computed(() => offsetMonths(month.value + '-01', 1)),
	};
}
