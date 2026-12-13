<script setup lang="ts">
import { ref } from 'vue';
import { SyButton, SyPopconfirm } from 'sangyu-ui';

const visible = ref(false);
</script>

<template>
	<div class="demo-controls">
		<SyButton type="border" @click="visible = true">打开气泡</SyButton>
		<SyButton type="border" @click="visible = false">关闭气泡</SyButton>
		<SyPopconfirm v-model:popup-visible="visible" content="确定提交本次修改吗？" ok-text="提交">
			<SyButton>提交修改</SyButton>
		</SyPopconfirm>
	</div>
	<p role="status">
		父组件的 visible =
		<code>{{ visible }}</code>
	</p>
</template>

<style scoped>
.demo-controls {
	display: flex;
	flex-wrap: wrap;
	gap: var(--sy-spacing-sm);
}
</style>
