import type { Component, CSSProperties } from 'vue';

/**
 *描述关闭弹窗的方式
 */
export type MessageBoxDismissAction = 'cancel' | 'close';

/**
 * 描述提示框或确认框的结果
 */
export type MessageBoxResult = {
	/** 底部取消按钮返回 cancel，其余关闭入口返回 close */
	action: 'confirm' | MessageBoxDismissAction;
};

/**
 * 描述输入框的结果，确认时携带输入值
 */
export type MessageBoxPromptResult =
	| {
			/** 用户已确认 */
			action: 'confirm';
			/** 通过校验的输入值 */
			value: string;
	  }
	| {
			/** 用户取消输入或关闭弹窗 */
			action: MessageBoxDismissAction;
	  };

/**
 * 配置 MessageBox 的正文、操作和关闭方式
 */
export interface MessageBoxOptions {
	/** 正文字符串或独立的 Vue 组件 */
	message: string | Component;
	/** 弹窗标题 */
	title?: string;
	/** 确认按钮文案 */
	confirmButtonText?: string;
	/** 取消按钮文案 */
	cancelButtonText?: string;
	/** 是否显示右上角关闭按钮 */
	showClose?: boolean;
	/** 是否在标题前显示警告图标 */
	showWarningIcon?: boolean;
	/** 是否允许点击遮罩关闭 */
	closeOnClickModal?: boolean;
	/** 是否允许按 Escape 关闭 */
	closeOnPressEscape?: boolean;
	/** 当前面板的内联样式，支持覆盖 --sy-message-box-* */
	style?: CSSProperties;
	/**
	 * 在确认前执行业务操作
	 * @param value prompt 的输入值，其余弹窗传空字符串
	 * @returns false 或错误文案会保留弹窗，其他允许的结果会关闭弹窗
	 */
	beforeConfirm?: (value: string) => boolean | string | undefined | Promise<boolean | string | undefined>;
}

/**
 * 配置输入弹窗的初始值和校验规则
 */
export interface MessageBoxPromptOptions extends MessageBoxOptions {
	/** 输入框的可访问名称 */
	inputLabel?: string;
	/** 初始输入值 */
	inputValue?: string;
	/** 输入框的占位提示 */
	inputPlaceholder?: string;
	/** 输入值需要匹配的表达式 */
	inputPattern?: RegExp;
	/**
	 * 同步校验输入值
	 * @param value 当前输入值
	 * @returns true 通过，false 或错误文案拒绝
	 */
	inputValidator?: (value: string) => boolean | string;
	/** 校验失败时使用的默认提示 */
	inputErrorMessage?: string;
}

/**
 * 提供与当前宿主关联的三种弹窗方法
 */
export interface MessageBoxApi {
	/**
	 * 打开提示框
	 * @param options 提示内容与按钮配置
	 * @returns 用户操作结果
	 */
	alert: (options: MessageBoxOptions) => Promise<MessageBoxResult>;
	/**
	 * 打开确认框
	 * @param options 确认内容与按钮配置
	 * @returns 用户操作结果
	 */
	confirm: (options: MessageBoxOptions) => Promise<MessageBoxResult>;
	/**
	 * 打开单行输入框
	 * @param options 输入及校验配置
	 * @returns 用户操作结果，确认时附带当前输入值
	 */
	prompt: (options: MessageBoxPromptOptions) => Promise<MessageBoxPromptResult>;
}
