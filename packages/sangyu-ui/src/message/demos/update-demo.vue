<script setup lang="ts">
import { onBeforeUnmount, shallowRef } from 'vue'
import { createMessage, SyButton, SySpace } from 'sangyu-ui'

const message = createMessage()
const uploading = shallowRef(false)

function startUpload(): void {
    uploading.value = true
    message.loading({
        id: 'upload',
        position: 'top-right',
        content: '正在上传附件',
        duration: 0,
    })
}

function finishUpload(): void {
    uploading.value = false
    // 原提示为常驻，完成后显式设置时长才会开始倒计时
    message.success({
        id: 'upload',
        position: 'top-right',
        content: '附件已上传',
        duration: 3000,
    })
}

onBeforeUnmount((): void => message.clear())
</script>

<template>
    <SySpace wrap>
        <SyButton :disabled="uploading" @click="startUpload">开始上传</SyButton>
        <SyButton :disabled="!uploading" @click="finishUpload">完成上传</SyButton>
    </SySpace>
</template>
