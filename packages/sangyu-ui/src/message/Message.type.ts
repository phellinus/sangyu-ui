import type { RenderFunction } from 'vue';
import type { ThemeContext } from '../theme/context';
import type { MessagePosition, MessageType } from './constants';

/**
 * 配置一次提示的内容、位置与交互
 */
export interface MessageConfig {
	/** 展示文本或由 Vue 渲染的内容 */
	content: string | RenderFunction;
	/** 同一位置内用于原位更新的业务标识 */
	id?: string;
	/** 视口中的堆叠位置 */
	position?: MessagePosition;
	/** 自动关闭的毫秒数，零表示常驻 */
	duration?: number;
	/** 显示手动关闭按钮 */
	closable?: boolean;
	/** 显示类型图标或自定义图标 */
	showIcon?: boolean;
	/** 替换默认图标的渲染函数 */
	icon?: RenderFunction;
	/** 鼠标悬停时暂停，离开后重新计时 */
	resetOnHover?: boolean;
	/** 从调用方 setup 捕获的主题上下文 */
	theme?: ThemeContext;
	/** 单条消息关闭后通知调用方 */
	onClose?: (id: string | number) => void;
}

/**
 * 提供可重复调用的单条关闭句柄
 */
export interface MessageHandle {
	/** 关闭这一次展示的消息 */
	close: () => void;
}

/**
 * 描述六种提示方法及位置清理能力
 */
export type MessageService = Record<MessageType, (input: string | MessageConfig) => MessageHandle> & {
	/** 清理一个位置或全部位置的消息 */
	clear: (position?: MessagePosition) => void;
};

/**
 * 在队列中保存已规范化的渲染记录
 */
export interface MessageRecord extends Omit<MessageConfig, 'id' | 'duration' | 'position'> {
	/** 本次展示的稳定标识 */
	key: number;
	/** 业务标识或服务分配的数字 */
	id: string | number;
	/** 当前提示类型 */
	type: MessageType;
	/** 确定后的显示位置 */
	position: MessagePosition;
	/** 确定后的展示时长 */
	duration: number;
	/** 显式传入时长时推进，以便相同时长也能重新计时 */
	timerRevision: number;
}
