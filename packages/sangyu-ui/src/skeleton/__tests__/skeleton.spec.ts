import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { createApp } from 'vue'

import { darkTheme, lightTheme, SySkeleton, SySkeletonLine, SySkeletonShape, themeToVariables } from 'sangyu-ui'

const ROW_SELECTOR = '.sy-skeleton-line__row'

enableAutoUnmount(afterEach)

describe('SySkeleton', (): void => {
    it('默认只显示加载占位，切换后显示正文并更新忙碌状态', async (): Promise<void> => {
        const wrapper = mount(SySkeleton, {
            slots: { default: '<div>加载占位</div>', content: '<p>资料已加载</p>' },
        })

        expect(wrapper.text()).toBe('加载占位')
        expect(wrapper.attributes('aria-busy')).toBe('true')
        expect(wrapper.classes()).not.toContain('sy-skeleton--animated')

        await wrapper.setProps({ loading: false })

        expect(wrapper.text()).toBe('资料已加载')
        expect(wrapper.attributes('aria-busy')).toBe('false')

        await wrapper.setProps({ loading: true })

        expect(wrapper.text()).toBe('加载占位')
        expect(wrapper.attributes('aria-busy')).toBe('true')
    })

    it('仅在加载中且开启 animation 时启用动效样式', async (): Promise<void> => {
        const wrapper = mount(SySkeleton, { props: { animation: true } })

        expect(wrapper.classes()).toContain('sy-skeleton--animated')

        await wrapper.setProps({ loading: false })

        expect(wrapper.classes()).not.toContain('sy-skeleton--animated')

        await wrapper.setProps({ loading: true, animation: false })

        expect(wrapper.classes()).not.toContain('sy-skeleton--animated')
    })

    it('安装主组件时注册三个公开组件', (): void => {
        const app = createApp({}).use(SySkeleton)

        expect(app.component('SySkeleton')).toBe(SySkeleton)
        expect(app.component('SySkeletonLine')).toBe(SySkeletonLine)
        expect(app.component('SySkeletonShape')).toBe(SySkeletonShape)
    })
})

describe('SySkeletonLine', (): void => {
    it('默认渲染一行装饰性占位并使用样式默认尺寸', (): void => {
        const wrapper = mount(SySkeletonLine)
        const rows = wrapper.findAll<HTMLDivElement>(ROW_SELECTOR)

        expect(rows).toHaveLength(1)
        expect(rows[0].element.style.width).toBe('')
        expect(rows[0].element.style.height).toBe('')
        expect(wrapper.get<HTMLDivElement>('.sy-skeleton-line').element.style.rowGap).toBe('')
        expect(wrapper.attributes('aria-hidden')).toBe('true')
    })

    it('随 Props 更新行数、混合单位宽度、行高和行距', async (): Promise<void> => {
        const wrapper = mount(SySkeletonLine)

        await wrapper.setProps({
            rows: 3,
            widths: [96, '60%'],
            lineHeight: 12,
            lineSpacing: 6,
        })

        const rows = wrapper.findAll<HTMLDivElement>(ROW_SELECTOR)
        expect(rows.map((row): string => row.element.style.width)).toEqual(['96px', '60%', ''])
        expect(rows.map((row): string => row.element.style.height)).toEqual(['12px', '12px', '12px'])
        expect(wrapper.get<HTMLDivElement>('.sy-skeleton-line').element.style.rowGap).toBe('6px')

        await wrapper.setProps({ rows: 1, widths: ['40%'] })

        expect(wrapper.findAll(ROW_SELECTOR)).toHaveLength(1)
        expect(wrapper.get<HTMLDivElement>(ROW_SELECTOR).element.style.width).toBe('40%')
    })

    it('保留有效的零值并清除无效尺寸的内联覆盖', async (): Promise<void> => {
        const wrapper = mount(SySkeletonLine, { props: { widths: [0], lineHeight: 0, lineSpacing: 0 } })
        const row = wrapper.get<HTMLDivElement>(ROW_SELECTOR)
        const line = wrapper.get<HTMLDivElement>('.sy-skeleton-line')

        expect(row.element.style.width).toBe('0px')
        expect(row.element.style.height).toBe('0px')
        expect(line.element.style.rowGap).toBe('0px')

        await wrapper.setProps({ widths: [-1], lineHeight: Infinity, lineSpacing: -1 })

        expect(row.element.style.width).toBe('')
        expect(row.element.style.height).toBe('')
        expect(line.element.style.rowGap).toBe('')
    })

    it.each([0, -1, 1.5])('rows 为 %s 时没有占位行', (rows): void => {
        const wrapper = mount(SySkeletonLine, { props: { rows } })

        expect(wrapper.find(ROW_SELECTOR).exists()).toBe(false)
    })
})

describe('SySkeletonShape', (): void => {
    it('默认显示中号方形占位，并根据 Props 切换形状和尺寸', async (): Promise<void> => {
        const wrapper = mount(SySkeletonShape)

        expect(wrapper.classes()).toContain('sy-skeleton-shape--square')
        expect(wrapper.classes()).toContain('sy-skeleton-shape--medium')
        expect(wrapper.attributes('aria-hidden')).toBe('true')

        await wrapper.setProps({ shape: 'circle', size: 'small' })

        expect(wrapper.classes()).toContain('sy-skeleton-shape--circle')
        expect(wrapper.classes()).toContain('sy-skeleton-shape--small')
        expect(wrapper.classes()).not.toContain('sy-skeleton-shape--square')

        await wrapper.setProps({ size: 'large' })

        expect(wrapper.classes()).toContain('sy-skeleton-shape--large')
        expect(wrapper.classes()).not.toContain('sy-skeleton-shape--small')
    })
})

describe('Skeleton 主题', (): void => {
    it('在亮色和暗色主题中生成占位色与尺寸变量', (): void => {
        const light = themeToVariables(lightTheme)
        const dark = themeToVariables(darkTheme)
        const expected = {
            '--sy-skeleton-fill': 'var(--sy-color-divider)',
            '--sy-skeleton-line-height': '20px',
            '--sy-skeleton-line-spacing': '15px',
            '--sy-skeleton-shape-size-medium': 'var(--sy-control-height-md)',
        }

        expect(light).toMatchObject(expected)
        expect(dark).toMatchObject(expected)
        expect(light['--sy-color-divider']).not.toBe(dark['--sy-color-divider'])
    })
})
