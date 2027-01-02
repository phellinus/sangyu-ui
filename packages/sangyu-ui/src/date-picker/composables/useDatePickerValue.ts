import { computed, ref, watch, type ComputedRef, type Ref } from 'vue';

import type { CalendarDate, CalendarRangeHighlight } from '../../calendar';
import { normalizeDate, offsetDays } from '../../calendar/helpers';

import type { DatePickerProps, DatePickerRange, DatePickerValue } from '../DatePicker.type';

type Segment = 0 | 1;
type SelectionResult = 'draft' | 'committed' | 'invalid';

interface ValueState {
	range: ComputedRef<boolean>;
	model: ComputedRef<DatePickerValue>;
	text: Ref<DatePickerRange>;
	dirty: Ref<boolean>;
	error: Ref<string>;
	start: Ref<CalendarDate | null>;
	highlight: ComputedRef<CalendarRangeHighlight | undefined>;
	isDisabled: (date: CalendarDate) => boolean;
	onPreview: (date: CalendarDate | null) => void;
	input: (segment: Segment, value: string) => void;
	commitInput: () => boolean;
	select: (date: CalendarDate) => SelectionResult;
	clear: () => void;
	reset: () => void;
	cancelDraft: () => void;
}

interface EditContext {
	props: Readonly<DatePickerProps>;
	range: ComputedRef<boolean>;
	text: Ref<DatePickerRange>;
	dirty: Ref<boolean>;
	error: Ref<string>;
	start: Ref<CalendarDate | null>;
	hover: Ref<CalendarDate | null>;
	commit: (value: DatePickerValue) => void;
}

function inputText(value: DatePickerValue): DatePickerRange {
	if (typeof value === 'string') {
		return [value, ''];
	}
	return value ? [value[0], value[1]] : ['', ''];
}

/**
 * 标准化日期值
 * @param value
 * @param isRange
 * @returns
 */
function normalize(value: DatePickerProps['modelValue'], isRange: boolean): DatePickerValue {
	if (!isRange) {
		return typeof value === 'string' ? normalizeDate(value) : null;
	}
	if (!Array.isArray(value) || value.length !== 2) {
		return null;
	}
	const [first, last] = value;
	const start = typeof first === 'string' ? normalizeDate(first) : null;
	const end = typeof last === 'string' ? normalizeDate(last) : null;
	return start && end && start <= end ? [start, end] : null;
}

/**
 * 检查日期范围是否有效
 * @param start
 * @param end
 * @param blocked
 * @returns
 */
function allowedRange(start: CalendarDate, end: CalendarDate, blocked?: DatePickerProps['disabledDate']): boolean {
	if (end < start) {
		return false;
	}
	if (!blocked) {
		return true;
	}
	// 有禁用规则时，两个可选端点之间仍可能包含禁用日
	let date: CalendarDate | null = start;
	while (date && date <= end) {
		if (blocked(date)) {
			return false;
		}
		if (date === end) {
			return true;
		}
		date = offsetDays(date, 1);
	}
	return false;
}

/**
 * 编辑操作
 * @param context
 * @returns
 */
function editActions(context: EditContext): Pick<ValueState, 'input' | 'commitInput' | 'select'> {
	const { props, range, text, dirty, error, start, hover, commit } = context;

	/**
	 * 处理输入事件
	 * @param segment
	 * @param value
	 */
	function input(segment: Segment, value: string): void {
		text.value[segment] = value;
		dirty.value = true;
		error.value = '';
		start.value = null;
		hover.value = null;
	}

	/**
	 * 提交输入的日期
	 * @returns
	 */
	function commitInput(): boolean {
		if (!dirty.value) {
			return !error.value;
		}
		dirty.value = false;
		const [first, last] = text.value.map((value) => value.trim());
		if (!first && (!range.value || !last)) {
			commit(null);
			return true;
		}
		const from = normalizeDate(first);
		const to = range.value ? normalizeDate(last) : from;
		if (!from || !to) {
			error.value = '请输入有效日期，格式为 YYYY-MM-DD';
		} else if (from > to) {
			error.value = '结束日期须在开始日期当天或之后';
		} else if (!allowedRange(from, to, props.disabledDate)) {
			error.value = '选中的日期包含禁用日期';
		} else {
			commit(range.value ? [from, to] : from);
			return true;
		}
		return false;
	}

	/**
	 * 选择日期
	 * @param date
	 * @returns
	 */
	function select(date: CalendarDate): SelectionResult {
		if (props.disabledDate?.(date)) {
			return 'invalid';
		}
		if (!range.value) {
			commit(date);
			return 'committed';
		}
		if (!start.value || date < start.value) {
			start.value = date;
			text.value = [date, ''];
			dirty.value = false;
			error.value = '';
			hover.value = null;
			return 'draft';
		}
		if (!allowedRange(start.value, date, props.disabledDate)) {
			error.value = '日期范围不能跨过禁用日期';
			return 'invalid';
		}
		commit([start.value, date]);
		return 'committed';
	}

	return { input, commitInput, select };
}

/**
 * 管理 DatePicker 的受控值、文本和日期范围
 * @param props DatePicker 属性
 * @param onCommit 向父组件提交的回调
 * @returns 输入、选择和校验状态
 */
export function useDatePickerValue(
	props: Readonly<DatePickerProps>,
	onCommit: (value: DatePickerValue) => void,
): ValueState {
	const range = computed(() => props.type === 'daterange');
	const model = computed(() => normalize(props.modelValue, range.value));
	const text = ref(inputText(model.value));
	const dirty = ref(false);
	const error = ref('');
	const start = ref<CalendarDate | null>(null);
	const hover = ref<CalendarDate | null>(null);
	const highlight = computed<CalendarRangeHighlight | undefined>(() => {
		if (start.value) {
			if (hover.value && allowedRange(start.value, hover.value, props.disabledDate)) {
				return { start: start.value, end: hover.value, preview: true };
			}
			return { start: start.value };
		}
		const value = model.value;
		return Array.isArray(value) ? { start: value[0], end: value[1] } : undefined;
	});

	function reset(): void {
		text.value = inputText(model.value);
		dirty.value = false;
		error.value = '';
		start.value = null;
		hover.value = null;
	}

	function commit(value: DatePickerValue): void {
		const [oldStart, oldEnd] = inputText(model.value);
		const [newStart, newEnd] = inputText(value);
		reset();
		if (oldStart !== newStart || oldEnd !== newEnd) {
			onCommit(value);
		}
	}

	watch(model, reset);

	return {
		range,
		model,
		text,
		dirty,
		error,
		start,
		highlight,
		isDisabled: (date): boolean => Boolean(props.disabledDate?.(date)),
		onPreview: (date): void => {
			hover.value = start.value ? date : null;
		},
		clear: (): void => commit(null),
		reset,
		cancelDraft: (): void => {
			if (start.value) {
				reset();
			}
		},
		...editActions({
			props,
			range,
			text,
			dirty,
			error,
			start,
			hover,
			commit,
		}),
	};
}
