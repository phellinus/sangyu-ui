import type { CalendarDate, CalendarMonth, CalendarWeekday } from '../Calendar.type';

import { DATE_LENGTH, DATE_PATTERN, DAYS_PER_WEEK, MONTH_LENGTH } from '../constants';

type CalendarWeek = readonly (CalendarDate | null)[];

const DAY_LABEL = new Intl.DateTimeFormat('zh-CN', { dateStyle: 'full', timeZone: 'UTC' });
const MONTH_LABEL = new Intl.DateTimeFormat('zh-CN', {
	year: 'numeric',
	month: 'long',
	timeZone: 'UTC',
});

function serializeDate(date: Date): CalendarDate | null {
	const day = date.toISOString().slice(0, DATE_LENGTH);
	return DATE_PATTERN.test(day) && !day.startsWith('0000') ? day : null;
}

/**
 * 检查日期是否为有效的公历日
 * @param value 待检查的日期
 * @returns 合法日期或 null
 */
export function normalizeDate(value?: CalendarDate | null): CalendarDate | null {
	if (!value || !DATE_PATTERN.test(value) || value.length !== DATE_LENGTH) {
		return null;
	}

	const date = new Date(value);
	// 日期构造器可能自动进位，用往返检查拒绝 2 月 30 日一类输入
	return Number.isFinite(date.getTime()) && serializeDate(date) === value ? value : null;
}

/**
 * 提取标准日期所属月份
 * @param date 标准日期
 * @returns 日期所属的月份
 */
export function monthOf(date: CalendarDate): CalendarMonth {
	return date.slice(0, MONTH_LENGTH);
}

/**
 * 检查月份是否符合 YYYY-MM
 * @param month 待检查的月份
 * @returns 合法月份或 undefined
 */
export function normalizeMonth(month?: CalendarMonth): CalendarMonth | undefined {
	return month && normalizeDate(month + '-01') ? month : undefined;
}

/**
 * 读取本地时区的业务日期
 * @returns 浏览器本地时区的今天
 */
export function localToday(): CalendarDate {
	const now = new Date();
	const year = String(now.getFullYear()).padStart(4, '0');
	const month = String(now.getMonth() + 1).padStart(2, '0');
	const day = String(now.getDate()).padStart(2, '0');

	return [year, month, day].join('-');
}

/**
 * 在 UTC 日期坐标中按天移动，避免本地夏令时改变计算结果
 * @param date 有效日期
 * @param offset 移动的天数
 * @returns 目标日期，超出四位公历年范围时返回 null
 */
export function offsetDays(date: CalendarDate, offset: number): CalendarDate | null {
	const cursor = new Date(date);
	cursor.setUTCDate(cursor.getUTCDate() + offset);
	return serializeDate(cursor);
}

/**
 * 移动到目标月份的同日，目标月不足时夹到月底
 * @param date 有效日期
 * @param offset 移动的月数
 * @returns 目标日期，超出四位公历年范围时返回 null
 */
export function offsetMonths(date: CalendarDate, offset: number): CalendarDate | null {
	const cursor = new Date(date);
	const day = cursor.getUTCDate();
	cursor.setUTCDate(1);
	cursor.setUTCMonth(cursor.getUTCMonth() + offset);

	const end = new Date(cursor);
	end.setUTCMonth(end.getUTCMonth() + 1, 0);
	cursor.setUTCDate(Math.min(day, end.getUTCDate()));

	return serializeDate(cursor);
}

/**
 * 计算周内列索引
 * @param date 有效日期
 * @param weekStartsOn 周首日
 * @returns 从 0 开始的列索引
 */
export function weekColumn(date: CalendarDate, weekStartsOn: CalendarWeekday): number {
	return (new Date(date).getUTCDay() - weekStartsOn + DAYS_PER_WEEK) % DAYS_PER_WEEK;
}

/**
 * 生成可见月份的日期矩阵
 * @param month 有效月份
 * @param weekStartsOn 周首日
 * @param minimumWeeks 至少显示的周数
 * @returns 按周排列的日期，年份边界使用空格
 */
export function createWeeks(month: CalendarMonth, weekStartsOn: CalendarWeekday, minimumWeeks = 0): CalendarWeek[] {
	const first = month + '-01';
	const last = new Date(first);
	last.setUTCMonth(last.getUTCMonth() + 1, 0);

	const leading = weekColumn(first, weekStartsOn);
	const count = Math.max(minimumWeeks, Math.ceil((leading + last.getUTCDate()) / DAYS_PER_WEEK));

	return Array.from({ length: count }, (_, row) =>
		Array.from({ length: DAYS_PER_WEEK }, (_, column) => offsetDays(first, row * DAYS_PER_WEEK + column - leading)),
	);
}

/**
 * 格式化用于朗读的完整日期
 * @param date 有效日期
 * @returns 中文年月日和星期
 */
export function formatDayLabel(date: CalendarDate): string {
	return DAY_LABEL.format(new Date(date));
}

/**
 * 格式化月份标题
 * @param month 有效月份
 * @returns 中文年月
 */
export function formatMonthLabel(month: CalendarMonth): string {
	return MONTH_LABEL.format(new Date(month + '-01'));
}
