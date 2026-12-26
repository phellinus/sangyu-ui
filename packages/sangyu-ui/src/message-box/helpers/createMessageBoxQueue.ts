import { shallowReadonly, shallowRef, type ShallowRef } from 'vue';

import type { MessageBoxApi, MessageBoxPromptOptions, MessageBoxResult } from '../MessageBox.type';

type MessageBoxKind = 'alert' | 'confirm' | 'prompt';
type Action = MessageBoxResult['action'];
type Complete = (action: Action, value: string) => void;

/**
 * 保存一次弹窗请求及其结算回调
 */
export interface MessageBoxRequest {
	readonly id: number;
	readonly kind: MessageBoxKind;
	readonly options: MessageBoxPromptOptions;
	readonly complete: Complete;
}

interface MessageBoxQueue {
	active: Readonly<ShallowRef<MessageBoxRequest | undefined>>;
	api: MessageBoxApi;
	clear: () => void;
	dispose: () => void;
	finish: (request: MessageBoxRequest, action: Action, value: string) => void;
}

/**
 * 创建与一个宿主同生命周期的先进先出队列
 * @returns 当前请求、调用入口与清理方法
 */
export function createMessageBoxQueue(): MessageBoxQueue {
	const pending = shallowRef<MessageBoxRequest>();
	const waiting: MessageBoxRequest[] = [];
	let nextId = 0;
	let disposed = false;

	function enqueue(kind: MessageBoxKind, options: MessageBoxPromptOptions, complete: Complete): void {
		// 服务端和已销毁的实例没有可交互的宿主，调用需要立即结算
		if (disposed || typeof document === 'undefined') {
			complete('close', '');
			return;
		}

		const request = {
			id: ++nextId,
			kind,
			options: { ...options },
			complete,
		};
		if (pending.value) {
			waiting.push(request);
		} else {
			pending.value = request;
		}
	}

	function finish(request: MessageBoxRequest, action: Action, value: string): void {
		// 忽略重复触发和旧请求迟到的异步结果，避免误结算队列中的下一项
		if (pending.value !== request) {
			return;
		}

		pending.value = waiting.shift();
		request.complete(action, value);
	}

	function clear(): void {
		const current = pending.value;
		pending.value = undefined;
		current?.complete('close', '');
		for (const request of waiting.splice(0)) {
			request.complete('close', '');
		}
	}

	function openStandard(kind: 'alert' | 'confirm', options: MessageBoxPromptOptions): Promise<MessageBoxResult> {
		return new Promise((resolve): void => enqueue(kind, options, (action): void => resolve({ action })));
	}

	const api: MessageBoxApi = {
		alert: (options) => openStandard('alert', options),
		confirm: (options) => openStandard('confirm', options),
		prompt: (options) =>
			new Promise((resolve): void => {
				enqueue('prompt', options, (action, value): void => {
					resolve(action === 'confirm' ? { action, value } : { action });
				});
			}),
	};

	function dispose(): void {
		disposed = true;
		clear();
	}

	return {
		active: shallowReadonly(pending),
		api,
		clear,
		dispose,
		finish,
	};
}
