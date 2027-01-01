import { defineComponent, type VNode } from 'vue';

import { SyArrowLeft, SyArrowRight, SyCalendar } from '@sangyu-ui/icons';

interface CalendarHeaderProps {
	headingId: string;
	title: string;
	showIcon: boolean;
	hasPrevious: boolean;
	hasNext: boolean;
	previousMonth: () => void;
	nextMonth: () => void;
	goToday: () => Promise<void>;
}

/** 渲染月份标题和浏览控制 */
const CalendarHeader = defineComponent({
	name: 'SyCalendarHeader',
	props: ['headingId', 'title', 'showIcon', 'hasPrevious', 'hasNext', 'previousMonth', 'nextMonth', 'goToday'],
	setup(props: CalendarHeaderProps): () => VNode {
		return (): VNode => (
			<header class='sy-calendar-header'>
				<span class='sy-calendar-heading' id={props.headingId} aria-live='polite'>
					{props.showIcon && <SyCalendar aria-hidden='true' />}
					{props.title}
				</span>
				<nav class='sy-calendar-navigation' aria-label='月份切换'>
					<button
						type='button'
						aria-label='上一月'
						disabled={!props.hasPrevious}
						onClick={props.previousMonth}
					>
						<SyArrowLeft aria-hidden='true' />
					</button>
					<button type='button' onClick={props.goToday}>
						今天
					</button>
					<button type='button' aria-label='下一月' disabled={!props.hasNext} onClick={props.nextMonth}>
						<SyArrowRight aria-hidden='true' />
					</button>
				</nav>
			</header>
		);
	},
});

export default CalendarHeader;
