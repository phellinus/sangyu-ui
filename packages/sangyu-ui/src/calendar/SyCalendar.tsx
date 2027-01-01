import { defineComponent, useId, type SetupContext, type SlotsType, type VNode } from 'vue';

import { useClassnames } from '@sangyu-ui/utils';

import { CalendarDayCell, CalendarHeader } from './components';

import type { CalendarEmits, CalendarProps, CalendarSlots } from './Calendar.type';

import { useCalendar } from './composables';
import { formatMonthLabel } from './helpers';
import './style/index.less';

/**
 * 渲染可选择日期和展示日程的月历
 */
const SyCalendar = defineComponent({
	name: 'SyCalendar',
	props: [
		'modelValue',
		'defaultValue',
		'month',
		'defaultMonth',
		'view',
		'events',
		'weekStartsOn',
		'disabledDate',
		'today',
		'customStyle',
	],
	emits: ['update:modelValue', 'update:month', 'month-change', 'select'],
	setup(props: CalendarProps, { emit, slots }: SetupContext<CalendarEmits, SlotsType<CalendarSlots>>) {
		const { c } = useClassnames('calendar');
		const headingId = useId();
		const state = useCalendar(props, emit);

		return (): VNode => {
			const view = props.view ?? 'month';
			return (
				<section class={[c(), c(view)]} style={props.customStyle}>
					<CalendarHeader
						headingId={headingId}
						title={formatMonthLabel(state.month.value)}
						showIcon={view === 'month'}
						hasPrevious={state.previous.value !== null}
						hasNext={state.next.value !== null}
						previousMonth={(): void => state.navigate(state.previous.value)}
						nextMonth={(): void => state.navigate(state.next.value)}
						goToday={state.goToday}
					/>
					<table ref={state.grid} class={c('grid')} role='grid' aria-labelledby={headingId}>
						<thead>
							<tr>
								{state.weekdays.value.map(({ full, short }) => (
									<th key={full} scope='col' aria-label={full}>
										{short}
									</th>
								))}
							</tr>
						</thead>
						<tbody>
							{state.weeks.value.map((week, row) => (
								<tr key={row}>
									{week.map((cell, column) =>
										cell ? (
											<CalendarDayCell
												key={cell.date}
												cell={cell}
												view={view}
												tabIndex={cell.date === state.focusDate.value ? 0 : -1}
												renderContent={slots['date-cell']}
												pick={state.pick}
												onMove={state.onKeydown}
												rememberFocus={state.onFocus}
											/>
										) : (
											<td key={column} role='gridcell' />
										),
									)}
								</tr>
							))}
						</tbody>
					</table>
				</section>
			);
		};
	},
});

export default SyCalendar;
