import { DEFAULT_MESSAGE_DURATION, DEFAULT_MESSAGE_POSITION, PERSISTENT_MESSAGE_DURATION } from '../constants';
import type { MessagePosition, MessageType } from '../constants';
import type { MessageConfig, MessageHandle, MessageRecord } from '../Message.type';

interface MessageQueue {
	add: (type: MessageType, config: MessageConfig) => MessageHandle;
	close: (key: number) => void;
	clear: (position?: MessagePosition) => void;
}

function normalizeDuration(value: number): number {
	if (!Number.isFinite(value) || value < PERSISTENT_MESSAGE_DURATION) {
		return DEFAULT_MESSAGE_DURATION;
	}
	return value;
}

/** 管理一个服务内的消息身份和更新顺序
 * @param publish 将当前快照交给视图
 * @returns 可添加、关闭和清空提示的队列
 */
export function createMessageQueue(publish: (items: readonly MessageRecord[]) => void): MessageQueue {
	let items: MessageRecord[] = [];
	let sequence = 0;

	function close(key: number): void {
		const current = items.find((item): boolean => item.key === key);
		if (!current) {
			return;
		}
		// 先提交移除，再让回调打开同名消息或再次关闭
		items = items.filter((item): boolean => item.key !== key);
		publish(items);
		current.onClose?.(current.id);
	}

	function clear(position?: MessagePosition): void {
		items = position ? items.filter((item): boolean => item.position !== position) : [];
		publish(items);
	}

	function add(type: MessageType, config: MessageConfig): MessageHandle {
		const position = config.position ?? DEFAULT_MESSAGE_POSITION;
		const previous = items.find((item): boolean => item.position === position && item.id === config.id);
		// 业务标识允许复用，关闭句柄绑定本次展示独有的 key
		const key = previous?.key ?? ++sequence;
		const duration = normalizeDuration(config.duration ?? previous?.duration ?? DEFAULT_MESSAGE_DURATION);
		const record: MessageRecord = {
			...previous,
			...config,
			key,
			id: config.id ?? key,
			type,
			position,
			duration,
			timerRevision: (previous?.timerRevision ?? 0) + Number(config.duration !== undefined),
		};

		if (previous) {
			items = items.map((item): MessageRecord => (item.key === key ? record : item));
		} else {
			items = [...items, record];
		}
		publish(items);
		return { close: (): void => close(key) };
	}

	return { add, close, clear };
}
