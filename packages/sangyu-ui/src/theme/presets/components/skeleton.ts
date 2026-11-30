import { mix, semantic } from '../values';

/** 定义骨架屏的默认填充、尺寸和动效时长 */
export const skeletonTokens = {
	fill: semantic('semantic.color.divider'),
	highlight: mix(semantic('semantic.color.text'), 18),
	radius: semantic('semantic.radius.sm'),
	lineHeight: '20px',
	lineSpacing: '15px',
	shapeSizeSmall: semantic('semantic.controlHeight.sm'),
	shapeSizeMedium: semantic('semantic.controlHeight.md'),
	shapeSizeLarge: semantic('semantic.controlHeight.lg'),
	animationDuration: '1.4s',
};
