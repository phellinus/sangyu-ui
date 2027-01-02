import { defineComponent, useId, type SetupContext, type SlotsType, type VNode } from 'vue';

import { useClassnames } from '@sangyu-ui/utils';

import { CalendarDayCell, CalendarHeader } from './components';

import type {
	CalendarEmits,
	CalendarExpose,
	CalendarHeaderScope,
	CalendarProps,
	CalendarSlots,
	CalendarView,
} from './Calendar.type';

import { useCalendar } from './composables';
import { formatMonthLabel } from './helpers';

import './style/index.less';

type ViewState = ReturnType<typeof useCalendar>;
type Panel = ViewState['panels']['value'][number];
type CalendarContext = SetupContext<CalendarEmits, SlotsType<CalendarSlots>>;

interface RenderState {
	uid: string;
	state: ViewState;
	slots: CalendarSlots;
	view: CalendarView;
	rangeActive: boolean;
}

function calendarHeading(render: RenderState, scope: CalendarHeaderScope, headingId: string): VNode {
	if (render.slots.header) {
		return <header class='sy-calendar-custom-header'>{render.slots.header(scope)}</header>;
	}
	return (
		<CalendarHeader
			headingId={headingId}
			title={scope.title}
			showIcon={render.view === 'month'}
			showLeadingActions={scope.index === 0}
			showNext={scope.index === scope.count - 1}
			hasPrevious={scope.hasPrevious}
			hasNext={scope.hasNext}
			previousMonth={scope.previousMonth}
			nextMonth={scope.nextMonth}
			goToday={render.state.goToday}
		/>
	);
}

function renderPanel(render: RenderState, panel: Panel, index: number): VNode {
	const { uid, state, slots, view } = render;
	const headingId = `${uid}-${index}`;
	const scope: CalendarHeaderScope = {
		month: panel.month,
		title: formatMonthLabel(panel.month),
		index,
		count: state.months.value.length,
		hasPrevious: state.previous.value !== null,
		hasNext: state.next.value !== null,
		previousMonth: (): void => state.navigate(state.previous.value),
		nextMonth: (): void => state.navigate(state.next.value),
	};

	return (
		<div class='sy-calendar-panel' key={index}>
			{calendarHeading(render, scope, headingId)}
			<table
				class='sy-calendar-grid'
				role='grid'
				aria-labelledby={slots.header ? undefined : headingId}
				aria-label={slots.header ? scope.title : undefined}
				aria-multiselectable={render.rangeActive || undefined}
			>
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
					{panel.weeks.map((week, row) => (
						<tr key={row}>
							{week.map((cell, column) =>
								cell ? (
									<CalendarDayCell
										key={cell.date}
										cell={cell}
										view={view}
										tabIndex={!cell.outside && cell.date === state.focusDate.value ? 0 : -1}
										renderContent={slots['date-cell']}
										pick={state.pick}
										onMove={state.onKeydown}
										rememberFocus={state.onFocus}
										preview={state.preview}
									/>
								) : (
									<td key={column} role='gridcell' />
								),
							)}
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}

/**
 * 渲染支持独立展示和选择器嵌入的 Calendar
 */
const SyCalendar = defineComponent({
	name: 'SyCalendar',
	props: [
		'modelValue',
		'defaultValue',
		'month',
		'defaultMonth',
		'view',
		'monthsToShow',
		'rangeHighlight',
		'events',
		'weekStartsOn',
		'disabledDate',
		'today',
		'customStyle',
	],
	emits: ['update:modelValue', 'update:month', 'month-change', 'select', 'date-preview'],
	setup(props: CalendarProps, { emit, slots, expose }: CalendarContext): () => VNode {
		const { c } = useClassnames('calendar');
		const uid = useId();
		const state = useCalendar(props, emit);
		const exposed: CalendarExpose = { focus: state.focusCurrent };
		expose(exposed);

		return (): VNode => {
			const view = props.view ?? 'month';
			const render = {
				uid,
				state,
				slots,
				view,
				rangeActive: view === 'picker' && Boolean(props.rangeHighlight),
			};
			return (
				<section
					ref={state.root}
					class={[c(), c(view)]}
					style={props.customStyle}
					onMouseleave={(): void => state.preview(null)}
				>
					<div class='sy-calendar-panels'>
						{state.panels.value.map((panel, index) => renderPanel(render, panel, index))}
					</div>
				</section>
			);
		};
	},
});

export default SyCalendar;
