<script setup lang="ts">
import { defineComponent, h, shallowRef, type VNode } from 'vue'

import { SyButton, useMessageBox, type MessageBoxResult } from 'sangyu-ui'

const NotificationDetails = defineComponent({
    name: 'NotificationDetails',
    render(): VNode {
        return h('div', [h('strong', '通知范围'), h('ul', [h('li', '评论和回复'), h('li', '任务状态更新')])])
    },
})

const RESULT_LABELS: Record<MessageBoxResult['action'], string> = {
    confirm: '已开启通知',
    cancel: '已选择暂不开启',
    close: '已点击遮罩关闭',
}

const { messageBox, MessageBoxHolder } = useMessageBox()
const status = shallowRef('')

async function showCustom(): Promise<void> {
    const result = await messageBox.confirm({
        title: '开启项目通知？',
        message: NotificationDetails,
        confirmButtonText: '开启通知',
        cancelButtonText: '暂不开启',
        showWarningIcon: false,
        showClose: false,
        closeOnClickModal: true,
        closeOnPressEscape: false,
        style: { '--sy-message-box-width': '20rem', '--sy-message-box-gap': '10px' },
    })

    status.value = RESULT_LABELS[result.action]
}
</script>

<template>
    <SyButton @click="showCustom">打开自定义弹窗</SyButton>
    <p role="status">{{ status }}</p>

    <MessageBoxHolder />
</template>
