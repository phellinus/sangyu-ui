/* eslint prettier/prettier: ["error", { "semi": false, "useTabs": false }] */
import { enableAutoUnmount, mount } from '@vue/test-utils'
import { h, nextTick, ref, type VNode } from 'vue'
import { afterEach, expect, it } from 'vitest'

import { SyForm, SyFormItem } from '../../form'
import { ThemeProvider } from '../../theme/ThemeProvider'

import { SyTextarea } from '../index'

enableAutoUnmount(afterEach)

it('使用原生多行控件和默认配置', (): void => {
    const wrapper = mount(SyTextarea)
    const textarea = wrapper.get('textarea')

    expect(textarea.element.value).toBe('')
    expect(textarea.element.rows).toBe(3)
    expect(textarea.element.style.resize).toBe('vertical')
    expect(wrapper.text()).toBe('')
    expect(textarea.attributes('aria-describedby')).toBeUndefined()
})

it('同步多行输入和父层回填，并更新计数', async (): Promise<void> => {
    const value = ref('初始值')
    const wrapper = mount({
        setup(): () => VNode {
            return (): VNode =>
                h(SyTextarea, {
                    modelValue: value.value,
                    showCount: true,
                    'onUpdate:modelValue': (text: string): void => {
                        value.value = text
                    },
                })
        },
    })
    const textarea = wrapper.get('textarea')

    await textarea.setValue('甲\n乙')

    expect(value.value).toBe('甲\n乙')
    expect(wrapper.text()).toBe('3')

    value.value = '父层回填'
    await nextTick()

    expect(textarea.element.value).toBe('父层回填')
    expect(wrapper.text()).toBe('4')
})

it('父层拒绝更新时恢复受控值', async (): Promise<void> => {
    const wrapper = mount(SyTextarea, { props: { modelValue: '原始值', showCount: true } })
    const textarea = wrapper.get('textarea')

    await textarea.setValue('用户输入')

    expect(wrapper.emitted('update:modelValue')).toEqual([['用户输入']])
    expect(textarea.element.value).toBe('原始值')
    expect(wrapper.text()).toBe('3')
})

it('中文输入法组字时保留旧模型，上屏时只提交最终文本', async (): Promise<void> => {
    const wrapper = mount(SyTextarea, { props: { showCount: true } })
    const textarea = wrapper.get('textarea')

    // setValue 会顺带触发 change，而 Vue 会用它结束尚未结束的组字
    await textarea.trigger('compositionstart')
    textarea.element.value = 'pin'
    await textarea.trigger('input')

    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    expect(wrapper.text()).toBe('0')

    textarea.element.value = '拼'
    await textarea.trigger('compositionend')

    expect(wrapper.emitted('update:modelValue')).toEqual([['拼']])
})

it('用原生换行和 UTF-16 码元计数，保留零长度上限与父层回填', (): void => {
    const wrapper = mount(SyTextarea, {
        props: { modelValue: '甲\r\n😀', maxlength: 0, showCount: true },
    })
    const textarea = wrapper.get('textarea')
    const count = wrapper.get('.sy-textarea__count')

    expect(textarea.element.value).toBe('甲\n😀')
    expect(textarea.element.maxLength).toBe(0)
    expect(count.text()).toBe('4 / 0')
    expect(textarea.attributes('aria-describedby')).toBe(count.attributes('id'))
})

it('把表单属性和动态无障碍属性透传给原生控件', async (): Promise<void> => {
    const label = ref('反馈内容')
    const wrapper = mount({
        setup(): () => VNode {
            return (): VNode =>
                h('form', [
                    h(SyTextarea, {
                        id: 'feedback',
                        name: 'feedback',
                        modelValue: '现有反馈',
                        placeholder: '请输入反馈',
                        rows: 4,
                        minlength: 2,
                        resize: 'none',
                        textareaAttrs: { spellcheck: false },
                        class: 'feedback-field',
                        style: { width: '300px' },
                        required: true,
                        'aria-label': label.value,
                    }),
                ])
        },
    })
    const field = wrapper.get('.feedback-field')
    const textarea = wrapper.get('textarea')

    expect(field.attributes('style')).toContain('width: 300px')
    expect(field.attributes('required')).toBeUndefined()
    expect(textarea.element.id).toBe('feedback')
    expect(textarea.element.name).toBe('feedback')
    expect(textarea.element.placeholder).toBe('请输入反馈')
    expect(textarea.element.rows).toBe(4)
    expect(textarea.element.minLength).toBe(2)
    expect(textarea.element.required).toBe(true)
    expect(textarea.element.style.resize).toBe('none')
    expect(textarea.attributes('spellcheck')).toBe('false')
    expect(textarea.attributes('aria-label')).toBe('反馈内容')
    expect(new FormData(wrapper.get('form').element).get('feedback')).toBe('现有反馈')

    label.value = '补充反馈'
    await nextTick()

    expect(textarea.attributes('aria-label')).toBe('补充反馈')
})

