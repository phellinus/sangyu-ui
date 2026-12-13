<script setup lang="ts">
import { defineComponent, h, onBeforeUnmount, type VNode } from 'vue'
import { createMessage, SyButton, ThemeProvider, useTheme } from 'sangyu-ui'

// 在 Provider 的子组件中读取主题，提示挂到 body 后仍能沿用局部设置
const ThemedTrigger = defineComponent({
    setup(): () => VNode {
        const theme = useTheme()
        const message = createMessage()
        onBeforeUnmount((): void => message.clear())

        function show(): void {
            message.info({
                theme,
                closable: true,
                icon: (): VNode => h('span', '✓'),
                content: (): VNode => h('span', ['已保存 ', h('strong', '周报.pdf')]),
            })
        }

        return (): VNode => h(SyButton, { onClick: show }, (): string => '显示自定义提示')
    },
})
</script>

<template>
    <ThemeProvider
        :tokens="{ components: { message: { radius: '16px', infoColor: { ref: 'semantic.color.success' } } } }"
    >
        <ThemedTrigger />
    </ThemeProvider>
</template>
