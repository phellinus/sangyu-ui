import { toCSSValue } from '../../css';
import { base, component, mix, semantic } from '../values';

/** 定义对话框的主题接口，共享视觉值引用语义层，专用值在此设置默认值 */
export const modalTokens = {
	width: '32rem',
	zIndex: base('base.layer.overlay'),
	maskBackground: 'rgb(0 0 0 / 44%)',
	viewportGap: semantic('semantic.spacing.md'),
	background: semantic('semantic.color.surface'),
	color: semantic('semantic.color.text'),
	borderColor: semantic('semantic.color.divider'),
	radius: semantic('semantic.radius.lg'),
	shadow: semantic('semantic.shadow.overlay'),
	barGap: semantic('semantic.spacing.sm'),
	barPaddingBlock: semantic('semantic.spacing.md'),
	barPaddingInline: semantic('semantic.spacing.lg'),
	// 标题栏比页脚少一档留白，同时继续响应两者共用的间距覆盖
	headerPaddingBlock: `max(0px, calc(${toCSSValue(component('components.modal.barPaddingBlock'))} - ${toCSSValue(semantic('semantic.spacing.xs'))}))`,
	bodyPadding: semantic('semantic.spacing.md'),
	footerShadow: '0 -4px 8px rgb(78 89 105 / 12%)',
	titleFontSize: semantic('semantic.fontSize.lg'),
	titleFontWeight: '600',
	titleLineHeight: '1.4',
	closeSize: semantic('semantic.controlHeight.md'),
	closeIconSize: semantic('semantic.fontSize.lg'),
	closeRadius: semantic('semantic.radius.lg'),
	closeHoverBackground: mix(semantic('semantic.color.text'), 8, component('components.modal.background')),
	focusColor: semantic('semantic.color.primary'),
	focusWidth: '2px',
};
