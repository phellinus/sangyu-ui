import { base, semantic } from '../values';

/** 定义确认气泡在两套主题中的默认外观 */
export const popconfirmTokens = {
	background: semantic('semantic.color.surface'),
	color: semantic('semantic.color.text'),
	infoColor: semantic('semantic.color.primary'),
	successColor: semantic('semantic.color.success'),
	warningColor: semantic('semantic.color.warning'),
	errorColor: semantic('semantic.color.error'),
	radius: semantic('semantic.radius.md'),
	padding: semantic('semantic.spacing.md'),
	gap: semantic('semantic.spacing.sm'),
	fontSize: semantic('semantic.fontSize.md'),
	shadow: semantic('semantic.shadow.popover'),
	maxWidth: '24rem',
	zIndex: base('base.layer.popup'),
};
