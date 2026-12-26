import { semantic } from '../values';

/**
 * 定义消息弹窗可在 ThemeProvider 覆盖的组件 Token
 */
export const messageBoxTokens = {
	width: semantic('semantic.controlWidth.compactDialog'),
	gap: semantic('semantic.spacing.md'),
	padding: semantic('semantic.spacing.lg'),
	radius: semantic('semantic.radius.lg'),
	iconSize: semantic('semantic.fontSize.lg'),
	warningColor: semantic('semantic.color.warning'),
	messageColor: semantic('semantic.color.textSecondary'),
	errorColor: semantic('semantic.color.error'),
	cancelBackground: semantic('semantic.color.bg'),
	cancelColor: semantic('semantic.color.text'),
};
