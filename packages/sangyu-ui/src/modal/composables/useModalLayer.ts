import { onBeforeUnmount, watch, type Ref } from 'vue';
import { useBodyScrollLock, useDrawerFocus, useDrawerStack } from '../../drawer/composables';

/**
 * 让对话框与项目抽屉共用键盘层级和滚动锁
 * @param panel 已挂载的面板
 * @param canEscape 当前是否允许 Escape
 * @param cancel 请求父组件取消
 * @returns 此副作用随面板挂载和组件卸载自动清理
 */
export function useModalLayer(panel: Ref<HTMLElement | undefined>, canEscape: () => boolean, cancel: () => void): void {
	// 卸载时须在共享栈移除此层之前判断是否归还焦点
	onBeforeUnmount(deactivate);
	const stack = useDrawerStack();
	const scroll = useBodyScrollLock();
	const focus = useDrawerFocus({
		panelRef: panel,
		keyboard: canEscape,
		trapFocus: (): boolean => true,
		autoFocus: (): boolean => stack.isTopmost(),
		restoreFocus: (): boolean => stack.isTopmost(),
		isTopmost: stack.isTopmost,
		onEscape: cancel,
	});

	function deactivate(): void {
		focus.deactivate();
		focus.restore();
		stack.deactivate();
		scroll.unlock();
	}

	// 面板真正进入 DOM 后才能获取焦点，初始打开也走同一条路径
	watch(
		panel,
		(element): void => {
			if (element) {
				stack.activate();
				scroll.lock();
				void focus.activate();
			} else {
				deactivate();
			}
		},
		{ flush: 'post' },
	);
}
