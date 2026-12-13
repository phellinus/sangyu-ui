<script setup lang="ts">
import { onBeforeUnmount } from 'vue'
import { createMessage, SyButton, SySpace, type MessagePosition } from 'sangyu-ui'

const message = createMessage()

function show(position: MessagePosition): void {
    message.info({ position, content: `当前显示位置为 ${position}` })
}

onBeforeUnmount((): void => message.clear())
</script>

<template>
    <SySpace wrap>
        <SyButton @click="show('top-left')">左上</SyButton>
        <SyButton @click="show('top')">顶部居中</SyButton>
        <SyButton @click="show('top-right')">右上</SyButton>
        <SyButton @click="show('bottom-left')">左下</SyButton>
        <SyButton @click="show('bottom')">底部居中</SyButton>
        <SyButton @click="show('bottom-right')">右下</SyButton>
    </SySpace>
</template>
