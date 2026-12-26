<script setup lang="ts">
import { shallowRef } from 'vue'

import { SyButton, useMessageBox } from 'sangyu-ui'

const MIN_NAME_LENGTH = 2
const TAKEN_NAME = '月报'
const SAVE_DELAY_MS = 500

const { messageBox, MessageBoxHolder } = useMessageBox()
const name = shallowRef('周报草稿')

async function showPrompt(): Promise<void> {
    const result = await messageBox.prompt({
        title: '重命名周报',
        message: '名称至少需要两个字符，「月报」已被使用。',
        confirmButtonText: '保存',
        inputLabel: '周报名称',
        inputValue: name.value,
        inputPlaceholder: '输入新名称',
        inputPattern: /\S/,
        inputErrorMessage: '请输入周报名称',
        inputValidator: (value): boolean | string => {
            if (value.trim().length < MIN_NAME_LENGTH) {
                return '名称至少需要两个字符'
            }

            return true
        },
        async beforeConfirm(value): Promise<string | undefined> {
            // 用固定延时模拟服务端重名检查，方便观察提交中的状态
            await new Promise<void>((resolve): void => {
                setTimeout(resolve, SAVE_DELAY_MS)
            })

            if (value.trim() === TAKEN_NAME) {
                return '名称已被使用，请换一个'
            }

            return undefined
        },
    })

    if (result.action === 'confirm') {
        name.value = result.value.trim()
    }
}
</script>

<template>
    <SyButton @click="showPrompt">修改周报名称</SyButton>
    <p role="status">当前名称：{{ name }}</p>

    <MessageBoxHolder />
</template>