it.each(['disabled', 'readonly'] as const)('%s 状态拒绝模型更新', async (state): Promise<void> => {
    const wrapper = mount(SyTextarea, { props: { [state]: true, modelValue: '原始值' } })
    const textarea = wrapper.get('textarea')

    expect(textarea.attributes(state)).toBeDefined()

    // 合成事件绕过浏览器的编辑限制，验证组件自己的模型保护
    textarea.element.value = '尝试修改'
    textarea.element.dispatchEvent(new Event('input', { bubbles: true }))
    await nextTick()

    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
})

it('透传 SyForm 的禁用和错误状态，恢复后保留有效描述', async (): Promise<void> => {
    const hasError = ref(true)
    const wrapper = mount({
        setup(): () => VNode {
            return (): VNode =>
                h(SyForm, { model: { feedback: '' }, disabled: hasError.value }, () =>
                    h(
                        SyFormItem,
                        {
                            name: 'feedback',
                            validateStatus: hasError.value ? 'error' : undefined,
                            help: hasError.value ? '请提供问题描述' : undefined,
                        },
                        () =>
                            h(SyTextarea, {
                                'aria-describedby': 'external-help',
                                textareaAttrs: { 'aria-describedby': 'external-help extra-help' },
                                showCount: true,
                            }),
                    ),
                )
        },
    })
    const textarea = wrapper.get('textarea')
    const messageId = wrapper.get('.sy-form-item__message').attributes('id')
    const countId = wrapper.get('.sy-textarea__count').attributes('id')

    expect(textarea.element.disabled).toBe(true)
    expect(textarea.attributes('aria-invalid')).toBe('true')
    expect(textarea.attributes('aria-describedby')).toBe(`external-help extra-help ${messageId} ${countId}`)

    hasError.value = false
    await nextTick()

    expect(textarea.element.disabled).toBe(false)
    expect(textarea.attributes('aria-invalid')).toBeUndefined()
    expect(textarea.attributes('aria-describedby')).toBe(`external-help extra-help ${countId}`)
    expect(wrapper.find('.sy-form-item__message').exists()).toBe(false)
})

it('通过公开实例方法聚焦、选中文本和失焦', (): void => {
    const modelValue = '第一行\n第二行'
    const wrapper = mount(SyTextarea, { attachTo: document.body, props: { modelValue, readonly: true } })
    const textarea = wrapper.get('textarea').element

    wrapper.vm.focus()
    expect(document.activeElement).toBe(textarea)

    wrapper.vm.select()
    expect(textarea.selectionStart).toBe(0)
    expect(textarea.selectionEnd).toBe(modelValue.length)

    wrapper.vm.blur()
    expect(document.activeElement).toBe(document.body)
})

it('支持 ThemeProvider 在局部覆盖多行控件的 Token', (): void => {
    const wrapper = mount(ThemeProvider, {
        props: {
            mode: 'dark',
            tokens: { components: { textarea: { radius: '12px', paddingInline: '16px' } } },
        },
        slots: {
            default: (): VNode => h(SyTextarea),
        },
    })
    const scope = wrapper.get<HTMLElement>('[data-sy-theme="dark"]')

    expect(scope.element.style.getPropertyValue('--sy-textarea-radius')).toBe('12px')
    expect(scope.element.style.getPropertyValue('--sy-textarea-padding-inline')).toBe('16px')
    expect(scope.element.style.getPropertyValue('--sy-input-radius')).toBe('')
    expect(scope.find('textarea').exists()).toBe(true)
})
