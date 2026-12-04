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
