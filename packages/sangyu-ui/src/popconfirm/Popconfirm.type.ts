import type { CSSProperties, VNodeChild } from 'vue';
import type { ButtonProps } from '../button/Button.type';
import type { POPCONFIRM_PLACEMENTS } from './constants';

/**
 * 选择气泡的状态图标和颜色
 */
export type PopconfirmType = 'info' | 'success' | 'warning' | 'error';

/**
 * 设置操作按钮的外观
 */
export type PopconfirmButtonProps = Pick<ButtonProps, 'type' | 'size' | 'color' | 'customStyle'>;

/**
 * 配置确认气泡的交互与外观
 */
export interface PopconfirmProps {
	/** 确认问题，也可以通过 content 插槽提供 */
	content?: string;
	/** 受控显隐 */
	popupVisible?: boolean;
	/** 首次渲染的非受控状态 */
	defaultPopupVisible?: boolean;
	/** 浮层首选方位 */
	position?: keyof typeof POPCONFIRM_PLACEMENTS;
	/** 状态图标类型 */
	type?: PopconfirmType;
	/** 弹层挂载点，默认使用触发器所在文档的 body */
	popupContainer?: string | HTMLElement;
	/** 确认按钮文字 */
	okText?: string;
	/** 取消按钮文字 */
	cancelText?: string;
	/** 确认按钮的外观 */
	okButtonProps?: PopconfirmButtonProps;
	/** 取消按钮的外观 */
	cancelButtonProps?: PopconfirmButtonProps;
	/** 业务侧的确认中状态 */
	okLoading?: boolean;
	/** 在确认前执行业务校验，返回 false 时保留面板 */
	onBeforeOk?: () => boolean | Promise<boolean>;
	/** 返回 false 时拦截取消按钮 */
	onBeforeCancel?: () => boolean;
	/** 覆盖当前面板的样式 */
	customStyle?: string | CSSProperties;
}

/**
 * 声明显隐请求、实际变化与操作结果
 */
export interface PopconfirmEmits {
	/** 请求更新显隐或通知实际显隐变化 */
	(event: 'update:popupVisible' | 'popupVisibleChange', visible: boolean): void;
	/** 通知确认或取消按钮完成操作 */
	(event: 'ok' | 'cancel'): void;
	/** 报告确认前回调抛出的异常 */
	(event: 'okError', error: unknown): void;
}

/**
 * 描述触发元素、确认内容和图标的插槽
 */
export interface PopconfirmSlots {
	/** 提供一个可聚焦的触发按钮 */
	default: () => VNodeChild;
	/** 替换确认问题 */
	content?: () => VNodeChild;
	/** 替换状态图标 */
	icon?: () => VNodeChild;
}
