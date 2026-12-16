/**
 * 让指针有时间跨过触发器与卡片之间的间隙
 */
export const POPOVER_LEAVE_DELAY = 150;

/**
 * 定位计算和视觉箭头共同使用的半边长，单位为像素
 */
export const POPOVER_ARROW_HALF = 5;

/**
 * 保留省略受控值时的非受控语义
 */
export const POPOVER_DEFAULTS = {
	popupVisible: undefined,
	defaultPopupVisible: false,
	trigger: 'hover',
	position: 'top',
	showArrow: true,
	panelLabel: '详细信息',
} as const;
