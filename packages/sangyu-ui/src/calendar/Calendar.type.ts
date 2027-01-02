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
 * 定义标准月视图、紧凑月视图和选择器网格
 */
export type CalendarView = 'month' | 'compact' | 'picker';

/**
 * 描述正在预览或已提交的日期范围
 */
export interface CalendarRangeHighlight {
	/** 范围起始日期 */
	readonly start: CalendarDate;
	/** 结束日期，选择第一天后可省略 */
	readonly end?: CalendarDate;
	/** 是否为预览中的结束日 */
	readonly preview?: boolean;
}

/**
 * 描述日期格在范围中的位置
 */
export type CalendarRangePart = 'start' | 'middle' | 'end' | 'single';

/**
 * 提供自定义日历头部所需的导航状态
 */
export interface CalendarHeaderScope {
	/** 当前面板的可见月份 */
	readonly month: CalendarMonth;
	/** 格式化后的年月标题 */
	readonly title: string;
	/** 从零开始的面板序号 */
	readonly index: number;
	/** 当前显示的面板数量 */
	readonly count: number;
	/** 是否能向前翻月 */
	readonly hasPrevious: boolean;
	/** 是否能向后翻月 */
	readonly hasNext: boolean;
	/** 向前移动一个可见月份 */
	readonly previousMonth: () => void;
	/** 向后移动一个可见月份 */
	readonly nextMonth: () => void;
}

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
	/** 日期在范围高亮中的位置 */
	readonly rangePart?: CalendarRangePart;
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
	/** 选择器视图中显示的连续月份数量 */
	monthsToShow?: 1 | 2;
	/** 交给网格渲染的日期范围 */
	rangeHighlight?: CalendarRangeHighlight;
}

/**
 * 定义 Calendar 的选择和浏览事件
 */
export type CalendarEmits = {
	'update:modelValue': (date: CalendarDate) => void;
	'update:month': (month: CalendarMonth) => void;
	'month-change': (month: CalendarMonth, source: CalendarMonthChangeSource) => void;
	select: (date: CalendarDate) => void;
	'date-preview': (date: CalendarDate | null) => void;
};

/**
 * 定义日期格的内容插槽
 */
export type CalendarSlots = {
	/** 接收日期及完整日程，渲染日期按钮内的展示内容 */
	'date-cell'?: (cell: CalendarCell) => VNodeChild;
	/** 自定义每个月份的标题和导航 */
	header?: (scope: CalendarHeaderScope) => VNodeChild;
};

/**
 * 暴露日历的焦点管理方法
 */
export interface CalendarExpose {
	/** 聚焦当前可见月份中的活动日期 */
	focus: () => Promise<void>;
}
