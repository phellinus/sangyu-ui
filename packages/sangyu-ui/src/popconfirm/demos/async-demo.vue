<script setup lang="ts">
import { ref } from 'vue';
import { SyButton, SyPopconfirm } from 'sangyu-ui';

const REQUEST_DELAY_MS = 600;
const reviewed = ref(false);
const failNext = ref(false);
const result = ref('等待发布');

async function beforePublish(): Promise<boolean> {
	if (!reviewed.value) {
		result.value = '请先勾选「已完成校对」';
		return false;
	}

	// 只让本次请求消费故障选项，同一面板内可以直接重试
	const shouldFail = failNext.value;
	failNext.value = false;
	await new Promise<void>((resolve): void => {
		window.setTimeout(resolve, REQUEST_DELAY_MS);
	});

	if (shouldFail) {
		throw new Error('模拟请求失败，请再次点击「发布」');
	}
	return true;
}

function showError(error: unknown): void {
	result.value = error instanceof Error ? error.message : '发布失败，请重试';
}
</script>

<template>
	<SyPopconfirm
		ok-text="发布"
		:on-before-ok="beforePublish"
		@ok="result = '发布成功'"
		@ok-error="showError"
		@cancel="result = '已取消发布'"
	>
		<SyButton>发布文章</SyButton>
		<template #content>
			<span>确定发布这篇文章吗？</span>
			<label class="demo-option">
				<input v-model="reviewed" type="checkbox" />
				已完成校对
			</label>
			<label class="demo-option">
				<input v-model="failNext" type="checkbox" />
				模拟下次请求失败
			</label>
		</template>
	</SyPopconfirm>
	<p role="status">{{ result }}</p>
</template>

<style scoped>
.demo-option {
	display: block;
}
</style>
