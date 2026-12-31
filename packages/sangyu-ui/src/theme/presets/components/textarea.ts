import { semantic } from '../values';

/**
 * 定义多行文本框的亮暗主题共用 Token
 */
export const textareaTokens = {
	bg: semantic('semantic.color.surface'),
	color: semantic('semantic.color.text'),
	borderColor: semantic('semantic.color.border'),
	focusBorderColor: semantic('semantic.color.primary'),
	errorBorderColor: semantic('semantic.color.error'),
	disabledBg: semantic('semantic.color.bg'),
	disabledColor: semantic('semantic.color.textDisabled'),
	placeholderColor: semantic('semantic.color.textSecondary'),
	countColor: semantic('semantic.color.textSecondary'),
	fieldWidth: semantic('semantic.control.fieldWidth'),
	radius: semantic('semantic.control.radius'),
	paddingBlock: semantic('semantic.spacing.sm'),
	paddingInline: semantic('semantic.spacing.sm'),
	gap: semantic('semantic.spacing.xs'),
	fontSize: semantic('semantic.fontSize.md'),
	countFontSize: semantic('semantic.fontSize.sm'),
	borderWidth: '1px',
	lineHeight: '1.5',
};
