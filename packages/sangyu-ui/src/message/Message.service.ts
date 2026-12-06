import { createVNode, render, type AppContext } from 'vue';
import SyMessageHost from './SyMessage.vue';
import { createMessageQueue } from './helpers/createMessageQueue';
import type { MessageType } from './constants';
import type { MessageConfig, MessageHandle, MessageRecord, MessageService } from './Message.type';

/**
 * 创建独立的全局提示服务并按需挂载容器
 * @param appContext 自定义消息内容可继承的应用上下文
 * @returns 六种提示方法与清空操作
 */
export function createMessage(appContext?: AppContext): MessageService {
	let host: HTMLDivElement | undefined;
	const queue = createMessageQueue(publish);

	function publish(items: readonly MessageRecord[]): void {
		if (!items.length) {
			if (host) {
				const previous = host;
				host = undefined;
				render(null, previous);
				previous.remove();
			}
			return;
		}
		if (!host) {
			host = document.createElement('div');
			host.className = 'sy-message-host';
			document.body.appendChild(host);
		}
		const vnode = createVNode(SyMessageHost, { items, onClose: queue.close });
		if (appContext) {
			vnode.appContext = appContext;
		}
		render(vnode, host);
	}

	function method(type: MessageType): (input: string | MessageConfig) => MessageHandle {
		return (input): MessageHandle => {
			// 服务端导入与调用都不创建 DOM 或跨请求保存消息
			if (typeof document === 'undefined') {
				return { close: (): void => undefined };
			}
			const config = typeof input === 'string' ? { content: input } : input;
			return queue.add(type, config);
		};
	}

	return {
		normal: method('normal'),
		info: method('info'),
		success: method('success'),
		warning: method('warning'),
		error: method('error'),
		loading: method('loading'),
		clear: queue.clear,
	};
}
