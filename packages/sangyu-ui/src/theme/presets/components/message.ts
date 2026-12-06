import { semantic } from '../values';

/**
 * 将全局提示的外观映射到主题语义和组件尺寸
 */
export const messageTokens = {
	background: semantic('semantic.color.surface'),
	color: semantic('semantic.color.text'),
	borderColor: semantic('semantic.color.border'),
	radius: semantic('semantic.radius.md'),
	shadow: semantic('semantic.shadow.overlay'),
	infoColor: semantic('semantic.color.primary'),
	successColor: semantic('semantic.color.success'),
	warningColor: semantic('semantic.color.warning'),
	errorColor: semantic('semantic.color.error'),
	loadingColor: semantic('semantic.color.primary'),
	closeColor: semantic('semantic.color.textSecondary'),
	focusColor: semantic('semantic.color.primary'),
	fontSize: semantic('semantic.fontSize.md'),
	iconSize: semantic('semantic.fontSize.lg'),
	closeSize: semantic('semantic.controlHeight.sm'),
	paddingX: semantic('semantic.spacing.md'),
	paddingY: semantic('semantic.spacing.sm'),
	contentGap: semantic('semantic.spacing.sm'),
	maxWidth: '28rem',
	stackGap: semantic('semantic.spacing.sm'),
	edgeOffset: semantic('semantic.spacing.md'),
	zIndex: '1100',
};
