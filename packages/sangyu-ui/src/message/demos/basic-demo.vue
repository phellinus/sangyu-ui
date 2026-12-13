<script setup lang="ts">
import { SyButton, SyMessage, SySpace } from 'sangyu-ui'
</script>

<template>
    <SySpace wrap>
        <SyButton @click="SyMessage.normal('已复制链接')">普通</SyButton>
        <SyButton @click="SyMessage.info('有一条新评论')">信息</SyButton>
        <SyButton @click="SyMessage.success('草稿已保存')">成功</SyButton>
        <SyButton @click="SyMessage.warning('附件即将过期')">警告</SyButton>
        <SyButton @click="SyMessage.error('保存失败，请重试')">错误</SyButton>
        <SyButton @click="SyMessage.loading('正在加载评论')">加载中</SyButton>
    </SySpace>
</template>
