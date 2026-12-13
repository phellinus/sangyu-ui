<script setup lang="ts">
import { onBeforeUnmount, shallowRef } from 'vue'

import { createMessage, SyButton, SySpace, type MessageHandle } from 'sangyu-ui'

/**
 * 用独立服务演示单条关闭和按位置清理
 */
defineOptions({ name: 'MessageCloseDemo' })

const message = createMessage()
const current = shallowRef<MessageHandle>()

function openPair(): void {
    current.value = message.info({
        id: 'review',
        content: '附件等待确认，可手动关闭',
        duration: 0,
        closable: true,
        onClose: (): void => {
            current.value = undefined
        },
    })
    message.warning({
        id: 'reminder',
        position: 'bottom',
        content: '移入提示可暂停，移出后重新计时',
        duration: 5000,
        resetOnHover: true,
    })
}

function clearTop(): void {
    message.clear('top')
    // 批量清理保持静默，需要同步释放示例持有的单条句柄
    current.value = undefined
}

function clearAll(): void {
    message.clear()
    current.value = undefined
}

onBeforeUnmount(clearAll)
</script>

<template>
    <SySpace wrap>
        <SyButton @click="openPair">显示两条提示</SyButton>
        <SyButton :disabled="!current" @click="current?.close()">关闭单条</SyButton>
        <SyButton @click="clearTop">清空顶部</SyButton>
        <SyButton @click="clearAll">清空全部</SyButton>
    </SySpace>
</template>
