<script setup lang="ts">
import { computed } from 'vue';

import type { SkeletonLineProps } from '../Skeleton.type';

/** 渲染可逐行设置宽度的线型骨架 */
defineOptions({ name: 'SySkeletonLine' });

const MIN_LENGTH = 0;

const props = withDefaults(defineProps<SkeletonLineProps>(), {
	rows: 1,
	widths: () => [],
});

function toPixelLength(value: number | undefined): string | undefined {
	// 保留显式传入的零，非法尺寸交给样式层使用主题默认值
	if (typeof value !== 'number' || !Number.isFinite(value) || value < MIN_LENGTH) {
		return undefined;
	}

	return `${value}px`;
}

const rowWidths = computed((): (string | undefined)[] => {
	const { rows, widths } = props;

	// 行数由宿主直接传入，先校验再分配占位数组
	if (!Number.isSafeInteger(rows) || rows < MIN_LENGTH) {
		return [];
	}

	return Array.from({ length: rows }, (_, index): string | undefined => {
		const width = widths[index];
		return typeof width === 'string' ? width : toPixelLength(width);
	});
});

const rowHeight = computed((): string | undefined => toPixelLength(props.lineHeight));
const rowGap = computed((): string | undefined => toPixelLength(props.lineSpacing));
</script>

<template>
	<div v-if="rowWidths.length" class="sy-skeleton-line" :style="{ rowGap }" aria-hidden="true">
		<div
			v-for="(width, index) in rowWidths"
			:key="index"
			class="sy-skeleton-block sy-skeleton-line__row"
			:style="{ width, height: rowHeight }"
		/>
	</div>
</template>
