<template>
	<div class="methods-demo">
		<div>
			<label :for="textareaId">待选文本</label>
			<SyTextarea :id="textareaId" ref="textarea" v-model="content" />
		</div>

		<SySpace wrap size="small">
			<SyButton type="border" size="small" @click="textarea?.focus()">聚焦</SyButton>
			<SyButton type="border" size="small" @mousedown.prevent @click="textarea?.blur()">失焦</SyButton>
			<SyButton type="border" size="small" @click="selectText">全选文本</SyButton>
		</SySpace>
	</div>
</template>

<script setup lang="ts">
import { ref, useId, useTemplateRef } from 'vue';

import { SyButton, SySpace, SyTextarea } from 'sangyu-ui';
import type { SyTextareaInstance } from 'sangyu-ui';

const textareaId = useId();
const textarea = useTemplateRef<SyTextareaInstance>('textarea');
const content = ref('先让文本框聚焦，再试试失焦和全选。');

function selectText(): void {
	// 按钮接管焦点后先聚焦文本框，确保选区可见
	textarea.value?.focus();
	textarea.value?.select();
}
</script>

<style scoped>
.methods-demo {
	display: grid;
	justify-items: start;
	gap: var(--sy-spacing-sm);
}
</style>
