<script setup lang="ts">
import { ref, useId } from 'vue';
import { SyButton, SyPopconfirm, SySelect } from 'sangyu-ui';
import type { PopconfirmProps, PopconfirmType, SelectOption } from 'sangyu-ui';

type Position = NonNullable<PopconfirmProps['position']>;

const POSITION_LABELS = {
	top: '上方居中',
	tl: '上方靠左',
	tr: '上方靠右',
	bottom: '下方居中',
	bl: '下方靠左',
	br: '下方靠右',
	left: '左侧居中',
	lt: '左侧靠上',
	lb: '左侧靠下',
	right: '右侧居中',
	rt: '右侧靠上',
	rb: '右侧靠下',
} satisfies Record<Position, string>;

const TYPE_LABELS = {
	info: '信息',
	success: '成功',
	warning: '警告',
	error: '错误',
} satisfies Record<PopconfirmType, string>;

function toOptions(labels: Record<string, string>): SelectOption[] {
	return Object.entries(labels).map(([value, label]) => ({ value, label: `${label}（${value}）` }));
}

const positionOptions = toOptions(POSITION_LABELS);
const typeOptions = toOptions(TYPE_LABELS);
const positionLabelId = useId();
const typeLabelId = useId();
const position = ref<Position>('top');
const type = ref<PopconfirmType>('info');
</script>

<template>
	<div class="position-controls">
		<div class="position-field" role="group" :aria-labelledby="positionLabelId">
			<span :id="positionLabelId">首选方位</span>
			<SySelect v-model="position" :options="positionOptions" :aria-describedby="positionLabelId" />
		</div>
		<div class="position-field" role="group" :aria-labelledby="typeLabelId">
			<span :id="typeLabelId">状态</span>
			<SySelect v-model="type" :options="typeOptions" :aria-describedby="typeLabelId" />
		</div>
	</div>
	<div class="position-preview">
		<SyPopconfirm :position="position" :type="type" content="要应用当前设置吗？">
			<SyButton>预览气泡</SyButton>
		</SyPopconfirm>
	</div>
</template>

<style scoped>
.position-controls {
	display: flex;
	flex-wrap: wrap;
	gap: 0.75rem;
}

.position-field {
	display: grid;
	gap: var(--sy-spacing-xs);
}

.position-preview {
	display: grid;
	justify-content: center;
	padding-block: 2.5rem;
}
</style>
