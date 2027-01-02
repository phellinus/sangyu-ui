import { autoUpdate, flip, offset, shift, size, useFloating } from '@floating-ui/vue';
import { computed, nextTick, ref, shallowRef, type ComputedRef, type CSSProperties, type Ref } from 'vue';

import type { CalendarDate, CalendarExpose, CalendarMonth } from '../../calendar';
import { localToday, monthOf, offsetMonths } from '../../calendar/helpers';

import { useTheme } from '../../theme/context';
import { DEFAULT_DATE_PICKER_DUAL_PANEL_WIDTH } from '../../theme/presets/components/date-picker';

import { POPUP_GAP, VIEWPORT_GUTTER } from '../constants';

/**
 * 定义弹层的日历与年月快捷选择页
 */
export type PanelView = 'day' | 'month' | 'year';

interface PositionState {
	anchor: Ref<HTMLElement | null>;
	popup: Ref<HTMLElement | null>;
	floatingStyles: Readonly<Ref<CSSProperties>>;
	ready: Readonly<Ref<boolean>>;
	monthsToShow: ComputedRef<1 | 2>;
}

interface PanelState extends PositionState {
	calendar: Ref<CalendarExpose | null>;
	month: Ref<CalendarMonth>;
	view: Ref<PanelView>;
	jumpCursor: Ref<CalendarMonth>;
	initialize: (date: CalendarDate, focus: boolean) => void;
	focusCalendar: () => void;
	changeView: (view: PanelView) => void;
	chooseMonth: (month: CalendarMonth) => void;
}

const DUAL_PANEL_WIDTH_VARIABLE = '--sy-date-picker-dual-panel-width';

function resolveDualPanelWidth(value?: string): number {
	const cssValue = value?.trim();
	if (!cssValue?.endsWith('px')) {
		return DEFAULT_DATE_PICKER_DUAL_PANEL_WIDTH;
	}

	const width = Number(cssValue.slice(0, -2));
	return Number.isFinite(width) && width > 0 ? width : DEFAULT_DATE_PICKER_DUAL_PANEL_WIDTH;
}

/**
 * 定位 DatePicker 弹层并按主题宽度计算显示月份数
 * @param range 当前是否选择日期范围
 * @param month 当前左侧可见月份
 * @returns 弹层引用、定位样式与显示月份数
 */
function positionPanel(range: ComputedRef<boolean>, month: Ref<CalendarMonth>): PositionState {
	const anchor = ref<HTMLElement | null>(null);
	const popup = ref<HTMLElement | null>(null);
	const available = ref(0);
	const theme = useTheme();
	const dualPanelWidth = computed(() => resolveDualPanelWidth(theme.variables.value[DUAL_PANEL_WIDTH_VARIABLE]));

	const { floatingStyles: placementStyles, isPositioned } = useFloating(anchor, popup, {
		strategy: 'fixed',
		placement: 'bottom-start',
		middleware: [
			offset(POPUP_GAP),
			flip({ padding: VIEWPORT_GUTTER }),
			shift({ padding: VIEWPORT_GUTTER }),
			size({
				padding: VIEWPORT_GUTTER,
				apply({ availableWidth, availableHeight, elements }): void {
					available.value = availableWidth;
					Object.assign(elements.floating.style, {
						maxWidth: `${Math.max(0, availableWidth)}px`,
						maxHeight: `${Math.max(0, availableHeight)}px`,
					});
				},
			}),
		],
		whileElementsMounted: autoUpdate,
	});

	const monthsToShow = computed<1 | 2>(() => {
		const hasNext = offsetMonths(month.value + '-01', 1) !== null;
		return range.value && hasNext && available.value >= dualPanelWidth.value ? 2 : 1;
	});

	const floatingStyles = computed<CSSProperties>(() => ({
		...placementStyles.value,
		// 弹层宽度和切换条件使用同一个经过校验的像素值
		'--_sy-date-picker-effective-dual-width': `${dualPanelWidth.value}px`,
	}));

	return {
		anchor,
		popup,
		floatingStyles,
		ready: isPositioned,
		monthsToShow,
	};
}

/**
 * 管理 DatePicker 弹层的位置与月份
 * @param range 当前是否为范围模式
 * @returns 弹层位置、受控月份和页签动作
 */
export function useDatePickerPanel(range: ComputedRef<boolean>): PanelState {
	const month = ref(monthOf(localToday()));
	const position = positionPanel(range, month);
	const calendar = shallowRef<CalendarExpose | null>(null);
	const view = ref<PanelView>('day');
	const jumpCursor = ref(month.value);

	function focusCalendar(): void {
		void nextTick((): void => {
			void calendar.value?.focus();
		});
	}

	function changeView(next: PanelView): void {
		if (view.value === 'day' && next !== 'day') {
			jumpCursor.value = month.value;
		}
		view.value = next;
		if (next === 'day') {
			focusCalendar();
		} else {
			void nextTick((): void => {
				position.popup.value?.querySelector<HTMLButtonElement>('[data-jump-active]')?.focus();
			});
		}
	}

	function initialize(date: CalendarDate, focus: boolean): void {
		month.value = monthOf(date);
		view.value = 'day';
		if (focus) {
			focusCalendar();
		}
	}

	function chooseMonth(value: CalendarMonth): void {
		month.value = value;
		changeView('day');
	}

	return {
		...position,
		calendar,
		month,
		view,
		jumpCursor,
		initialize,
		focusCalendar,
		changeView,
		chooseMonth,
	};
}
