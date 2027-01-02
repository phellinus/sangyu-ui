import { h, type VNode } from 'vue';

import { SyArrowLeft, SyArrowRight } from '@sangyu-ui/icons';

import { SyCalendar } from '../../calendar';
import type { CalendarDate, CalendarHeaderScope, CalendarMonth, CalendarRangeHighlight } from '../../calendar';
import { monthOf, normalizeMonth, offsetMonths } from '../../calendar/helpers';

import type { useDatePickerPanel } from '../composables';
import { FIRST_YEAR, LAST_YEAR, MONTHS_IN_YEAR, YEARS_PER_PAGE } from '../constants';

interface PanelProps {
	panel: ReturnType<typeof useDatePickerPanel>;
	range: boolean;
	today: CalendarDate;
	value: CalendarDate | null;
	choosingEnd: boolean;
	highlight?: CalendarRangeHighlight;
	isDisabled: (date: CalendarDate) => boolean;
	select: (date: CalendarDate) => void;
	preview: (date: CalendarDate | null) => void;
}

function monthKey(year: number, month: number): CalendarMonth {
	return String(year).padStart(4, '0') + '-' + String(month).padStart(2, '0');
}

function navigation(label: string, direction: -1 | 1, enabled: boolean, action: () => void): VNode {
	return (
		<button class='sy-date-picker__nav' type='button' aria-label={label} disabled={!enabled} onClick={action}>
			{direction < 0 ? <SyArrowLeft aria-hidden='true' /> : <SyArrowRight aria-hidden='true' />}
		</button>
	);
}

function header(props: PanelProps, scope: CalendarHeaderScope): VNode {
	const { panel, range } = props;
	const [year, month] = scope.month.split('-').map(Number);
	return (
		<div class='sy-date-picker__heading'>
			{scope.index === 0 && navigation('上一个月', -1, scope.hasPrevious, scope.previousMonth)}
			<div class='sy-date-picker__month-label' aria-live='polite'>
				{range ? (
					<strong>{scope.title}</strong>
				) : (
					<>
						<button type='button' aria-label='选择年份' onClick={(): void => panel.changeView('year')}>
							{year} 年
						</button>
						<button type='button' aria-label='选择月份' onClick={(): void => panel.changeView('month')}>
							{month} 月
						</button>
					</>
				)}
			</div>
			{scope.index === scope.count - 1 && navigation('下一个月', 1, scope.hasNext, scope.nextMonth)}
		</div>
	);
}

function jumpMonth(current: CalendarMonth, delta: -1 | 1, byMonth: boolean): CalendarMonth | undefined {
	if (byMonth) {
		const target = offsetMonths(current + '-01', delta * MONTHS_IN_YEAR);
		return target ? monthOf(target) : undefined;
	}

	const [year, month] = current.split('-').map(Number);
	const group = Math.floor(year / YEARS_PER_PAGE) * YEARS_PER_PAGE + delta * YEARS_PER_PAGE;
	if (group > LAST_YEAR || group + YEARS_PER_PAGE - 1 < FIRST_YEAR) {
		return undefined;
	}
	return normalizeMonth(monthKey(Math.max(FIRST_YEAR, group), month));
}

function jumpList(panel: PanelProps['panel']): VNode {
	const current = panel.jumpCursor.value;
	const byMonth = panel.view.value === 'month';
	const [year, month] = current.split('-').map(Number);
	const group = Math.floor(year / YEARS_PER_PAGE) * YEARS_PER_PAGE;
	const choices = byMonth
		? Array.from({ length: MONTHS_IN_YEAR }, (_, index) => index + 1)
		: Array.from({ length: YEARS_PER_PAGE }, (_, index) => group + index).filter(
				(item) => item >= FIRST_YEAR && item <= LAST_YEAR,
			);
	const previous = jumpMonth(current, -1, byMonth);
	const next = jumpMonth(current, 1, byMonth);
	const label = byMonth ? `${year} 年` : `${choices[0]} – ${choices[choices.length - 1]}`;

	function navigate(target?: CalendarMonth): void {
		if (target) {
			panel.jumpCursor.value = target;
		}
	}

	function choose(choice: number): void {
		if (byMonth) {
			panel.chooseMonth(monthKey(year, choice));
		} else {
			panel.jumpCursor.value = monthKey(choice, month);
			panel.changeView('month');
		}
	}

	return (
		<div class='sy-date-picker__jump-shell'>
			<div class='sy-date-picker__heading'>
				{navigation(byMonth ? '上一年' : '上一组年份', -1, Boolean(previous), (): void => navigate(previous))}
				<strong class='sy-date-picker__month-label' aria-live='polite'>
					{label}
				</strong>
				{navigation(byMonth ? '下一年' : '下一组年份', 1, Boolean(next), (): void => navigate(next))}
			</div>
			<div class='sy-date-picker__jump'>
				{choices.map((choice) => {
					const selected = choice === (byMonth ? month : year);
					return (
						<button
							key={choice}
							type='button'
							aria-pressed={selected}
							data-jump-active={selected ? '' : undefined}
							onClick={(): void => choose(choice)}
						>
							{byMonth ? `${choice} 月` : choice}
						</button>
					);
				})}
			</div>
			<div class='sy-date-picker__footer'>
				<button type='button' onClick={(): void => panel.changeView('day')}>
					返回日历
				</button>
			</div>
		</div>
	);
}

function renderCalendar(props: PanelProps): VNode {
	const { panel } = props;
	return h(
		SyCalendar,
		{
			ref: panel.calendar,
			view: 'picker',
			monthsToShow: panel.monthsToShow.value,
			month: panel.month.value,
			modelValue: props.value,
			rangeHighlight: props.highlight,
			today: props.today,
			disabledDate: props.isDisabled,
			'onUpdate:month': (month: CalendarMonth): void => {
				panel.month.value = month;
			},
			onSelect: props.select,
			onDatePreview: props.preview,
		},
		{
			header: (scope: CalendarHeaderScope): VNode => header(props, scope),
		},
	);
}

/**
 * 为 SyCalendar 提供 DatePicker 的头部、跳转与底部操作
 * @param props 日期选择器面板的状态和事件
 * @returns 弹层中显示的日期或年月选择视图
 */
export function DatePickerPanel(props: PanelProps): VNode {
	if (props.panel.view.value !== 'day') {
		return jumpList(props.panel);
	}
	return (
		<>
			{renderCalendar(props)}
			<div class='sy-date-picker__footer'>
				{props.range ? (
					<span role='status'>{props.choosingEnd ? '请选择结束日期' : '请选择开始日期'}</span>
				) : (
					<button
						type='button'
						disabled={props.isDisabled(props.today)}
						onClick={(): void => props.select(props.today)}
					>
						今天
					</button>
				)}
			</div>
		</>
	);
}
