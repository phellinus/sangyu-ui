import { computed, nextTick, ref, watch, type ComputedRef, type Ref, type SetupContext } from 'vue';

import type {
	CalendarCell,
	CalendarDate,
	CalendarEmits,
	CalendarMonth,
	CalendarMonthChangeSource,
	CalendarProps,
	CalendarWeekday,
} from '../Calendar.type';

import { DEFAULT_WEEK_START, DAYS_PER_WEEK, WEEKDAYS } from '../constants';
import { monthOf, normalizeDate, offsetDays, offsetMonths, weekColumn } from '../helpers';
import { useCalendarModel } from './useCalendarModel';
import { useCalendarPanels } from './useCalendarPanels';

const MONTHS_PER_YEAR = 12;

interface CalendarViewState extends ReturnType<typeof useCalendarPanels> {
	root: Ref<HTMLElement | null>;
	weekdays: ComputedRef<typeof WEEKDAYS>;
	focusDate: ComputedRef<CalendarDate>;
	previous: ComputedRef<CalendarDate | null>;
	next: ComputedRef<CalendarDate | null>;
	navigate: (date: CalendarDate | null) => void;
	goToday: () => Promise<void>;
	pick: (cell: CalendarCell) => Promise<void>;
	onKeydown: (event: KeyboardEvent, cell: CalendarCell) => Promise<void>;
	onFocus: (cell: CalendarCell) => void;
	preview: (cell: CalendarCell | null) => void;
	focusCurrent: () => Promise<void>;
}

function keyboardDate(
	key: string,
	date: CalendarDate,
	startsOn: CalendarWeekday,
	pageSize: number,
): CalendarDate | null | undefined {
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
			return offsetMonths(date, -pageSize);
		case 'PageDown':
			return offsetMonths(date, pageSize);
		default:
			return undefined;
	}
}

function firstMonthFor(date: CalendarDate, visible: CalendarMonth[]): CalendarMonth {
	const target = monthOf(date);
	const first = visible[0];
	const last = visible[visible.length - 1];
	if (visible.includes(target)) {
		return first;
	}
	// 向右越过双月末尾时，将目标月接到右侧面板
	if (target > last && visible.length > 1) {
		return monthOf(offsetMonths(date, 1 - visible.length) ?? date);
	}
	return target;
}

interface FocusOptions {
	root: Ref<HTMLElement | null>;
	active: Ref<CalendarDate | undefined>;
	month: ComputedRef<CalendarMonth>;
	visible: ComputedRef<CalendarMonth[]>;
	changeMonth: ReturnType<typeof useCalendarModel>['changeMonth'];
}

interface FocusActions {
	focusCurrent: () => Promise<void>;
	moveFocus: (date: CalendarDate, source: CalendarMonthChangeSource) => Promise<void>;
}

function useCalendarFocus(options: FocusOptions): FocusActions {
	const { root, active, month, visible, changeMonth } = options;

	async function focusCurrent(): Promise<void> {
		await nextTick();
		root.value?.querySelector<HTMLButtonElement>('[data-calendar-active]')?.focus();
	}

	async function moveFocus(date: CalendarDate, source: CalendarMonthChangeSource): Promise<void> {
		const nextMonth = firstMonthFor(date, visible.value);
		active.value = date;
		changeMonth(nextMonth, source);
		await nextTick();
		// 受控月份可能由父组件拒绝更新，焦点只能进入已渲染的月份
		if (month.value === nextMonth && visible.value.includes(monthOf(date))) {
			await focusCurrent();
		}
	}

	watch(visible, (next, previous): void => {
		const current = active.value;
		if (previous.length <= next.length || !current || next.includes(monthOf(current))) {
			return;
		}
		const element = root.value;
		if (element?.contains(element.ownerDocument.activeElement)) {
			void moveFocus(current, 'keyboard');
		}
	});
	return { focusCurrent, moveFocus };
}

