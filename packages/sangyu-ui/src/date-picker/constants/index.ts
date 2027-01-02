import type { ComponentObjectPropsOptions } from 'vue';

import type { DatePickerProps, DatePickerValue } from '../DatePicker.type';

export const MONTHS_IN_YEAR = 12;
export const YEARS_PER_PAGE = 12;
export const FIRST_YEAR = 1;
export const LAST_YEAR = 9999;
export const DUAL_PANEL_WIDTH = 672;
export const POPUP_GAP = 8;
export const VIEWPORT_GUTTER = 8;

export const DATE_PICKER_PROPS: ComponentObjectPropsOptions<DatePickerProps> = {
	modelValue: { type: null, default: null },
	type: {
		type: null,
		default: 'date',
		validator: (value: unknown): boolean => value === 'date' || value === 'daterange',
	},
	size: {
		type: null,
		validator: (value: unknown): boolean => ['small', 'default', 'large'].some((size) => size === value),
	},
	disabled: Boolean,
	editable: { type: Boolean, default: true },
	clearable: { type: Boolean, default: true },
	showPrefixIcon: Boolean,
	disabledDate: { type: null },
	id: String,
	label: String,
	placeholder: { type: String, default: '请选择日期' },
	startPlaceholder: { type: String, default: '开始日期' },
	endPlaceholder: { type: String, default: '结束日期' },
};

export const DATE_PICKER_EMITS = {
	'update:modelValue': (_value: DatePickerValue): boolean => true,
	change: (_value: DatePickerValue): boolean => true,
	visibleChange: (_visible: boolean): boolean => true,
};
