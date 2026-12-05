import { watch } from 'vue';
import { PERSISTENT_MESSAGE_DURATION } from '../constants';

/**
 * 随消息更新、暂停和卸载管理自动关闭计时器
 * @param duration 读取当前时长
 * @param revision 区分连续两次设置相同时长
 * @param paused 读取当前悬停与键盘交互状态
 * @param close 通知宿主关闭这条提示
 * @returns 计时器由当前组件作用域管理
 */
export function useMessageTimer(
	duration: () => number,
	revision: () => number,
	paused: () => boolean,
	close: () => void,
): void {
	watch(
		[duration, revision, paused],
		([delay, , stopped], _old, onCleanup): void => {
			if (stopped || delay === PERSISTENT_MESSAGE_DURATION) {
				return;
			}
			const timer = window.setTimeout(close, delay);
			// 更新与卸载都先清除旧计时器，避免旧任务关闭新内容
			onCleanup((): void => window.clearTimeout(timer));
		},
		{ immediate: true },
	);
}
