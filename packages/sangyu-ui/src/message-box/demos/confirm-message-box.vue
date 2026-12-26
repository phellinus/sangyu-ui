<script setup lang="ts">
import { shallowRef } from 'vue'

import { SyButton, useMessageBox, type MessageBoxResult } from 'sangyu-ui'

const RESULT_LABELS: Record<MessageBoxResult['action'], string> = {
    confirm: '已确认发布',
    cancel: '已选择返回编辑',
    close: '已关闭确认框',
}

const { messageBox, MessageBoxHolder } = useMessageBox()
const status = shallowRef('')

async function showConfirm(): Promise<void> {
    const result = await messageBox.confirm({
        title: '发布周报？',
        message: '发布后，团队成员即可查看这份周报。',
        confirmButtonText: '发布',
        cancelButtonText: '返回编辑',
    })

    status.value = RESULT_LABELS[result.action]
}
</script>

<template>
    <SyButton @click="showConfirm">打开确认框</SyButton>
    <p role="status">{{ status }}</p>

    <MessageBoxHolder />
</template>