interface CalendarInteractionOptions {
	model: ReturnType<typeof useCalendarModel>;
	emit: SetupContext<CalendarEmits>['emit'];
	active: Ref<CalendarDate | undefined>;
	startsOn: ComputedRef<CalendarWeekday>;
	focus: FocusActions;
	yearShortcut: () => boolean;
}

function calendarInteractions(
	options: CalendarInteractionOptions,
): Pick<CalendarViewState, 'pick' | 'onKeydown' | 'onFocus' | 'preview' | 'navigate' | 'goToday'> {
	const { model, emit, active, startsOn, focus, yearShortcut } = options;

	function preview(cell: CalendarCell | null): void {
		emit('date-preview', cell && !cell.disabled ? cell.date : null);
	}

	async function pick(cell: CalendarCell): Promise<void> {
		if (!cell.disabled) {
			const moving = focus.moveFocus(cell.date, 'select');
			model.select(cell.date);
			await moving;
		}
	}

	async function onKeydown(event: KeyboardEvent, cell: CalendarCell): Promise<void> {
		const pageSize = event.shiftKey && yearShortcut() ? MONTHS_PER_YEAR : 1;
		const date = keyboardDate(event.key, cell.date, startsOn.value, pageSize);
		if (date === undefined) {
			return;
		}
		event.preventDefault();
		if (date) {
			await focus.moveFocus(date, 'keyboard');
		}
	}

	function navigate(date: CalendarDate | null): void {
		if (date) {
			model.changeMonth(monthOf(date), 'navigation');
		}
	}

	async function goToday(): Promise<void> {
		model.refreshToday();
		await focus.moveFocus(model.today.value, 'today');
	}

	function onFocus(cell: CalendarCell): void {
		active.value = cell.date;
		preview(cell);
	}

	return {
		pick,
		onKeydown,
		onFocus,
		preview,
		navigate,
		goToday,
	};
}

/**
 * 派生 Calendar 网格并管理日期导航
 * @param props Calendar 属性
 * @param emit Calendar 事件派发函数
 * @returns 一个或两个连续月份与共享焦点
 */
export function useCalendar(
	props: Readonly<CalendarProps>,
	emit: SetupContext<CalendarEmits>['emit'],
): CalendarViewState {
	const model = useCalendarModel(props, emit);
	const root = ref<HTMLElement | null>(null);
	const active = ref<CalendarDate>();
	const startsOn = computed(() => props.weekStartsOn ?? DEFAULT_WEEK_START);
	const weekdays = computed(() => [...WEEKDAYS.slice(startsOn.value), ...WEEKDAYS.slice(0, startsOn.value)]);
	const { months, panels } = useCalendarPanels(props, model, startsOn);
	const focus = useCalendarFocus({
		root,
		active,
		month: model.month,
		visible: months,
		changeMonth: model.changeMonth,
	});
	const focusDate = computed(() => {
		const isVisible = (date?: CalendarDate | null): date is CalendarDate =>
			Boolean(date && months.value.includes(monthOf(date)));
		const rangeStart = props.view === 'picker' ? normalizeDate(props.rangeHighlight?.start) : null;
		const preferred = [active.value, model.selected.value, rangeStart, model.today.value].find(isVisible);
		if (props.view !== 'picker' || (preferred && preferred === active.value)) {
			return preferred ?? model.month.value + '-01';
		}
		if (preferred && !props.disabledDate?.(preferred)) {
			return preferred;
		}
		const firstAvailable = panels.value[0].weeks.flat().find((cell) => cell && !cell.outside && !cell.disabled);
		return firstAvailable?.date ?? model.month.value + '-01';
	});
	const previous = computed(() => offsetMonths(model.month.value + '-01', -1));
	const next = computed(() => {
		const last = months.value[months.value.length - 1];
		return offsetMonths(last + '-01', 1) ? offsetMonths(model.month.value + '-01', 1) : null;
	});

	return {
		root,
		months,
		panels,
		weekdays,
		focusDate,
		previous,
		next,
		focusCurrent: focus.focusCurrent,
		...calendarInteractions({
			model,
			emit,
			active,
			startsOn,
			focus,
			yearShortcut: (): boolean => props.view === 'picker',
		}),
	};
}
