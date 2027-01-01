/**
 * 定义每周的日期数
 */
export const DAYS_PER_WEEK = 7;

/**
 * 定义标准日期字符串的长度
 */
export const DATE_LENGTH = 10;

/**
 * 定义标准月份字符串的长度
 */
export const MONTH_LENGTH = 7;

/**
 * 识别由四位年份、两位月份和两位日号组成的日期
 */
export const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

/**
 * 定义从星期日起排列的星期表头
 */
export const WEEKDAYS = [
	{ short: '日', full: '星期日' },
	{ short: '一', full: '星期一' },
	{ short: '二', full: '星期二' },
	{ short: '三', full: '星期三' },
	{ short: '四', full: '星期四' },
	{ short: '五', full: '星期五' },
	{ short: '六', full: '星期六' },
];

/**
 * 定义日历默认周首日
 */
export const DEFAULT_WEEK_START = 1;

/**
 * 定义标准日格直接展示的日程数量
 */
export const VISIBLE_EVENT_LIMIT = 2;
