<template>
	<div class="resize-demo">
		<SyRadioGroup v-model="resize" size="small" aria-label="拉伸方向">
			<SyRadioButton v-for="option in resizeOptions" :key="option.value" :label="option.value">
				{{ option.label }}
			</SyRadioButton>
		</SyRadioGroup>

		<div>
			<label :for="textareaId">编辑内容</label>
			<SyTextarea :id="textareaId" v-model="content" :resize="resize" />
		</div>
	</div>
</template>

<script setup lang="ts">
import { ref, useId } from 'vue';

import { SyRadioButton, SyRadioGroup, SyTextarea } from 'sangyu-ui';
import type { TextareaResize } from 'sangyu-ui';

const resizeOptions: ReadonlyArray<{ value: TextareaResize; label: string }> = [
	{ value: 'vertical', label: '纵向' },
	{ value: 'horizontal', label: '横向' },
	{ value: 'both', label: '双向' },
	{ value: 'none', label: '禁止' },
];

const textareaId = useId();
const resize = ref<TextareaResize>('vertical');
const content = ref('选择拉伸方向后，拖动右下角。');
</script>

<style scoped>
.resize-demo {
	display: grid;
	justify-items: start;
	gap: var(--sy-spacing-sm);
	min-width: 0;
}
</style>
