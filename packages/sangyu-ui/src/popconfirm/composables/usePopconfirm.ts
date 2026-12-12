import { computed, onScopeDispose, ref, watch, type ComputedRef } from 'vue';
import type { PopconfirmEmits, PopconfirmProps } from '../Popconfirm.type';

interface PopconfirmState {
	visible: ComputedRef<boolean>;
	busy: ComputedRef<boolean>;
	requestVisible: (next: boolean) => void;
	confirm: () => Promise<void>;
	cancel: () => void;
}

/**
 * 管理受控显隐和每次打开期间的确认请求
 * @param props 组件属性
 * @param emit 通知父组件的事件函数
 * @returns 面板状态和操作方法
 */
export function usePopconfirm(props: Readonly<PopconfirmProps>, emit: PopconfirmEmits): PopconfirmState {
	const localVisible = ref(props.defaultPopupVisible ?? false);
	const visible = computed(() => props.popupVisible ?? localVisible.value);
	const attempt = ref<symbol>();
	const busy = computed(() => props.okLoading || attempt.value !== undefined);

	function requestVisible(next: boolean): void {
		if (next === visible.value) {
			return;
		}
		emit('update:popupVisible', next);
		if (props.popupVisible === undefined) {
			localVisible.value = next;
		}
	}

	function cancel(): void {
		if (props.onBeforeCancel?.() === false) {
			return;
		}
		attempt.value = undefined;
		emit('cancel');
		requestVisible(false);
	}
	async function confirm(): Promise<void> {
		if (busy.value || !visible.value) {
			return;
		}
		// 已关闭的气泡可能被再次打开，旧请求只能完成自己的那次确认
		const current = Symbol();
		attempt.value = current;
		try {
			const allowed = await props.onBeforeOk?.();
			if (attempt.value === current && allowed !== false) {
				emit('ok');
				requestVisible(false);
			}
		} catch (error) {
			if (attempt.value === current) {
				emit('okError', error);
			}
		} finally {
			if (attempt.value === current) {
				attempt.value = undefined;
			}
		}
	}
	watch(
		visible,
		(next): void => {
			if (!next) {
				attempt.value = undefined;
			}
			emit('popupVisibleChange', next);
		},
		{ flush: 'sync' },
	);
	onScopeDispose((): void => {
		attempt.value = undefined;
	});

	return {
		visible,
		busy,
		requestVisible,
		confirm,
		cancel,
	};
}
