import { computed, type ComputedRef } from 'vue';

import type {
	CalendarCell,
	CalendarDate,
	CalendarEvent,
	CalendarMonth,
	CalendarProps,
	CalendarRangeHighlight,
	CalendarRangePart,
	CalendarWeekday,
} from '../Calendar.type';

import { createWeeks, monthOf, normalizeDate, offsetMonths } from '../helpers';

const PICKER_WEEK_ROWS = 6;
const DOUBLE_MONTHS = 2;

interface ModelView {
	month: ComputedRef<CalendarMonth>;
	selected: ComputedRef<CalendarDate | null>;
	today: ComputedRef<CalendarDate>;
}

interface CellContext {
	today: CalendarDate;
	selected: CalendarDate | null;
	range?: CalendarRangeHighlight;
	disabledDate?: CalendarProps['disabledDate'];
	eventIndex: ReadonlyMap<CalendarDate, readonly CalendarEvent[]>;
	hideOutsideSelection: boolean;
}

interface CalendarPanel {
	month: CalendarMonth;
	weeks: (CalendarCell | null)[][];
}

interface CalendarPanels {
	months: ComputedRef<CalendarMonth[]>;
	panels: ComputedRef<CalendarPanel[]>;
}

function rangePart(date: CalendarDate, range: CalendarRangeHighlight): CalendarRangePart | undefined {
	const { start, end } = range;
	if (date === start) {
		return end && end !== start ? 'start' : 'single';
	}
	if (!end || date < start || date > end) {
		return undefined;
	}
	return date === end ? 'end' : 'middle';
}

function normalizeRange(range?: CalendarRangeHighlight): CalendarRangeHighlight | undefined {
	const start = normalizeDate(range?.start);
	if (!start) {
		return undefined;
	}
	const end = normalizeDate(range?.end);
	if (end && end >= start) {
		return { start, end, preview: range?.preview };
	}
	return { start };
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

function toCell(date: CalendarDate | null, month: CalendarMonth, context: CellContext): CalendarCell | null {
	if (date === null) {
		return null;
	}
	const outside = monthOf(date) !== month;
	const part = context.range && !outside ? rangePart(date, context.range) : undefined;
	const rangeSelected = Boolean(part && (!context.range?.preview || date === context.range.start));
	const singleSelected = date === context.selected && !(outside && context.hideOutsideSelection);
	return {
		date,
		day: Number(date.slice(-2)),
		outside,
		today: date === context.today,
		selected: context.range ? rangeSelected : singleSelected,
		disabled: context.disabledDate?.(date) ?? false,
		events: context.eventIndex.get(date) ?? [],
		rangePart: part,
	};
}

/**
 * 生成 Calendar 可见月份与每月日期网格
 * @param props Calendar 属性
 * @param model 当前月份、选中值与今天
 * @param weekStart 周首日
 * @returns 可见月份和网格
 */
export function useCalendarPanels(
	props: Readonly<CalendarProps>,
	model: ModelView,
	weekStart: ComputedRef<CalendarWeekday>,
): CalendarPanels {
	const indexed = computed(() => indexEvents(props.events ?? []));
	const range = computed(() => (props.view === 'picker' ? normalizeRange(props.rangeHighlight) : undefined));
	const months = computed(() => {
		const left = model.month.value;
		const right =
			props.view === 'picker' && props.monthsToShow === DOUBLE_MONTHS ? offsetMonths(left + '-01', 1) : null;
		return right ? [left, monthOf(right)] : [left];
	});
	const panels = computed(() => {
		const context = {
			today: model.today.value,
			selected: model.selected.value,
			range: range.value,
			disabledDate: props.disabledDate,
			eventIndex: indexed.value,
			hideOutsideSelection: months.value.length > 1,
		};
		const rows = props.view === 'picker' ? PICKER_WEEK_ROWS : 0;
		return months.value.map((month) => ({
			month,
			weeks: createWeeks(month, weekStart.value, rows).map((week) =>
				week.map((date) => toCell(date, month, context)),
			),
		}));
	});
	return { months, panels };
}
