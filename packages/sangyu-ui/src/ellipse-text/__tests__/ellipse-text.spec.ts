import { enableAutoUnmount, mount } from '@vue/test-utils'
import { h, nextTick } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { afterEach, expect, it, vi } from 'vitest'
import { SyEllipseText, ThemeProvider } from 'sangyu-ui'

const TEXT = '测试省略这是一段较长的文字测试成功了'
const CONTENT = '.sy-ellipse-text__content'
const TOOLTIP = '[role="tooltip"]'

enableAutoUnmount(afterEach)
afterEach((): void => {
    vi.restoreAllMocks()
})

function mockWidths(initialWidth: number): (nextWidth: number) => void {
    let width = initialWidth
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement): DOMRect {
        const size = this.classList.contains('sy-ellipse-text__track') ? width : (this.textContent?.length ?? 0)
        return new DOMRect(0, 0, size, 1)
    })
    return (nextWidth): void => {
        width = nextWidth
        window.dispatchEvent(new Event('resize'))
    }
}

it('服务端输出完整原文供首次渲染使用', async (): Promise<void> => {
    const html = await renderToString(h(SyEllipseText, { text: TEXT, suffixLength: 5 }))
    expect(html).toContain(TEXT)
    expect(html).not.toContain('tabindex=')
    expect(html).not.toContain('role="tooltip"')
})

it('仅在实际溢出时可聚焦，宽度恢复后关闭提示并显示全文', async (): Promise<void> => {
    vi.stubGlobal('ResizeObserver', undefined)
    const resize = mockWidths(12)
    try {
        const wrapper = mount(SyEllipseText, { props: { text: TEXT, suffixLength: 5 } })
        await nextTick()
        const trigger = wrapper.get(CONTENT)
        expect(trigger.get('[aria-hidden="true"]').text()).toBe('测试省略...测试成功了')
        expect(trigger.get('.sy-ellipse-text__sr').text()).toBe(TEXT)
        await trigger.trigger('focus')
        const popup = document.querySelector(TOOLTIP)
        expect(popup?.textContent).toBe(TEXT)
        expect(trigger.attributes('aria-describedby')).toBe(popup?.id)
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
        await nextTick()
        expect(document.querySelector(TOOLTIP)).toBeNull()
        await trigger.trigger('mouseenter')
        expect(document.querySelector(TOOLTIP)).not.toBeNull()
        resize(TEXT.length)
        await nextTick()
        expect(trigger.text()).toBe(TEXT)
        expect(trigger.attributes('tabindex')).toBeUndefined()
        expect(document.querySelector(TOOLTIP)).toBeNull()
    } finally {
        vi.unstubAllGlobals()
    }
})

it('复用触发位置的主题，并支持动态关闭全文提示', async (): Promise<void> => {
    mockWidths(9)
    const wrapper = mount(ThemeProvider, {
        props: { mode: 'dark' },
        slots: { default: () => h(SyEllipseText, { text: TEXT, maxWidth: 128 }) },
    })
    await nextTick()
    const trigger = wrapper.get(CONTENT)
    await trigger.trigger('mouseenter')
    const popup = document.querySelector(TOOLTIP)
    expect(popup?.getAttribute('data-sy-theme')).toBe('dark')
    expect(document.body.contains(popup)).toBe(true)
    expect(wrapper.element.contains(popup)).toBe(false)
    wrapper.unmount()
    expect(document.querySelector(TOOLTIP)).toBeNull()

    const text = mount(SyEllipseText, { props: { text: TEXT } })
    await nextTick()
    await text.get(CONTENT).trigger('mouseenter')
    expect(document.querySelector(TOOLTIP)).not.toBeNull()
    await text.setProps({ showTooltip: false })
    expect(document.querySelector(TOOLTIP)).toBeNull()
    expect(text.get(CONTENT).attributes('tabindex')).toBeUndefined()
    expect(text.get(CONTENT).get('[aria-hidden="true"]').text()).toBe('测试省略这是...')
})
