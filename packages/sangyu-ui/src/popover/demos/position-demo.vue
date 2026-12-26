<script setup lang="ts">
import { shallowRef, useId } from 'vue';
import { SyButton, SyPopover, SySelect } from 'sangyu-ui';
import type { PopoverProps, SelectOption } from 'sangyu-ui';

type Position = NonNullable<PopoverProps['position']>;

const POSITION_LABELS = {
	top: '上方居中',
	tl: '上方起始侧',
	tr: '上方结束侧',
	bottom: '下方居中',
	bl: '下方起始侧',
	br: '下方结束侧',
	left: '左侧居中',
	lt: '左侧起始侧',
	lb: '左侧结束侧',
	right: '右侧居中',
	rt: '右侧起始侧',
	rb: '右侧结束侧',
} satisfies Record<Position, string>;

const POSITION_OPTIONS: SelectOption[] = Object.entries(POSITION_LABELS).map(([value, label]) => ({
	label: `${label}（${value}）`,
	value,
}));
const labelId = useId();
const position = shallowRef<Position>('top');
</script>

<template>
	<div class="position-field">
		<span :id="labelId">首选方位</span>
		<SySelect v-model="position" :options="POSITION_OPTIONS" :aria-labelledby="labelId" />
	</div>
	<div class="position-preview">
		<SyPopover :position="position" trigger="click" :content="POSITION_LABELS[position]">
			<SyButton>预览方位</SyButton>
		</SyPopover>
	</div>
</template>

<style scoped>
.position-field {
	display: grid;
	gap: var(--sy-spacing-xs);
}

.position-preview {
	display: flex;
	justify-content: center;
	padding-block: var(--sy-spacing-xl);
}
</style>
