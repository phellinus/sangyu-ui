import { defineComponent, type VNode } from 'vue';

import type { CalendarCell, CalendarSlots, CalendarView } from '../Calendar.type';

import { VISIBLE_EVENT_LIMIT } from '../constants';
import { formatDayLabel } from '../helpers';

interface CalendarDayCellProps {
	cell: CalendarCell;
	view: CalendarView;
	tabIndex: number;
	renderContent?: CalendarSlots['date-cell'];
	pick: (cell: CalendarCell) => Promise<void>;
	onMove: (event: KeyboardEvent, cell: CalendarCell) => Promise<void>;
	rememberFocus: (cell: CalendarCell) => void;
	preview: (cell: CalendarCell) => void;
}

function renderEvents(cell: CalendarCell, view: CalendarView): VNode | null {
	if (cell.events.length === 0) {
		return null;
	}
	if (view === 'compact') {
		return <span class='sy-calendar-marker' aria-hidden='true' />;
	}
	const remaining = cell.events.length - VISIBLE_EVENT_LIMIT;

	return (
		<span class='sy-calendar-events'>
			{cell.events.slice(0, VISIBLE_EVENT_LIMIT).map((event) => (
				<span class='sy-calendar-event' data-tone={event.tone ?? 'primary'} key={event.id}>
					{event.title}
				</span>
			))}
			{remaining > 0 && <span class='sy-calendar-more'>+{remaining} 项</span>}
		</span>
	);
}

/**
 * 渲染带有选中、禁用与日期标签的单个网格单元
 */
const CalendarDayCell = defineComponent({
	name: 'SyCalendarDayCell',
	props: ['cell', 'view', 'tabIndex', 'renderContent', 'pick', 'onMove', 'rememberFocus', 'preview'],
	setup(props: CalendarDayCellProps) {
		return (): VNode => {
			const { cell } = props;
			const label = formatDayLabel(cell.date) + (cell.events.length ? `，${cell.events.length} 项日程` : '');
			return (
				<td
					class='sy-calendar-cell'
					role='gridcell'
					aria-selected={cell.selected}
					data-outside={cell.outside ? '' : undefined}
					data-range={cell.rangePart}
				>
					<button
						type='button'
						class='sy-calendar-day'
						data-calendar-date={cell.date}
						data-calendar-active={props.tabIndex === 0 ? '' : undefined}
						aria-label={label}
						aria-current={cell.today ? 'date' : undefined}
						aria-disabled={cell.disabled ? 'true' : undefined}
						tabindex={props.tabIndex}
						onClick={(): Promise<void> => props.pick(cell)}
						onKeydown={(event): Promise<void> => props.onMove(event, cell)}
						onFocus={(): void => props.rememberFocus(cell)}
						onMouseenter={(): void => props.preview(cell)}
					>
						<span class='sy-calendar-number'>{cell.day}</span>
						{props.renderContent ? props.renderContent(cell) : renderEvents(cell, props.view)}
					</button>
				</td>
			);
		};
	},
});

export default CalendarDayCell;
