import { base, semantic } from '../values';

/**
 * 定义 Calendar 在浅色主题下的交互和日程色
 */
export const calendarTokens = {
	accent: base('base.color.primary.7'),
	accentText: '#ffffff',
	focus: semantic('semantic.color.primary'),
	successText: base('base.color.success.8'),
	warningText: base('base.color.warning.9'),
};

/**
 * 为深色主题选取与表面和选中实底对比更高的前景色
 */
export const darkCalendarOverride = {
	accent: base('base.color.primary.8'),
	accentText: base('base.color.primary.1'),
	focus: base('base.color.primary.8'),
	successText: base('base.color.success.8'),
	warningText: base('base.color.warning.8'),
};
