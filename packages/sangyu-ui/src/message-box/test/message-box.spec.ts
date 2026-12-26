import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils';
import { defineComponent, h, type VNode } from 'vue';
import { afterEach, expect, it, vi } from 'vitest';

import { useMessageBox, type MessageBoxApi } from 'sangyu-ui';

enableAutoUnmount(afterEach);

interface MountedMessageBox {
	messageBox: MessageBoxApi;
	unmount: () => void;
}

function mountMessageBox(): MountedMessageBox {
	let messageBox: MessageBoxApi | undefined;

	const wrapper = mount(
		defineComponent({
			setup(): () => VNode {
				const context = useMessageBox();
				messageBox = context.messageBox;
				return (): VNode => h(context.MessageBoxHolder);
			},
		}),
		{ attachTo: document.body },
	);

	if (!messageBox) {
		throw new Error('未取得 MessageBox API');
	}

	return { messageBox, unmount: (): void => wrapper.unmount() };
}

function getElement<T extends HTMLElement = HTMLElement>(selector: string): T {
	// 弹窗通过 Teleport 移到 body，需要在真实挂载位置查找
	const element = document.body.querySelector<T>(selector);
	if (!element) {
		throw new Error(`找不到测试元素 ${selector}`);
	}

	return element;
}

function pressEscape(): void {
	document.dispatchEvent(
		new KeyboardEvent('keydown', {
			key: 'Escape',
			bubbles: true,
			cancelable: true,
		}),
	);
}

afterEach((): void => {
	document.body.replaceChildren();
});

it('依次显示弹窗，并区分确认、取消和 Escape 关闭', async (): Promise<void> => {
	const { messageBox } = mountMessageBox();
	const first = messageBox.alert({ message: '第一条' });
	const second = messageBox.confirm({ message: '第二条' });
	const third = messageBox.confirm({ message: '第三条' });

	await flushPromises();
	pressEscape();
	expect(getElement('.sy-message-box__message').textContent).toBe('第一条');
	expect(document.querySelector('.sy-message-box .sy-modal__close')).toBeNull();
	getElement('.sy-message-box .sy-modal__footer button').click();
	await expect(first).resolves.toEqual({ action: 'confirm' });

	await flushPromises();
	expect(getElement('.sy-message-box__message').textContent).toBe('第二条');
	getElement('.sy-message-box__cancel').click();
	await expect(second).resolves.toEqual({ action: 'cancel' });

	await flushPromises();
	expect(getElement('.sy-message-box__message').textContent).toBe('第三条');
	pressEscape();
	await expect(third).resolves.toEqual({ action: 'close' });
	expect(document.querySelector('.sy-message-box')).toBeNull();
});

it('当且仅当启用遮罩关闭时，点击遮罩结束请求', async (): Promise<void> => {
	const { messageBox } = mountMessageBox();
	const closedByButton = messageBox.confirm({ message: '默认不允许遮罩关闭' });
	await flushPromises();

	getElement('.sy-modal__mask').click();
	await flushPromises();
	expect(getElement('.sy-message-box__message').textContent).toBe('默认不允许遮罩关闭');
	getElement('.sy-message-box .sy-modal__close').click();
	await expect(closedByButton).resolves.toEqual({ action: 'close' });

	const closedByMask = messageBox.confirm({ message: '允许遮罩关闭', closeOnClickModal: true });
	await flushPromises();
	getElement('.sy-modal__mask').click();
	await expect(closedByMask).resolves.toEqual({ action: 'close' });
});

it('输入校验失败时保留弹窗，异步确认失败后允许重试', async (): Promise<void> => {
	const { messageBox } = mountMessageBox();
	const beforeConfirm = vi
		.fn<(value: string) => Promise<string | undefined>>()
		.mockResolvedValueOnce('名称已存在')
		.mockResolvedValueOnce(undefined);

	const result = messageBox.prompt({
		message: '请输入项目名称',
		inputValue: 'x',
		inputPattern: /^\w{2,}$/g,
		inputErrorMessage: '请输入至少两个字符',
		beforeConfirm,
	});
	await flushPromises();

	const input = getElement<HTMLInputElement>('.sy-message-box input');
	const submit = getElement<HTMLButtonElement>('.sy-message-box button[type="submit"]');
	expect(document.activeElement).toBe(input);

	submit.click();
	await flushPromises();
	expect(getElement('.sy-message-box [role="alert"]').textContent).toBe('请输入至少两个字符');
	expect(input.getAttribute('aria-invalid')).toBe('true');
	expect(beforeConfirm).not.toHaveBeenCalled();

	input.value = 'sangyu';
	input.dispatchEvent(new Event('input', { bubbles: true }));
	submit.click();
	await flushPromises();
	expect(getElement('.sy-message-box [role="alert"]').textContent).toBe('名称已存在');
	expect(input.value).toBe('sangyu');

	// 重试原输入，确保带 g 标志的正则不会因 lastIndex 偶发校验失败
	submit.click();
	await expect(result).resolves.toEqual({ action: 'confirm', value: 'sangyu' });
	expect(beforeConfirm).toHaveBeenLastCalledWith('sangyu');
});

it('异步确认期间锁定操作，卸载后结束当前及排队请求', async (): Promise<void> => {
	const { messageBox, unmount } = mountMessageBox();
	let resolveConfirmation: (() => void) | undefined;
	const beforeConfirm = vi.fn(
		(): Promise<undefined> =>
			new Promise((resolve): void => {
				resolveConfirmation = (): void => resolve(undefined);
			}),
	);
	const current = messageBox.confirm({ message: '正在提交', beforeConfirm });
	const queued = messageBox.alert({ message: '排队中' });
	await flushPromises();

	const confirm = getElement<HTMLButtonElement>('.sy-message-box .sy-modal__footer button:last-child');
	confirm.click();
	confirm.click();
	await flushPromises();

	expect(beforeConfirm).toHaveBeenCalledTimes(1);
	expect(confirm.disabled).toBe(true);
	expect(getElement<HTMLButtonElement>('.sy-message-box__cancel').disabled).toBe(true);
	pressEscape();
	expect(getElement('.sy-message-box__message').textContent).toBe('正在提交');

	unmount();
	resolveConfirmation?.();
	await expect(current).resolves.toEqual({ action: 'close' });
	await expect(queued).resolves.toEqual({ action: 'close' });
	expect(document.querySelector('.sy-message-box')).toBeNull();
});
