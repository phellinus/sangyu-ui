import { onScopeDispose, shallowRef, type ShallowRef } from 'vue';

import { MESSAGE_BOX_LABELS } from '../constants';
import type { MessageBoxPromptOptions, MessageBoxResult } from '../MessageBox.type';

interface MessageBoxInteraction {
	value: ShallowRef<string>;
	pending: ShallowRef<boolean>;
	inputError: ShallowRef<string | undefined>;
	submitError: ShallowRef<string | undefined>;
	updateValue: (value: string) => void;
	confirm: () => Promise<void>;
	dismiss: (action: 'cancel' | 'close') => void;
}

function validateInput(options: MessageBoxPromptOptions, value: string): string | undefined {
	const fallback = options.inputErrorMessage || MESSAGE_BOX_LABELS.invalid;
	// 正则的 g 和 y 标志会改写 lastIndex，逐次复制可保持重试时的匹配结果一致
	if (options.inputPattern && !new RegExp(options.inputPattern).test(value)) {
		return fallback;
	}

	const result = options.inputValidator?.(value);
	if (typeof result === 'string') {
		return result || fallback;
	}

	return result === false ? fallback : undefined;
}

/**
 * 管理一次弹窗的输入校验、确认和错误重试
 * @param options 当前弹窗的配置
 * @param hasInput 当前弹窗是否带输入框
 * @param finish 将用户操作交给宿主队列结算
 * @returns 当前表单状态和交互方法
 */
export function useMessageBoxAction(
	options: MessageBoxPromptOptions,
	hasInput: boolean,
	finish: (action: MessageBoxResult['action'], value: string) => void,
): MessageBoxInteraction {
	const value = shallowRef(hasInput ? (options.inputValue ?? '') : '');
	const pending = shallowRef(false);
	const inputError = shallowRef<string>();
	const submitError = shallowRef<string>();
	let disposed = false;

	onScopeDispose((): void => {
		disposed = true;
	});

	function updateValue(nextValue: string): void {
		if (!pending.value) {
			value.value = nextValue;
			inputError.value = undefined;
			submitError.value = undefined;
		}
	}

	async function confirm(): Promise<void> {
		// 同步锁覆盖校验回调及渲染更新前的连续点击
		if (pending.value || disposed) {
			return;
		}

		pending.value = true;
		submitError.value = undefined;
		const submittedValue = value.value;
		try {
			inputError.value = hasInput ? validateInput(options, submittedValue) : undefined;
			if (inputError.value) {
				return;
			}

			if (options.beforeConfirm) {
				const result = await options.beforeConfirm(submittedValue);
				if (disposed) {
					return;
				}
				if (result === false || typeof result === 'string') {
					submitError.value = result || MESSAGE_BOX_LABELS.failed;
					return;
				}
			}

			finish('confirm', submittedValue);
		} catch {
			if (!disposed) {
				submitError.value = MESSAGE_BOX_LABELS.failed;
			}
		} finally {
			if (!disposed) {
				pending.value = false;
			}
		}
	}

	function dismiss(action: 'cancel' | 'close'): void {
		if (!pending.value && !disposed) {
			finish(action, value.value);
		}
	}

	return {
		value,
		pending,
		inputError,
		submitError,
		updateValue,
		confirm,
		dismiss,
	};
}
