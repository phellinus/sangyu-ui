import { computed, shallowRef, watch, type ComputedRef } from 'vue';
import type { PopoverEmits, PopoverProps } from '../Popover.type';

interface PopoverVisibility {
	visible: ComputedRef<boolean>;
	request: (next: boolean) => void;
}

/**
 * 区分用户的显隐请求和组件的有效显隐值
 * @param props 当前组件属性
 * @param emit 通知父组件的事件函数
 * @returns 有效显隐值和请求入口
 */
export function usePopoverVisibility(props: Readonly<PopoverProps>, emit: PopoverEmits): PopoverVisibility {
	const local = shallowRef(props.defaultPopupVisible ?? false);
	const visible = computed((): boolean => !props.disabled && (props.popupVisible ?? local.value));

	function request(next: boolean): void {
		if (props.disabled || next === visible.value) {
			return;
		}
		if (props.popupVisible === undefined) {
			local.value = next;
		}
		emit('update:popupVisible', next);
	}

	watch(visible, (next): void => {
		emit('popupVisibleChange', next);
	});

	return { visible, request };
}
