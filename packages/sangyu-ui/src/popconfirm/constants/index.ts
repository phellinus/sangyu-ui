import type { Placement } from '@floating-ui/vue';

/**
 * 方位顶点的映射关系
 */
export const POPCONFIRM_PLACEMENTS = {
	top: 'top',
	tl: 'top-start',
	tr: 'top-end',
	bottom: 'bottom',
	bl: 'bottom-start',
	br: 'bottom-end',
	left: 'left',
	lt: 'left-start',
	lb: 'left-end',
	right: 'right',
	rt: 'right-start',
	rb: 'right-end',
} as const satisfies Record<string, Placement>;

/**
 * 提供实例省略属性时的默认值
 */
export const POPCONFIRM_DEFAULTS = {
	popupVisible: undefined,
	defaultPopupVisible: false,
	position: 'top',
	type: 'info',
	okText: '确定',
	cancelText: '取消',
} as const;

/**
 * 气泡箭头正方形的边长，单位为像素
 */
export const POPCONFIRM_ARROW_SIZE = 10;
