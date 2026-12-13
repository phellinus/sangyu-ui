import { enableAutoUnmount, mount, type DOMWrapper, type VueWrapper } from '@vue/test-utils'
import { h, nextTick, shallowRef, type VNode } from 'vue'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'

import { SyMessage } from 'sangyu-ui'

import BasicDemo from './basic-demo.vue'
import CloseDemo from './close-demo.vue'
import CustomDemo from './custom-demo.vue'
import PositionDemo from './position-demo.vue'
import UpdateDemo from './update-demo.vue'

enableAutoUnmount(afterEach)

beforeEach((): void => {
    vi.useFakeTimers()
})

afterEach((): void => {
    SyMessage.clear()
    vi.useRealTimers()
})

function buttonByName(wrapper: VueWrapper, name: string): DOMWrapper<HTMLButtonElement> {
    const button = wrapper.findAll('button').find((candidate): boolean => candidate.text() === name)
    if (!button) {
        throw new Error(`示例缺少按钮「${name}」`)
    }
    return button
}

function messageAt(position: string): HTMLElement | null {
    return document.querySelector<HTMLElement>(`.sy-message-stack[data-position="${position}"] .sy-message`)
}

it('基础示例的六个按钮分别显示对应的状态，错误消息使用警报语义', async (): Promise<void> => {
    const wrapper = mount(BasicDemo)
    const types = {
        普通: 'normal',
        信息: 'info',
        成功: 'success',
        警告: 'warning',
        错误: 'error',
        加载中: 'loading',
    }

    for (const [label, type] of Object.entries(types)) {
        await buttonByName(wrapper, label).trigger('click')
        const selector = `.sy-message[data-type="${type}"]`
        const contentRole = type === 'error' ? 'alert' : 'status'
        expect(document.querySelector(`${selector} [role="${contentRole}"]`)?.textContent).toBeTruthy()
    }
})

it('六个位置可分别打开消息，在同一个位置重复点击会堆叠', async (): Promise<void> => {
    const wrapper = mount(PositionDemo)
    const positions = {
        左上: 'top-left',
        顶部居中: 'top',
        右上: 'top-right',
        左下: 'bottom-left',
        底部居中: 'bottom',
        右下: 'bottom-right',
    }

    for (const [label, position] of Object.entries(positions)) {
        await buttonByName(wrapper, label).trigger('click')
        expect(messageAt(position)).not.toBeNull()
    }
    await buttonByName(wrapper, '右下').trigger('click')
    const bottomRight = document.querySelectorAll('[data-position="bottom-right"] .sy-message')
    expect(bottomRight).toHaveLength(2)
})

it('常驻的上传提示在成功时原位更新，然后自动关闭', async (): Promise<void> => {
    const wrapper = mount(UpdateDemo)
    expect(buttonByName(wrapper, '完成上传').element.disabled).toBe(true)
    await buttonByName(wrapper, '开始上传').trigger('click')
    const original = messageAt('top-right')
    expect(original?.dataset.type).toBe('loading')
    await vi.runAllTimersAsync()
    expect(original?.isConnected).toBe(true)

    await buttonByName(wrapper, '完成上传').trigger('click')
    expect(messageAt('top-right')).toBe(original)
    expect(original?.dataset.type).toBe('success')
    expect(original?.textContent).toContain('附件已上传')
    await vi.runAllTimersAsync()
    expect(messageAt('top-right')).toBeNull()
})

it('关闭示例支持单条、指定位置和全部清理', async (): Promise<void> => {
    const wrapper = mount(CloseDemo)
    await buttonByName(wrapper, '显示两条提示').trigger('click')
    expect(messageAt('top')?.querySelector('[aria-label="关闭提示"]')).not.toBeNull()
    expect(messageAt('bottom')).not.toBeNull()
    await buttonByName(wrapper, '关闭单条').trigger('click')
    expect(messageAt('top')).toBeNull()
    expect(messageAt('bottom')).not.toBeNull()

    await buttonByName(wrapper, '显示两条提示').trigger('click')
    await buttonByName(wrapper, '清空顶部').trigger('click')
    expect(messageAt('top')).toBeNull()
    expect(messageAt('bottom')).not.toBeNull()
    await buttonByName(wrapper, '清空全部').trigger('click')
    expect(document.querySelector('.sy-message-host')).toBeNull()
})

it('关闭示例的底部提示悬停时暂停，离开后自动关闭', async (): Promise<void> => {
    const wrapper = mount(CloseDemo)
    await buttonByName(wrapper, '显示两条提示').trigger('click')
    const message = messageAt('bottom')
    message?.dispatchEvent(new MouseEvent('mouseenter'))
    await nextTick()
    await vi.runAllTimersAsync()
    expect(message?.isConnected).toBe(true)
    message?.dispatchEvent(new MouseEvent('mouseleave'))
    await nextTick()
    await vi.runAllTimersAsync()
    expect(messageAt('bottom')).toBeNull()
    expect(messageAt('top')).not.toBeNull()
})

it('自定义提示在宿主中渲染文件名、图标与局部主题', async (): Promise<void> => {
    const wrapper = mount(CustomDemo)
    await buttonByName(wrapper, '显示自定义提示').trigger('click')
    const message = document.querySelector<HTMLElement>('.sy-message')
    expect(message?.querySelector('strong')?.textContent).toBe('周报.pdf')
    expect(message?.querySelector('.sy-message__icon')?.textContent).toBe('✓')
    expect(message?.style.getPropertyValue('--sy-message-radius')).toBe('16px')
})

it('离开上传示例只关闭示例持有的提示', async (): Promise<void> => {
    const visible = shallowRef(true)
    const page = mount((): VNode | null => (visible.value ? h(UpdateDemo) : null))
    SyMessage.info({ content: '页面外的常驻消息', position: 'bottom-left', duration: 0 })
    await buttonByName(page, '开始上传').trigger('click')
    expect(messageAt('top-right')).not.toBeNull()

    visible.value = false
    await nextTick()
    expect(messageAt('top-right')).toBeNull()
    expect(messageAt('bottom-left')?.textContent).toContain('页面外的常驻消息')
})
