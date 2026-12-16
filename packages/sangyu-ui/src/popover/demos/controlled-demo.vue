<script setup lang="ts">
import { shallowRef } from 'vue';
import { SyButton, SyPopover, SySpace } from 'sangyu-ui';

const visible = shallowRef(false);
</script>

<template>
	<SySpace wrap>
		<SyButton @click="visible = true">打开卡片</SyButton>
		<SyPopover v-model:popup-visible="visible" trigger="click" title="发布状态">
			<SyButton>切换卡片</SyButton>
			<template #content>
				<p>当前内容仍为草稿。</p>
				<SyButton @click="visible = false">知道了</SyButton>
			</template>
		</SyPopover>
	</SySpace>
	<p role="status">当前显隐状态为{{ visible ? '打开' : '关闭' }}。</p>
</template>
