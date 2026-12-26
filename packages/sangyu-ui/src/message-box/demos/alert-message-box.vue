<script setup lang="ts">
import { shallowRef } from 'vue'

import { SyButton, useMessageBox } from 'sangyu-ui'

const { messageBox, MessageBoxHolder } = useMessageBox()
const status = shallowRef('')

async function showAlert(): Promise<void> {
    const result = await messageBox.alert({
        title: '周报已保存',
        message: '你可以在草稿箱继续编辑周报。',
        confirmButtonText: '知道了',
    })

    if (result.action === 'confirm') {
        status.value = '已确认保存提示'
    }
}
</script>

<template>
    <SyButton @click="showAlert">打开提示框</SyButton>
    <p role="status">{{ status }}</p>

    <MessageBoxHolder />
</template>
