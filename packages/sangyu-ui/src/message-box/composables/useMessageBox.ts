import { defineComponent, h, onBeforeUnmount, onScopeDispose, type Component, type VNode } from 'vue';

import SyMessageBox from '../SyMessageBox.vue';
import { createMessageBoxQueue } from '../helpers/createMessageBoxQueue';
import type { MessageBoxApi, MessageBoxResult } from '../MessageBox.type';

/**
 * 为同一业务区域提供调用方法和弹窗挂载点
 */
export interface MessageBoxContext {
	/** 发起提示框、确认框及输入框请求 */
	messageBox: MessageBoxApi;
	/** 在需要继承主题的位置挂载一次 */
	MessageBoxHolder: Component;
}

/**
 * 在组件 setup 中创建一组可等待的消息弹窗
 * @returns 调用方法和应挂载在业务表单外的 Vue 宿主
 */
export function useMessageBox(): MessageBoxContext {
	const queue = createMessageBoxQueue();
	onScopeDispose(queue.dispose);

	const MessageBoxHolder = defineComponent({
		name: 'SyMessageBoxHolder',
		setup(): () => VNode | null {
			onBeforeUnmount(queue.clear);

			return (): VNode | null => {
				const request = queue.active.value;
				if (!request) {
					return null;
				}

				// 每条请求获得独立的校验状态和 Modal 焦点生命周期
				return h(SyMessageBox, {
					key: request.id,
					request,
					onFinish: (action: MessageBoxResult['action'], value: string): void => {
						queue.finish(request, action, value);
					},
				});
			};
		},
	});

	return { messageBox: queue.api, MessageBoxHolder };
}
