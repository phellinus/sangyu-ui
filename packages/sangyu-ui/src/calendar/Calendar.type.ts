import type { CSSProperties, VNodeChild } from 'vue';

/**
 * 表示公历日期，格式为 YYYY-MM-DD
 */
export type CalendarDate = string;

/**
 * 表示可见月份，格式为 YYYY-MM
 */
export type CalendarMonth = string;

/**
 * 定义标准月视图和紧凑月视图
 */
export type CalendarView = 'month' | 'compact';

/**
 * 定义周首日，从星期日 0 到星期六 6
 */
export type CalendarWeekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

/**
 * 标记切换可见月份的交互来源
 */
export type CalendarMonthChangeSource = 'navigation' | 'keyboard' | 'today' | 'select';

/**
 * 定义日程标签使用的主题色
 */
export type CalendarEventTone = 'primary' | 'success' | 'warning';

/**
 * 描述显示在某一天的一条日程
 */
export interface CalendarEvent {
	/** 同一天内稳定且唯一的键 */
	readonly id: string | number;
	/** 日程所属业务日期 */
	readonly date: CalendarDate;
	/** 显示在日程标签中的标题 */
	readonly title: string;
	/** 日程的语义色，默认 primary */
	readonly tone?: CalendarEventTone;
}

/**
 * 提供日期格渲染和自定义内容所需的数据
 */
export interface CalendarCell {
	/** 日期键 */
	readonly date: CalendarDate;
	/** 当月日号 */
	readonly day: number;
	/** 日期是否属于相邻月份 */
	readonly outside: boolean;
	/** 日期是否为今天 */
	readonly today: boolean;
	/** 日期是否已选中 */
	readonly selected: boolean;
	/** 日期是否禁止选中 */
	readonly disabled: boolean;
	/** 日期关联的全部日程 */
	readonly events: readonly CalendarEvent[];
}

/** 定义 Calendar 的选择、月份和日程配置 */
export interface CalendarProps {
	/** 受控选中值，null 表示清空选中值 */
	modelValue?: CalendarDate | null;
	/** 非受控模式的初始选中值 */
	defaultValue?: CalendarDate;
	/** 受控可见月份 */
	month?: CalendarMonth;
	/** 非受控模式的初始月份 */
	defaultMonth?: CalendarMonth;
	/** 月历布局，默认 month */
	view?: CalendarView;
	/** 日程集合 */
	events?: readonly CalendarEvent[];
	/** 周首日，默认星期一 */
	weekStartsOn?: CalendarWeekday;
	/** 判断某天是否禁止选择 */
	disabledDate?: (date: CalendarDate) => boolean;
	/** 日期基准，可用于 SSR 和固定日期演示 */
	today?: CalendarDate;
	/** 应用于日历根节点的自定义样式 */
	customStyle?: string | CSSProperties;
}

/**
 * 定义 Calendar 的选择和浏览事件
 */
export type CalendarEmits = {
	'update:modelValue': (date: CalendarDate) => void;
	'update:month': (month: CalendarMonth) => void;
	'month-change': (month: CalendarMonth, source: CalendarMonthChangeSource) => void;
	select: (date: CalendarDate) => void;
};

/**
 * 定义日期格的内容插槽
 */
export type CalendarSlots = {
	/** 接收日期及完整日程，渲染日期按钮内的展示内容 */
	'date-cell'?: (cell: CalendarCell) => VNodeChild;
};
