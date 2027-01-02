import type { InputSize } from '../input';

/**
 * 区分单日期与日期范围
 */
export type DatePickerMode = 'date' | 'daterange';

/**
 * 按先后顺序保存起止日期
 */
export type DatePickerRange = [string, string];

/**
 * 表示已提交的日期、范围或空值
 */
export type DatePickerValue = string | DatePickerRange | null;

/**
 * 配置日期选择、展示和表单行为
 */
export interface DatePickerProps {
	/** 当前提交的日期值 */
	modelValue?: DatePickerValue;
	/** 日期选择模式 */
	type?: DatePickerMode;
	/** 表单控件尺寸 */
	size?: InputSize;
	/** 禁用整个控件 */
	disabled?: boolean;
	/** 允许手动编辑日期 */
	editable?: boolean;
	/** 显示清空操作 */
	clearable?: boolean;
	/** 使用前置日历图标 */
	showPrefixIcon?: boolean;
	/** 判断指定日期是否不可用 */
	disabledDate?: (isoDate: string) => boolean;
	/** 单日期输入或范围首段的 ID */
	id?: string;
	/** 屏幕阅读器使用的控件标签 */
	label?: string;
	/** 单日期占位文本 */
	placeholder?: string;
	/** 开始日期占位文本 */
	startPlaceholder?: string;
	/** 结束日期占位文本 */
	endPlaceholder?: string;
}
