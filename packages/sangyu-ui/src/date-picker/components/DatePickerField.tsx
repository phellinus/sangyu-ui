import type { VNode } from 'vue';

import { SyArrowRight, SyCalendar, SyCloseSmall } from '@sangyu-ui/icons';

import type { DatePickerRange } from '../DatePicker.type';

interface FieldProps {
	id: string;
	dialogId: string;
	label: string;
	describedBy?: string;
	placeholders: DatePickerRange;
	text: DatePickerRange;
	range: boolean;
	disabled: boolean;
	editable: boolean;
	invalid: boolean;
	opened: boolean;
	leading: boolean;
	clear: boolean;
	choosingEnd: boolean;
	setText: (segment: 0 | 1, value: string) => void;
	onKey: (event: KeyboardEvent) => void;
	onOpen: () => void;
	onToggle: () => void;
	onClear: () => void;
}

function renderInput(props: FieldProps, segment: 0 | 1): VNode {
	const id = segment === 0 ? props.id : `${props.id}-end`;
	const label = props.range ? `${props.label} · ${segment === 0 ? '开始日期' : '结束日期'}` : props.label;
	return (
		<input
			id={id}
			class={['sy-date-picker__input', { 'is-end': segment === 1 && props.choosingEnd }]}
			type='text'
			autocomplete='off'
			value={props.text[segment]}
			placeholder={props.placeholders[segment]}
			disabled={props.disabled}
			readonly={!props.editable}
			aria-label={label}
			aria-describedby={props.describedBy}
			aria-invalid={props.invalid}
			aria-haspopup='dialog'
			aria-controls={props.opened ? props.dialogId : undefined}
			onClick={props.onOpen}
			onKeydown={props.onKey}
			onInput={(event: Event): void => {
				if (event.currentTarget instanceof HTMLInputElement) {
					props.setText(segment, event.currentTarget.value);
				}
			}}
		/>
	);
}

/**
 * 渲染日期输入、图标和独立操作按钮
 * @param props 输入状态和操作回调
 * @returns 日期输入框节点
 */
export function DatePickerField(props: FieldProps): VNode {
	return (
		<div class={['sy-date-picker__field', { 'is-open': props.opened, 'is-invalid': props.invalid }]}>
			{props.leading && <SyCalendar class='sy-date-picker__icon' aria-hidden='true' />}
			{renderInput(props, 0)}
			{props.range && <SyArrowRight class='sy-date-picker__icon' aria-hidden='true' />}
			{props.range && renderInput(props, 1)}
			{props.clear ? (
				<button class='sy-date-picker__action' type='button' aria-label='清空日期' onClick={props.onClear}>
					<SyCloseSmall class='sy-date-picker__icon' aria-hidden='true' />
				</button>
			) : (
				<button
					class='sy-date-picker__action'
					type='button'
					disabled={props.disabled}
					aria-label={props.opened ? '收起日历' : '展开日历'}
					aria-haspopup='dialog'
					aria-expanded={props.opened}
					aria-controls={props.opened ? props.dialogId : undefined}
					onClick={props.onToggle}
				>
					{props.leading ? (
						<span class='sy-date-picker__chevron' aria-hidden='true' />
					) : (
						<SyCalendar class='sy-date-picker__icon' aria-hidden='true' />
					)}
				</button>
			)}
		</div>
	);
}
