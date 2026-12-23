import type { VNodeChild } from 'vue';

/**
 * 配置受控对话框及其内置操作
 */
export interface ModalProps {
	/** 父组件持有的打开状态 */
	visible: boolean;
	/** 对话框的可访问名称及默认标题 */
	title: string;
	/** 确认按钮的文案 */
	okText?: string;
	/** 取消按钮的文案 */
	cancelText?: string;
	/** 提交期间锁定内置操作 */
	confirmLoading?: boolean;
	/** 是否显示标题栏的关闭按钮 */
	closable?: boolean;
	/** 是否允许点击遮罩取消 */
	maskClosable?: boolean;
	/** 是否允许按 Escape 取消 */
	escToExit?: boolean;
	/** 是否显示页脚 */
	footer?: boolean;
}

/**
 * 通知父组件操作意图以及取消时请求的显隐变化
 */
export interface ModalEmits {
	/** 确认后由父组件决定何时关闭 */
	ok: [];
	/** 通知取消操作 */
	cancel: [];
	/** 请求父组件关闭对话框 */
	'update:visible': [visible: boolean];
}

/**
 * 允许业务页替换标题、内容和操作区
 */
export interface ModalSlots {
	/** 承载说明或表单 */
	default?: () => VNodeChild;
	/** 替换可见标题 */
	title?: () => VNodeChild;
	/** 提供与内置按钮共享守卫的操作 */
	footer?: (actions: { ok: () => void; cancel: () => void; loading: boolean }) => VNodeChild;
}
