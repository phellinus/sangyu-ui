import { enableAutoUnmount, mount } from '@vue/test-utils';
import { createApp, h, nextTick, ref, type VNode } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { afterEach, expect, it } from 'vitest';
import { SyModal, ThemeProvider, type ThemeMode } from 'sangyu-ui';

enableAutoUnmount(afterEach);

function element(selector: string): HTMLElement {
	const found = document.querySelector<HTMLElement>(selector);
	if (!found) {
		throw new Error(`缺少测试元素 ${selector}`);
	}
	return found;
}

function press(key: string, shiftKey = false): void {
	document.dispatchEvent(
		new KeyboardEvent('keydown', {
			key,
			shiftKey,
			bubbles: true,
			cancelable: true,
		}),
	);
}

async function waitForFocus(): Promise<void> {
	// 先等待 Teleport 挂载面板，再等待焦点管理器将焦点移入面板
	await nextTick();
	await nextTick();
}

afterEach((): void => {
	document.body.replaceChildren();
});

it('确认只发出意图，取消请求父级关闭', async (): Promise<void> => {
	const wrapper = mount(SyModal, { props: { visible: true, title: '发布' } });
	await nextTick();
	element('.sy-modal__footer button:last-child').click();
	expect(wrapper.emitted('ok')).toHaveLength(1);
	expect(wrapper.emitted('update:visible')).toBeUndefined();
	element('.sy-modal__mask').click();
	expect(wrapper.emitted('cancel')).toHaveLength(1);
	expect(wrapper.emitted('update:visible')).toEqual([[false]]);
	expect(element('[role=dialog]').isConnected).toBe(true);
	await wrapper.setProps({ visible: false });
	expect(document.querySelector('[role=dialog]')).toBeNull();
});

it('忙碌时锁定所有内置操作，结束后允许重试', async (): Promise<void> => {
	const wrapper = mount(SyModal, { props: { visible: true, title: '编辑', confirmLoading: true } });
	await nextTick();
	document.querySelectorAll<HTMLElement>('.sy-modal button, .sy-modal__mask').forEach((node): void => node.click());
	press('Escape');
	expect(wrapper.emitted('cancel')).toBeUndefined();
	expect(wrapper.emitted('ok')).toBeUndefined();
	await wrapper.setProps({ confirmLoading: false });
	element('.sy-modal__footer button:last-child').click();
	expect(wrapper.emitted('ok')).toHaveLength(1);
});

it('遮罩和 Escape 可独立配置，面板点击不触发取消', async (): Promise<void> => {
	const wrapper = mount(SyModal, { props: { visible: true, title: '设置', maskClosable: false } });
	await nextTick();
	element('.sy-modal__mask').click();
	element('.sy-modal__body').click();
	expect(wrapper.emitted('cancel')).toBeUndefined();
	press('Escape');
	expect(wrapper.emitted('cancel')).toHaveLength(1);
	await wrapper.setProps({ maskClosable: true, escToExit: false });
	press('Escape');
	expect(wrapper.emitted('cancel')).toHaveLength(1);
	element('.sy-modal__mask').click();
	expect(wrapper.emitted('cancel')).toHaveLength(2);
});

it('嵌套层独占 Escape 和焦点，最后一层关闭后恢复滚动', async (): Promise<void> => {
	const trigger = document.createElement('button');
	document.body.append(trigger);
	trigger.focus();
	const outer = mount(SyModal, { props: { visible: true, title: '外层' } });
	await waitForFocus();
	const opener = element('.sy-modal__close');
	opener.focus();
	const inner = mount(SyModal, { props: { visible: true, title: '内层' } });
	await waitForFocus();
	press('Escape');
	expect(inner.emitted('cancel')).toHaveLength(1);
	expect(outer.emitted('cancel')).toBeUndefined();
	await inner.setProps({ visible: false });
	expect(document.activeElement).toBe(opener);
	expect(document.body.style.overflow).toBe('hidden');
	outer.unmount();
	expect(document.body.style.overflow).toBe('');
	expect(document.activeElement).toBe(trigger);
});

it('Tab 与 Shift+Tab 可在头尾按钮间循环', async (): Promise<void> => {
	mount(SyModal, { props: { visible: true, title: '编辑' } });
	await waitForFocus();
	const first = element('.sy-modal__close');
	const last = element('.sy-modal__footer button:last-child');
	last.focus();
	press('Tab');
	expect(document.activeElement).toBe(first);
	press('Tab', true);
	expect(document.activeElement).toBe(last);
});

it('面板使用可见标题命名并可隐藏内置操作区', async (): Promise<void> => {
	mount(SyModal, { props: { visible: true, title: '阅读设置', footer: false, closable: false } });
	await nextTick();
	const id = element('[role=dialog]').getAttribute('aria-labelledby') ?? '';
	expect(document.getElementById(id)?.textContent).toBe('阅读设置');
	expect(document.querySelector('.sy-modal__footer, .sy-modal__close')).toBeNull();
});

it('移动到 body 后仍响应局部主题', async (): Promise<void> => {
	const mode = ref<ThemeMode>('light');
	mount(
		(): VNode => h(ThemeProvider, { mode: mode.value }, (): VNode => h(SyModal, { visible: true, title: '主题' })),
	);
	await nextTick();
	expect(element('.sy-modal').dataset.syTheme).toBe('light');
	mode.value = 'dark';
	await nextTick();
	expect(element('.sy-modal').dataset.syTheme).toBe('dark');
});

it('支持按需注册及服务端初始打开', async (): Promise<void> => {
	const app = createApp(SyModal, { visible: true, title: '服务端' });
	app.use(SyModal);
	expect(app.component('SyModal')).toBe(SyModal);
	expect(await renderToString(app)).not.toContain('role="dialog"');
});
