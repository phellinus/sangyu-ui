import { semantic } from '../values';

/** 定义对话框的主题接口，共享视觉值引用语义层，专用值在此设置默认值 */
export const modalTokens = {
	width: '30rem',
	zIndex: '1000',
	maskBackground: 'rgb(0 0 0 / 45%)',
	viewportGap: semantic('semantic.spacing.md'),
	background: semantic('semantic.color.surface'),
	color: semantic('semantic.color.text'),
	borderColor: semantic('semantic.color.divider'),
	radius: semantic('semantic.radius.lg'),
	shadow: semantic('semantic.shadow.overlay'),
	barGap: semantic('semantic.spacing.sm'),
	barPaddingBlock: semantic('semantic.spacing.md'),
	barPaddingInline: semantic('semantic.spacing.lg'),
	bodyPadding: semantic('semantic.spacing.md'),
	titleFontSize: semantic('semantic.fontSize.lg'),
	titleLineHeight: '1.4',
	closeSize: semantic('semantic.controlHeight.md'),
	closeIconSize: semantic('semantic.fontSize.lg'),
	closeRadius: semantic('semantic.radius.lg'),
	closeHoverBackground: semantic('semantic.color.bg'),
	focusColor: semantic('semantic.color.primary'),
	focusWidth: '2px',
};
