import { withInstall } from '@sangyu-ui/utils';

import type { ComponentWithInstall } from '../Component.type';
import SyCalendarComponent from './SyCalendar';

/**
 * 注册可用于局部引入或 Vue 插件安装的 Calendar 组件
 */
export const SyCalendar: ComponentWithInstall<typeof SyCalendarComponent> = withInstall(SyCalendarComponent);

export type {
	CalendarCell,
	CalendarDate,
	CalendarEmits,
	CalendarEvent,
	CalendarEventTone,
	CalendarMonth,
	CalendarMonthChangeSource,
	CalendarProps,
	CalendarSlots,
	CalendarView,
	CalendarWeekday,
	CalendarExpose,
	CalendarHeaderScope,
	CalendarRangeHighlight,
	CalendarRangePart,
} from './Calendar.type';

export default SyCalendar;
