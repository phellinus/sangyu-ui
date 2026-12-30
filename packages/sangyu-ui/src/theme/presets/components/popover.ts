import { base, semantic } from '../values';

/**
 * 定义气泡卡片的主题默认值
 */
export const popoverTokens = {
	background: semantic('semantic.color.surface'),
	color: semantic('semantic.color.text'),
	titleColor: semantic('semantic.color.text'),
	padding: semantic('semantic.spacing.md'),
	gap: semantic('semantic.spacing.sm'),
	radius: semantic('semantic.radius.md'),
	fontSize: semantic('semantic.fontSize.md'),
	shadow: semantic('semantic.shadow.popover'),
	maxWidth: '24rem',
	zIndex: base('base.layer.popup'),
};
