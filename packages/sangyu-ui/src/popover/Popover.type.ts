import type { CSSProperties, VNodeChild } from 'vue';
import type { POPCONFIRM_PLACEMENTS } from '../popconfirm/constants';

/**
 * 配置气泡卡片的内容、触发方式与外观
 */
export interface PopoverProps {
	/** 受控显隐值 */
	popupVisible?: boolean;
	/** 非受控模式的初始显隐值 */
	defaultPopupVisible?: boolean;
	/** 临时隐藏卡片并暂停用户触发 */
	disabled?: boolean;
	/** 打开卡片的方式 */
	trigger?: 'hover' | 'click' | 'focus' | 'contextMenu';
	/** 相对触发器的首选方位 */
	position?: keyof typeof POPCONFIRM_PLACEMENTS;
	/** 是否显示指向触发器的箭头 */
	showArrow?: boolean;
	/** 标题插槽的后备文本 */
	title?: string;
	/** 内容插槽的后备文本 */
	content?: string;
	/** 没有可见标题时的无障碍名称 */
	panelLabel?: string;
	/** 接收卡片的已挂载容器 */
	popupContainer?: string | HTMLElement;
	/** 覆盖当前卡片的行内样式或组件变量 */
	customStyle?: string | CSSProperties;
}

/**
 * 声明显隐请求和实际显隐变化
 */
export interface PopoverEmits {
	/** 请求父组件更新受控值，或通知有效显隐已改变 */
	(event: 'update:popupVisible' | 'popupVisibleChange', visible: boolean): void;
}

/**
 * 声明触发器、标题和正文插槽
 */
export interface PopoverSlots {
	/** 单个可聚焦的触发元素 */
	default: () => VNodeChild;
	/** 自定义标题 */
	title?: () => VNodeChild;
	/** 可包含链接和按钮的正文 */
	content?: () => VNodeChild;
}
