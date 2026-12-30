import type { TextareaHTMLAttributes } from 'vue';

/**
 * 支持的原生拖拽方向
 */
export type TextareaResize = 'none' | 'vertical' | 'horizontal' | 'both';

/**
 * 可显式绑定到原生文本框的额外属性
 */
export type TextareaNativeAttrs = Omit<
	TextareaHTMLAttributes,
	| 'value'
	| 'defaultValue'
	| 'id'
	| 'name'
	| 'placeholder'
	| 'rows'
	| 'maxlength'
	| 'minlength'
	| 'disabled'
	| 'readonly'
>;

/**
 * 多行文本框公开属性
 */
export interface TextareaProps {
	/** 父层持有的文本 */
	modelValue?: string;
	/** 原生控件标识，供 label 的 for 使用 */
	id?: string;
	/** 提交原生表单时使用的字段名 */
	name?: string;
	/** 空值时展示的输入提示 */
	placeholder?: string;
	/** 初始可见行数 */
	rows?: number;
	/** 手动拉伸方向 */
	resize?: TextareaResize;
	/** 原生输入长度上限 */
	maxlength?: number;
	/** 原生输入长度下限 */
	minlength?: number;
	/** 是否显示长度 */
	showCount?: boolean;
	/** 是否禁用输入 */
	disabled?: boolean;
	/** 是否只读，保留聚焦和文本选择 */
	readonly?: boolean;
	/** 为原生文本框补充属性和监听器 */
	textareaAttrs?: TextareaNativeAttrs;
}

/**
 * 多行文本框派发的组件事件
 */
export interface TextareaEmits {
	/** 请求父层更新受控文本 */
	'update:modelValue': [value: string];
}

/**
 * 多行文本框实例公开的方法
 */
export interface SyTextareaInstance {
	/** 聚焦原生文本框 */
	focus: () => void;
	/** 使原生文本框失焦 */
	blur: () => void;
	/** 选中原生文本框的全部内容 */
	select: () => void;
}
