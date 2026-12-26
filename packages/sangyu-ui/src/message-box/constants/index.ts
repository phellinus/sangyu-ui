/**
 * 为各类弹窗和交互状态提供默认文案
 */
export const MESSAGE_BOX_LABELS = {
	alert: '提示',
	confirm: '请确认',
	prompt: '请输入',
	input: '输入内容',
	okButton: '确认',
	cancelButton: '取消',
	invalid: '请输入有效内容',
	failed: '操作失败，请重试',
	pending: '正在处理',
} as const;

/**
 * 提供与 SyMessage 一致的警告图标
 */
export const MESSAGE_BOX_WARNING_ICON = 'lightning';
