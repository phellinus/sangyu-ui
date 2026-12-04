/**
 * 定义全局提示支持的六个屏幕位置
 */
export const MESSAGE_POSITIONS = ['top', 'top-left', 'top-right', 'bottom', 'bottom-left', 'bottom-right'] as const;

/**
 * 限制提示位置为容器实际支持的取值
 */
export type MessagePosition = (typeof MESSAGE_POSITIONS)[number];

/**
 * 提供各状态的默认图标名称
 */
export const MESSAGE_ICONS = {
	normal: '',
	info: 'tips',
	success: 'check-one',
	warning: 'lightning',
	error: 'close-small',
	loading: 'loading-four',
} as const;

/**
 * 以默认图标表的键定义消息状态
 */
export type MessageType = keyof typeof MESSAGE_ICONS;

/**
 * 默认从顶部中央显示反馈
 */
export const DEFAULT_MESSAGE_POSITION: MessagePosition = 'top';

/**
 * 默认展示时长，单位为毫秒
 */
export const DEFAULT_MESSAGE_DURATION = 3000;

/**
 * 以零时长表示手动关闭
 */
export const PERSISTENT_MESSAGE_DURATION = 0;
