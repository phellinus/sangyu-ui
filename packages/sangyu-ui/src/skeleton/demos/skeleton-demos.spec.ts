import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'

import { SySkeleton, SySkeletonLine, SySkeletonShape } from 'sangyu-ui'

import BasicDemo from './basic-demo.vue'
import LineDemo from './line-demo.vue'
import ShapeDemo from './shape-demo.vue'

enableAutoUnmount(afterEach)

describe('Skeleton 文档示例', (): void => {
    it('基础示例可通过复选框在占位和正文之间切换', async (): Promise<void> => {
        const wrapper = mount(BasicDemo)
        const skeleton = wrapper.getComponent(SySkeleton)
        const toggle = wrapper.get('input[type="checkbox"]')

        expect(skeleton.attributes('aria-busy')).toBe('true')
        expect(skeleton.findComponent(SySkeletonLine).exists()).toBe(true)
        expect(skeleton.findComponent(SySkeletonShape).exists()).toBe(true)

        await toggle.setValue(false)

        expect(skeleton.attributes('aria-busy')).toBe('false')
        expect(skeleton.text()).toBe('资料加载完成')
        expect(skeleton.findComponent(SySkeletonLine).exists()).toBe(false)

        await toggle.setValue(true)

        expect(skeleton.findComponent(SySkeletonLine).exists()).toBe(true)
    })

    it('线型示例会向组件传入完整的自定义尺寸', (): void => {
        const line = mount(LineDemo).getComponent(SySkeletonLine)

        expect(line.props()).toEqual({
            rows: 3,
            widths: ['100%', 160, '55%'],
            lineHeight: 14,
            lineSpacing: 10,
        })
        expect(line.findAll('.sy-skeleton-line__row')).toHaveLength(3)
    })

    it('图形示例为每个尺寸渲染方形和圆形', (): void => {
        const shapes = mount(ShapeDemo).findAllComponents(SySkeletonShape)

        expect(shapes.map((shape): string => `${shape.props('shape')}:${shape.props('size')}`)).toEqual([
            'square:small',
            'circle:small',
            'square:medium',
            'circle:medium',
            'square:large',
            'circle:large',
        ])
    })
})
